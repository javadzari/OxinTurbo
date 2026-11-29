import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = join(process.cwd(), "public", "images");
const sources = {
  turbo: "photo-1768387666438-b3da75373846",
  engine: "photo-1757950178011-618b99b623fa",
  modified: "photo-1758620320792-08af6f1f4f35",
};
const widths = {
  turbo: [480, 800, 1200, 1536, 1920],
  engine: [480, 800, 1200],
  modified: [480, 800, 1200],
};

await mkdir(output, { recursive: true });
let downloaded = 0;
for (const [name, photoId] of Object.entries(sources)) {
  for (const width of widths[name]) {
    const target = join(output, `${name}-${width}.webp`);
    try {
      const url = `https://images.unsplash.com/${photoId}?fit=crop&auto=format&fm=webp&w=${width}&q=74`;
      const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length < 4000) throw new Error("Image response was unexpectedly small");
      await writeFile(target, bytes);
      downloaded += 1;
      console.log(`Downloaded ${name} ${width}px: ${Math.round(bytes.length / 1024)} KB`);
    } catch (error) {
      console.warn(`Could not download ${name} ${width}px; runtime CDN fallback will be used: ${error.message}`);
    }
  }
}
console.log(`Image preparation complete: ${downloaded} optimized variants downloaded.`);
