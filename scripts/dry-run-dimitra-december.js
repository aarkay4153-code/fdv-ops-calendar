const path = require("path");
const { readJson, scheduleBufferThread } = require("./posting-thread-core");

const file = path.join(process.cwd(), "posting_threads_dimitra_december_2026.json");
const posts = readJson(file);

async function main() {
  const results = [];
  for (const post of posts) {
    const result = await scheduleBufferThread({
      posts,
      day: post.day,
      date: post.date,
      scheduleDate: post.date,
      time: post.time,
      dryRun: true
    });
    const imageUrl = result.input.assets?.[0]?.image?.url;
    if (!imageUrl) throw new Error(`Day ${post.day}: Buffer dry run has no image asset.`);
    if (imageUrl !== post.imageUrl) throw new Error(`Day ${post.day}: Buffer asset does not match the post image.`);
    results.push({
      day: post.day,
      date: result.date,
      dueAt: result.dueAt,
      title: post.title,
      imageUrl,
      status: result.status
    });
  }
  console.log(JSON.stringify(results, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
