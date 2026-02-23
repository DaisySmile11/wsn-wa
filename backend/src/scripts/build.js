import fs from "fs";
import path from "path";

const root = path.resolve(process.cwd(), "..");
const dist = path.join(root, "frontend", "dist");
const out = path.join(process.cwd(), "public");

if (!fs.existsSync(dist)) {
  console.error("Missing frontend/dist. Run `npm run build --workspace frontend` first.");
  process.exit(1);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(dist, out, { recursive: true });
console.log("Copied frontend/dist -> backend/public");
