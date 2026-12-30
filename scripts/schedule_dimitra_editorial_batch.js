const fs = require("fs");
const path = require("path");
const {
  buildCreatePostInput,
  getBufferChannel,
  istDateTimeToUtcIso,
  loadEnvFile,
  readJson,
  scheduleBufferThread,
} = require("./posting-thread-core");
const { listScheduledPosts } = require("./buffer-scheduled-posts");

const root = path.resolve(__dirname, "..");
const postsPath = path.join(root, "posting_threads_dimitra_editorial_15.json");
const receiptPath = path.join(root, "buffer_receipts_dimitra_editorial_15.json");
const normalize = (value) => String(value || "").replace(/\r\n/g, "\n").trim();

async function requirePublicImage(post) {
  const response = await fetch(post.imageUrl, { method: "HEAD", redirect: "follow" });
  if (response.status !== 200) throw new Error(`Day ${post.day}: image URL returned HTTP ${response.status}.`);
}

async function main() {
  const live = process.argv.includes("--live");
  loadEnvFile();
  if (!process.env.BUFFER_API_KEY || !process.env.BUFFER_CHANNEL_ID) {
    throw new Error("Buffer credentials are not configured.");
  }

  const posts = readJson(postsPath);
  const channel = await getBufferChannel({
    apiKey: process.env.BUFFER_API_KEY,
    channelId: process.env.BUFFER_CHANNEL_ID,
  });
  const service = String(channel.service || "").toLowerCase();
  if (!service.includes("twitter") && !service.includes("x")) {
    throw new Error(`Configured Buffer channel is ${channel.service || "unknown"}, not X/Twitter.`);
  }
  if (channel.isQueuePaused) throw new Error("The Buffer X queue is paused.");

  for (const post of posts) await requirePublicImage(post);

  const start = `${posts[0].date}T00:00:00.000Z`;
  const end = `${posts.at(-1).date}T23:59:59.999Z`;
  const existing = await listScheduledPosts({
    apiKey: process.env.BUFFER_API_KEY,
    channelId: process.env.BUFFER_CHANNEL_ID,
    start,
    end,
  });
  const existingTexts = new Set(existing.map((post) => normalize(post.text)));
  const existingDueAt = new Set(existing.map((post) => post.dueAt));

  for (const post of posts) {
    if (existingTexts.has(normalize(post.text))) {
      throw new Error(`Day ${post.day}: identical text is already scheduled; refusing a duplicate.`);
    }
    const dueAt = istDateTimeToUtcIso(post.date, post.time);
    if (existingDueAt.has(dueAt)) {
      throw new Error(`Day ${post.day}: the ${post.date} ${post.time} IST slot is occupied.`);
    }
  }

  const dryRuns = [];
  for (const post of posts) {
    const result = await scheduleBufferThread({
      posts,
      day: post.day,
      date: post.date,
      scheduleDate: post.date,
      time: post.time,
      dryRun: true,
    });
    const imageUrl = result.input.assets?.[0]?.image?.url;
    if (imageUrl !== post.imageUrl) throw new Error(`Day ${post.day}: Buffer dry run does not include the matching image URL.`);
    if (result.input.text !== post.text) throw new Error(`Day ${post.day}: Buffer payload text differs from the prepared post.`);
    dryRuns.push({ day: post.day, date: post.date, time: post.time, dueAt: result.dueAt, imageUrl });
  }

  if (!live) {
    console.log(JSON.stringify({ status: "dry-run", channel: channel.displayName || channel.name, duplicateCheck: "clear", posts: dryRuns }, null, 2));
    return;
  }

  const receipts = [];
  for (const post of posts) {
    const result = await scheduleBufferThread({
      posts,
      day: post.day,
      date: post.date,
      scheduleDate: post.date,
      time: post.time,
      dryRun: false,
    });
    receipts.push({
      day: post.day,
      date: post.date,
      time: post.time,
      title: post.title,
      bufferPostId: result.bufferPost.id,
      dueAt: result.bufferPost.dueAt || result.dueAt,
      status: result.bufferPost.status || "scheduled",
      imageUrl: post.imageUrl,
    });
    fs.writeFileSync(receiptPath, `${JSON.stringify(receipts, null, 2)}\n`);
  }
  console.log(JSON.stringify({ status: "scheduled", count: receipts.length, channel: channel.displayName || channel.name, receipts }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
