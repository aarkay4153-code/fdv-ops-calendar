const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const posts = JSON.parse(fs.readFileSync(path.join(root, "posting_threads_dimitra_editorial_15.json"), "utf8"));
const prompts = JSON.parse(fs.readFileSync(path.join(root, "image_prompts_dimitra_editorial_15.json"), "utf8"));
const calendar = JSON.parse(fs.readFileSync(path.join(root, "calendar_data_dimitra_editorial_15.json"), "utf8"));
const errors = [];

function datePlusDays(dateString, offset) {
  const date = new Date(`${dateString}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

function timeFor(day) {
  const minute = 18 * 60 + (day - 1) * 15;
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

if (posts.length !== 15) errors.push(`Expected 15 posts, got ${posts.length}.`);
if (prompts.length !== 15) errors.push(`Expected 15 image prompts, got ${prompts.length}.`);
if (calendar.posts.length !== 15) errors.push(`Expected 15 calendar rows, got ${calendar.posts.length}.`);

for (const [index, post] of posts.entries()) {
  const day = index + 1;
  const prompt = prompts[index];
  const cal = calendar.posts[index];
  if (post.day !== day) errors.push(`Post order mismatch at day ${day}.`);
  if (post.date !== datePlusDays("2026-12-30", index)) errors.push(`Day ${day}: unexpected date.`);
  if (post.time !== timeFor(day)) errors.push(`Day ${day}: unexpected time ${post.time}.`);
  if (post.text.includes(post.title)) errors.push(`Day ${day}: title appears in Buffer text.`);
  if (/\bconclusion\b/i.test(post.text)) errors.push(`Day ${day}: contains a Conclusion heading.`);
  if (!post.text.includes("@dimitratech")) errors.push(`Day ${day}: missing Dimitra handle.`);
  if (post.text.length > 25000) errors.push(`Day ${day}: exceeds X long-post limit.`);
  if (post.sections.length !== 4) errors.push(`Day ${day}: expected four numbered sections.`);
  if (post.sections.some((section, i) => !section.heading.startsWith(`${i + 1}. `))) errors.push(`Day ${day}: section numbering is not sequential.`);
  if (post.imageLocalPath !== prompt.localPath || post.imageUrl !== prompt.publicUrl) errors.push(`Day ${day}: image mapping mismatch.`);
  if (cal.imageLocalPath !== post.imageLocalPath || cal.imageUrl !== post.imageUrl || cal.date !== post.date || cal.time !== post.time) errors.push(`Day ${day}: calendar mapping mismatch.`);
  const imagePath = path.join(root, post.imageLocalPath);
  if (!fs.existsSync(imagePath)) errors.push(`Day ${day}: missing image file.`);
  else if (fs.statSync(imagePath).size >= 5 * 1024 * 1024) errors.push(`Day ${day}: image exceeds 5 MB.`);
  if (!/black-and-white/i.test(prompt.prompt) || !/pencil-and-ink/i.test(prompt.prompt) || !/exact Dimitra logo/i.test(prompt.prompt)) errors.push(`Day ${day}: image prompt does not match approved style/branding.`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(JSON.stringify({
  posts: posts.length,
  prompts: prompts.length,
  images: posts.filter((post) => fs.existsSync(path.join(root, post.imageLocalPath))).length,
  titlesExcludedFromPostText: posts.every((post) => !post.text.includes(post.title)),
  firstSlot: `${posts[0].date} ${posts[0].time} IST`,
  lastSlot: `${posts.at(-1).date} ${posts.at(-1).time} IST`,
  status: "valid",
}, null, 2));
