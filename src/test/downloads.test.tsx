import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { downloadBlob, errorDetail, detectType } from "@/lib/files";
import { Sandbox } from "@/components/dwnld/sandbox";

vi.mock("@tanstack/react-router", () => ({
  useHydrated: () => true,
  useNavigate: () => vi.fn(),
  getRouteApi: () => ({ useSearch: () => ({}) }),
}));
vi.mock("@/components/dwnld/preview", () => ({ Preview: () => null }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

function mockDelivery() {
  const create = vi.fn(() => "blob:original");
  const revoke = vi.fn();
  vi.stubGlobal("URL", { createObjectURL: create, revokeObjectURL: revoke });
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  return { create, revoke, click };
}

describe("Real original delivery", () => {
  it("passes the exact original Blob and safe filename to browser delivery", () => {
    const { create, click } = mockDelivery();
    const original = new Blob([new Uint8Array([0, 255, 13, 10])]);
    let name = "";
    click.mockImplementation(function (this: HTMLAnchorElement) {
      name = this.download;
    });
    downloadBlob(original, "pasta/ação.bin");
    expect(create).toHaveBeenCalledWith(original);
    expect(name).toBe("pasta_ação.bin");
    expect(document.querySelector("a")).toBeNull();
  });
  it("preserves the exact failure and cleans up temporary resources", () => {
    vi.useFakeTimers();
    const { click, revoke } = mockDelivery();
    const failure = new Error("storage denied");
    click.mockImplementation(() => {
      throw failure;
    });
    expect(() => downloadBlob(new Blob(), "empty.txt")).toThrow(failure);
    expect(document.querySelector("a")).toBeNull();
    vi.advanceTimersByTime(30_000);
    expect(revoke).toHaveBeenCalledWith("blob:original");
    expect(errorDetail(failure)).toBe("Error: storage denied");
  });
  it("allows downloading before inspection finishes", () => {
    const { create } = mockDelivery();
    const file = new File(["real content"], "original.txt");
    vi.spyOn(file, "slice").mockReturnValue({ arrayBuffer: () => new Promise(() => {}) } as Blob);
    render(<Sandbox />);
    expect(screen.getByRole("button", { name: /BAIXAR CÓPIA ORIGINAL/ })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Escolher arquivo"), { target: { files: [file] } });
    const download = screen.getByRole("button", { name: /BAIXAR CÓPIA ORIGINAL/ });
    expect(download).toBeEnabled();
    fireEvent.click(download);
    expect(create).toHaveBeenCalledWith(file);
  });
  it("shows read failures without blocking the selected original", async () => {
    const { create } = mockDelivery();
    const file = new File(["bytes"], "read-error.txt");
    vi.spyOn(file, "slice").mockReturnValue({
      arrayBuffer: () => Promise.reject(new Error("disk read failed")),
    } as Blob);
    render(<Sandbox />);
    fireEvent.change(screen.getByLabelText("Escolher arquivo"), { target: { files: [file] } });
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Error: disk read failed"),
    );
    fireEvent.click(screen.getByRole("button", { name: /BAIXAR CÓPIA ORIGINAL/ }));
    expect(create).toHaveBeenCalledWith(file);
  });
  it("recognizes UTF-16 text with BOM instead of classifying it as binary", () => {
    expect(detectType(new Uint8Array([255, 254, 65, 0]), "ação.txt")).toBe("txt");
    expect(detectType(new Uint8Array([254, 255, 0, 65]), "ação.md")).toBe("md");
  });
});
