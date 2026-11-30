const fs = require("fs");
const path = require("path");
const {
  loadEnvFile,
  readJson,
  scheduleBufferThread
} = require("./posting-thread-core");
const { listScheduledPosts } = require("./buffer-scheduled-posts");

const root = process.cwd();
const postsFile = path.join(root, "posting_threads_dimitra_december_2026.json");
const receiptFile = path.join(root, "buffer_receipts_dimitra_december_2026.json");

function normalize(value) {
  return String(value || "").replace(/\r\n/g, "\n").trim();
}

async function requirePublicImage(url, day) {
  const response = await fetch(url, { method: "HEAD", redirect: "follow" });
  if (response.status !== 200) throw new Error(`Day ${day}: image URL returned HTTP ${response.status}.`);
}

async function main() {
  if (!process.argv.includes("--live")) {
    throw new Error("Refusing to schedule without the explicit --live flag.");
  }
  loadEnvFile();
  if (!process.env.BUFFER_API_KEY || !process.env.BUFFER_CHANNEL_ID) {
    throw new Error("Buffer credentials are not configured.");
  }

  const posts = readJson(postsFile);
  for (const post of posts) await requirePublicImage(post.imageUrl, post.day);

  const existing = await listScheduledPosts({
    apiKey: process.env.BUFFER_API_KEY,
    channelId: process.env.BUFFER_CHANNEL_ID,
    start: "2026-12-01T00:00:00.000Z",
    end: "2026-12-14T00:00:00.000Z"
  });
  const existingTexts = new Map(existing.map((post) => [normalize(post.text), post]));
  const receipts = fs.existsSync(receiptFile) ? readJson(receiptFile) : [];

  for (const post of posts) {
    const duplicate = existingTexts.get(normalize(post.text));
    if (duplicate) {
      if (!receipts.some((item) => item.day === post.day)) {
        receipts.push({
          day: post.day,
          date: post.date,
          time: post.time,
          title: post.title,
          bufferPostId: duplicate.id,
          dueAt: duplicate.dueAt,
          status: "already_scheduled"
        });
        fs.writeFileSync(receiptFile, `${JSON.stringify(receipts, null, 2)}\n`);
      }
      continue;
    }

    const result = await scheduleBufferThread({
      posts,
      day: post.day,
      date: post.date,
      scheduleDate: post.date,
      time: post.time,
      dryRun: false
    });
    receipts.push({
      day: post.day,
      date: result.date,
      time: post.time,
      title: post.title,
      bufferPostId: result.bufferPost.id,
      dueAt: result.bufferPost.dueAt || result.dueAt,
      status: result.bufferPost.status || "scheduled"
    });
    fs.writeFileSync(receiptFile, `${JSON.stringify(receipts, null, 2)}\n`);
    existingTexts.set(normalize(post.text), result.bufferPost);
  }

  console.log(JSON.stringify({ scheduledPosts: receipts.length, receipts }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
