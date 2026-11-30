const path = require("path");
const {
  istDateTimeToUtcIso,
  loadEnvFile,
  readJson
} = require("./posting-thread-core");
const { listScheduledPosts } = require("./buffer-scheduled-posts");

function normalize(value) {
  return String(value || "").replace(/\r\n/g, "\n").trim();
}

async function main() {
  loadEnvFile();
  const posts = readJson(path.join(process.cwd(), "posting_threads_dimitra_december_2026.json"));
  const scheduled = await listScheduledPosts({
    apiKey: process.env.BUFFER_API_KEY,
    channelId: process.env.BUFFER_CHANNEL_ID,
    start: "2026-12-01T00:00:00.000Z",
    end: "2026-12-14T00:00:00.000Z"
  });

  const verified = posts.map((post) => {
    const matches = scheduled.filter((item) => normalize(item.text) === normalize(post.text));
    if (matches.length !== 1) throw new Error(`Day ${post.day}: expected one scheduled copy, found ${matches.length}.`);
    const match = matches[0];
    const expectedDueAt = istDateTimeToUtcIso(post.date, post.time);
    if (match.dueAt !== expectedDueAt) {
      throw new Error(`Day ${post.day}: expected ${expectedDueAt}, found ${match.dueAt}.`);
    }
    if (!Array.isArray(match.assets) || match.assets.length !== 1) {
      throw new Error(`Day ${post.day}: expected exactly one image asset.`);
    }
    const asset = match.assets[0];
    if (!/^image\//i.test(asset.mimeType || "") || String(asset.type).toLowerCase() !== "image") {
      throw new Error(`Day ${post.day}: Buffer asset is not an image.`);
    }
    return {
      day: post.day,
      date: post.date,
      timeIst: post.time,
      bufferPostId: match.id,
      status: match.status,
      imageStatus: asset.status,
      imageMimeType: asset.mimeType
    };
  });

  console.log(JSON.stringify({ count: verified.length, verified }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
