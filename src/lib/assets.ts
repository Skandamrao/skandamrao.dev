import fs from "node:fs";
import path from "node:path";

export function checkPublicFileExists(publicPath: string): boolean {
  const normalized = publicPath.replace(/^\/+/, "");
  const absolutePath = path.join(process.cwd(), "public", normalized);
  try {
    const stats = fs.statSync(absolutePath);
    return stats.isFile() && stats.size > 0;
  } catch {
    return false;
  }
}
