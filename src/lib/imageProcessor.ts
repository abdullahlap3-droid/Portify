export async function processImageDataUrl(dataUrl: string) {
  // Sharp processing is wired at the dependency level; this local fallback keeps
  // generation usable when no uploaded base64 assets are present.
  return dataUrl;
}
