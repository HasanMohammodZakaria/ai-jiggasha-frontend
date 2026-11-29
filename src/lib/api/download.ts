import { apiClient } from "./client";

/** Reads the file name from Content-Disposition, supporting both filename* and filename. */
function parseFilename(header: unknown): string | null {
  if (typeof header !== "string") {
    return null;
  }
  const encoded = /filename\*=UTF-8''([^;]+)/i.exec(header);
  if (encoded) {
    try {
      return decodeURIComponent(encoded[1].trim());
    } catch {
      // Fall through to the plain filename.
    }
  }
  const plain = /filename="?([^";]+)"?/i.exec(header);
  return plain ? plain[1].trim() : null;
}

/**
 * Error bodies arrive as bytes because of responseType "arraybuffer". Decode them to the
 * usual { error } object so normalisation and the silent refresh keep working.
 */
function decodeErrorBody(data: unknown, status?: number): unknown {
  if (status === undefined || status < 400 || !(data instanceof ArrayBuffer)) {
    return data;
  }
  try {
    return JSON.parse(new TextDecoder().decode(data));
  } catch {
    return data;
  }
}

/**
 * Downloads a file with the session cookies attached and saves it. The name comes from
 * the server's Content-Disposition. If the browser cannot read that header (cross-site
 * API without Access-Control-Expose-Headers), `fallbackName` is used.
 */
export async function downloadFile(
  url: string,
  fallbackName: string,
): Promise<void> {
  const response = await apiClient.get<ArrayBuffer>(url, {
    responseType: "arraybuffer",
    transformResponse: [
      (data: unknown, _headers: unknown, status?: number) =>
        decodeErrorBody(data, status),
    ],
  });

  const contentType = String(
    response.headers["content-type"] ?? "application/octet-stream",
  );
  const name = (
    parseFilename(response.headers["content-disposition"]) ?? fallbackName
  ).replace(/[\\/]/g, "_");

  const objectUrl = URL.createObjectURL(
    new Blob([response.data], { type: contentType }),
  );
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
}
