/** Opens a URL in a new tab through a temporary link (works after an async call). */
export function openInNewTab(url: string): void {
  const link = window.document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  window.document.body.appendChild(link);
  link.click();
  link.remove();
}
