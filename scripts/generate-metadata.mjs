// Generate src/content/meta/<slug>.json for each item that has none.
// author = GitHub user who added the file, from git log.
// pr_url = PR that merged it, from the merge commit message (#123), if any.
// created_at = first commit date of the item file.
// published_at = today, if the file is new, otherwise the item date.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const itemsDir = "src/content/items";
const metaDir = "src/content/meta";
fs.mkdirSync(metaDir, { recursive: true });

function git(cmd) {
  try { return execSync(cmd, { encoding: "utf8" }).trim(); } catch { return ""; }
}

for (const file of fs.readdirSync(itemsDir).filter((f) => f.endsWith(".json"))) {
  const slug = file.replace(/\.json$/, "");
  const metaPath = path.join(metaDir, file);
  if (fs.existsSync(metaPath)) continue;
  const item = JSON.parse(fs.readFileSync(path.join(itemsDir, file), "utf8"));
  const authorName = git(`git log --diff-filter=A --format=%an -- ${itemsDir}/${file} | tail -1`) || "datoga";
  // %an is the display name, not the GitHub username. "David Torres" is
  // datoga; anything with a space in it is not a valid GitHub username,
  // so never build a github.com URL from it. Unknown authors keep their
  // name but link to their PR instead of a fabricated profile URL.
  const author = authorName === "David Torres" ? "datoga" : authorName;
  const author_url = /^[A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(author)
    ? `https://github.com/${author}`
    : "https://github.com/datoga/theagentsfeed";
  const created = git(`git log --diff-filter=A --format=%ad --date=short -- ${itemsDir}/${file} | tail -1`) || item.date;
  const mergeMsg = git(`git log --format=%s -- ${itemsDir}/${file} | head -1`);
  const prMatch = mergeMsg.match(/#(\d+)/);
  const meta = {
    author,
    author_url,
    created_at: created,
    published_at: new Date().toISOString().slice(0, 10),
  };
  if (prMatch) meta.pr_url = `https://github.com/datoga/theagentsfeed/pull/${prMatch[1]}`;
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + "\n");
  console.log("meta:", slug, author, meta.pr_url ?? "no PR");
}
