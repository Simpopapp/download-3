import { describe, expect, it } from "vitest";
import { zipSync, strToU8 } from "fflate";
import {
  safeName,
  detectType,
  zipDirectory,
  extractZip,
  isSafeEntry,
  formatSize,
  PREVIEW_LIMIT,
  TEXT_LIMIT,
} from "@/lib/files";
const utf8 = (s: string) => new TextEncoder().encode(s);
describe("DWNLD original file policy", () => {
  it("preserves Portuguese accents in download names", () => {
    expect(safeName("Intenção refinada_ação.md")).toBe("Intenção refinada_ação.md");
  });
  it("removes forbidden separators and nulls from a name", () => {
    expect(safeName("a/b\\c:*.md\0")).toBe("a_b_c__.md_");
  });
  it("uses a safe fallback for an empty name", () => {
    expect(safeName("...")).toBe("arquivo");
  });
  it("detects PDF magic bytes even with a binary extension", () => {
    expect(detectType(utf8("%PDF-1.7"), "arquivo.bin")).toBe("pdf");
  });
  it("detects a PNG using its complete signature", () => {
    expect(detectType(new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), "image.bin")).toBe("png");
  });
  it("preserves the Markdown type for valid UTF-8 text", () => {
    expect(detectType(utf8("# Olá, ação!"), "nota.md")).toBe("md");
  });
  it("does not invent a viewer for unknown binary", () => {
    expect(detectType(new Uint8Array([0, 255, 0, 255]), "unknown")).toBe("unknown");
  });
  it("detects ZIP bytes regardless of extension", () => {
    expect(detectType(new Uint8Array([80, 75, 3, 4]), "bundle.bin")).toBe("zip");
  });
  it("recognizes XLSX from actual ZIP contents", () => {
    expect(
      detectType(new Uint8Array([80, 75, 3, 4]), "bundle.bin", [
        "[Content_Types].xml",
        "xl/workbook.xml",
      ]),
    ).toBe("xlsx");
  });
  it("distinguishes generic ZIP from a misleading xlsx filename", () => {
    expect(detectType(new Uint8Array([80, 75, 3, 4]), "bundle.xlsx", ["readme.txt"])).toBe("zip");
  });
  it("uses the 25 MiB preview and 64 KiB text bounds", () => {
    expect(PREVIEW_LIMIT).toBe(25 * 1024 * 1024);
    expect(TEXT_LIMIT).toBe(64 * 1024);
  });
  it("does not round small exact byte sizes into simulated kilobytes", () => {
    expect(formatSize(17)).toBe("17 B");
  });
});
describe("DWNLD safe ZIP inspection", () => {
  it("reads real central directory entries without changing bytes", () => {
    const source = strToU8("original contents");
    const zip = zipSync({ "notes/readme.txt": source });
    const before = new Uint8Array(zip);
    expect(zipDirectory(zip)).toEqual([
      {
        name: "notes/readme.txt",
        compressed: zipDirectory(zip)[0]?.compressed,
        size: source.length,
      },
    ]);
    expect(zip).toEqual(before);
  });
  it("rejects traversal in either separator convention", () => {
    expect(isSafeEntry("../../secret")).toBe(false);
    expect(isSafeEntry("folder\\..\\secret")).toBe(false);
  });
  it("rejects absolute names on both operating systems", () => {
    expect(isSafeEntry("/etc/passwd")).toBe(false);
    expect(isSafeEntry("C:\\file")).toBe(false);
    expect(isSafeEntry("\\root")).toBe(false);
  });
  it("accepts a safe UTF-8 nested name", () => {
    expect(isSafeEntry("pasta/ação.md")).toBe(true);
  });
  it("rejects malicious ZIP paths before extraction", () => {
    expect(() => zipDirectory(zipSync({ "../secret.txt": strToU8("secret") }))).toThrow(
      "caminho inseguro",
    );
  });
  it("rejects invalid and truncated archives", () => {
    expect(() => zipDirectory(utf8("not a zip"))).toThrow("inválido");
  });
  it("rejects a ZIP compression bomb before extracting", () => {
    const bomb = zipSync({ "bomb.txt": new Uint8Array(200_000) }, { level: 9 });
    expect(() => zipDirectory(bomb)).toThrow("expansão");
  });
  it("rejects oversized compressed archives without decoding", () => {
    expect(() => zipDirectory(new Uint8Array(PREVIEW_LIMIT + 1))).toThrow("25 MB");
  });
});

describe("DWNLD bounded ZIP extraction", () => {
  it("extracts safe bytes without conversion", async () => {
    const source = strToU8("Ação UTF-8 original");
    const entries = await extractZip(zipSync({ "pasta/ação.md": source }));
    expect(Array.from(entries["pasta/ação.md"] ?? [])).toEqual(Array.from(source));
  });
  it("rejects lying central directory sizes during actual decompression", async () => {
    const zip = zipSync({ "file.txt": strToU8("original file payload") });
    const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    for (let i = 0; i < zip.length - 46; i++) {
      if (view.getUint32(i, true) === 0x02014b50) {
        view.setUint32(i + 24, 1, true);
        break;
      }
    }
    await expect(extractZip(zip)).rejects.toThrow("expansão");
  });
  it("blocks local entries missing from the central directory", async () => {
    const zip = zipSync({ "file.txt": strToU8("original") });
    const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    for (let i = 0; i < zip.length - 46; i++) {
      if (view.getUint32(i, true) === 0x02014b50) {
        zip[i + 46] = 120;
        break;
      }
    }
    await expect(extractZip(zip)).rejects.toThrow("inconsistente");
  });
});
