export const PREVIEW_LIMIT = 25 * 1024 * 1024;
export const TEXT_LIMIT = 64 * 1024;
export function safeName(name: string) {
  return (
    name
      .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, "_")
      .replace(/^\.+/, "")
      .trim()
      .slice(0, 200) || "arquivo"
  );
}
export function formatSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
export function hex(bytes: Uint8Array) {
  return Array.from(bytes.slice(0, 16), (b) => b.toString(16).padStart(2, "0").toUpperCase()).join(
    " ",
  );
}
export function isSafeEntry(name: string) {
  return (
    !!name &&
    !/^[\\/]/.test(name) &&
    !/[\u0000-\u001f]/.test(name) &&
    !/^[a-z]:/i.test(name) &&
    !name.replace(/\\/g, "/").split("/").includes("..")
  );
}
export interface ZipEntry {
  name: string;
  compressed: number;
  size: number;
}
export function zipDirectory(bytes: Uint8Array): ZipEntry[] {
  if (bytes.length > PREVIEW_LIMIT) throw new Error("ZIP excede o limite de inspeção de 25 MB.");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("ZIP inválido ou incompleto.");
  if (view.getUint16(end + 4, true) !== 0 || view.getUint16(end + 6, true) !== 0)
    throw new Error("ZIP dividido não suportado.");
  const count = view.getUint16(end + 10, true);
  if (count > 2000) throw new Error("O ZIP contém entradas demais para inspeção segura.");
  let pos = view.getUint32(end + 16, true),
    total = 0;
  const entries: ZipEntry[] = [];
  for (let n = 0; n < count; n++) {
    if (pos + 46 > bytes.length || view.getUint32(pos, true) !== 0x02014b50)
      throw new Error("Diretório ZIP inválido.");
    if (view.getUint16(pos + 8, true) & 1) throw new Error("ZIP criptografado não suportado.");
    const compressed = view.getUint32(pos + 20, true),
      size = view.getUint32(pos + 24, true);
    const nameLength = view.getUint16(pos + 28, true),
      extra = view.getUint16(pos + 30, true),
      comment = view.getUint16(pos + 32, true);
    if (pos + 46 + nameLength + extra + comment > bytes.length)
      throw new Error("Entrada ZIP truncada.");
    const name = new TextDecoder().decode(bytes.slice(pos + 46, pos + 46 + nameLength));
    if (!isSafeEntry(name)) throw new Error("ZIP bloqueado: caminho inseguro.");
    total += size;
    if (size === 0xffffffff || total > PREVIEW_LIMIT || size / Math.max(1, compressed) > 100)
      throw new Error("ZIP bloqueado: limite de expansão excedido.");
    entries.push({ name, compressed, size });
    pos += 46 + nameLength + extra + comment;
  }
  return entries;
}
export async function extractZip(bytes: Uint8Array): Promise<Record<string, Uint8Array>> {
  const directory = zipDirectory(bytes);
  const expected = new Map(directory.map((entry) => [entry.name, entry]));
  if (expected.size !== directory.length)
    throw new Error("ZIP bloqueado: nomes de entradas duplicados.");
  const { Unzip, UnzipInflate } = await import("fflate");
  const output: Record<string, Uint8Array> = Object.create(null);
  const seen = new Set<string>();
  let total = 0;
  let failure: Error | undefined;
  const unzip = new Unzip((file) => {
    const metadata = expected.get(file.name);
    if (!metadata || seen.has(file.name) || !isSafeEntry(file.name)) {
      failure = new Error("ZIP bloqueado: entrada inconsistente.");
      file.terminate();
      return;
    }
    seen.add(file.name);
    const chunks: Uint8Array[] = [];
    let size = 0;
    file.ondata = (error, data, final) => {
      if (failure) return;
      if (error) {
        failure = error;
        file.terminate();
        return;
      }
      size += data.length;
      total += data.length;
      if (size > metadata.size || total > PREVIEW_LIMIT) {
        failure = new Error("ZIP bloqueado: limite de expansão excedido.");
        file.terminate();
        return;
      }
      chunks.push(data);
      if (final) {
        if (size !== metadata.size) {
          failure = new Error("ZIP inválido: tamanho da entrada divergente.");
          return;
        }
        const result = new Uint8Array(size);
        let offset = 0;
        for (const chunk of chunks) {
          result.set(chunk, offset);
          offset += chunk.length;
        }
        output[file.name] = result;
      }
    };
    file.start();
  });
  unzip.register(UnzipInflate);
  // Small compressed chunks bound each decoder allocation, even if ZIP headers lie.
  for (let pos = 0; pos < bytes.length; pos += 512) {
    unzip.push(bytes.subarray(pos, pos + 512), pos + 512 >= bytes.length);
    if (failure) throw failure;
  }
  if (Object.keys(output).length !== directory.length) throw new Error("ZIP incompleto.");
  return output;
}
export function textEncoding(bytes: Uint8Array) {
  if (bytes[0] === 255 && bytes[1] === 254) return "utf-16le";
  if (bytes[0] === 254 && bytes[1] === 255) return "utf-16be";
  return "utf-8";
}
export function detectType(bytes: Uint8Array, name: string, zipNames: string[] = []) {
  const start = new TextDecoder().decode(bytes.slice(0, 20));
  if (start.startsWith("%PDF-")) return "pdf";
  if ([137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v)) return "png";
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "jpg";
  if (start.startsWith("GIF8")) return "gif";
  if (start.startsWith("RIFF"))
    return start.slice(8, 12) === "WEBP"
      ? "webp"
      : start.slice(8, 12) === "WAVE"
        ? "wav"
        : "unknown";
  if (
    start.startsWith("ID3") ||
    (textEncoding(bytes) === "utf-8" && bytes[0] === 255 && ((bytes[1] ?? 0) & 0xe0) === 0xe0)
  )
    return "mp3";
  if (start.slice(4, 8) === "ftyp") return "mp4";
  if (bytes[0] === 80 && bytes[1] === 75 && (bytes[2] === 3 || bytes[2] === 5)) {
    if (zipNames.some((n) => n.startsWith("xl/")) && zipNames.includes("[Content_Types].xml"))
      return "xlsx";
    if (zipNames.includes("AndroidManifest.xml")) return "apk";
    return "zip";
  }
  if (start.startsWith("OggS")) return "ogg";
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (["webm", "mkv"].includes(ext) && bytes[0] === 26 && bytes[1] === 69) return "webm";
  try {
    const encoding = textEncoding(bytes);
    const decoded = new TextDecoder(encoding, { fatal: true }).decode(bytes);
    if (!decoded.includes("\0"))
      return [
        "md",
        "json",
        "csv",
        "txt",
        "html",
        "svg",
        "xml",
        "css",
        "js",
        "ts",
        "sql",
        "yaml",
        "log",
        "env",
      ].includes(ext)
        ? ext
        : "txt";
  } catch {
    /* Unknown binary: the original remains downloadable. */
  }
  return "unknown";
}
export function errorDetail(error: unknown) {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  try {
    a.href = url;
    a.download = safeName(name);
    document.body.appendChild(a);
    a.click();
  } finally {
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}
