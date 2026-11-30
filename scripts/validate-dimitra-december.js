const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const postsPath = path.join(root, "posting_threads_dimitra_december_2026.json");
const promptsPath = path.join(root, "image_prompts_dimitra_december_2026.json");
const calendarPath = path.join(root, "calendar_data_dimitra_december_2026.json");

function load(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function fail(message) {
  throw new Error(message);
}

function countCharacters(value) {
  return [...value].length;
}

function expectedTime(day) {
  const totalMinutes = (18 * 60 + (day - 1) * 30) % (24 * 60);
  return `${String(Math.floor(totalMinutes / 60)).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}`;
}

function getHook(post) {
  if (post.format === "compact_bullet_post") {
    const paragraphs = post.text.split("\n\n");
    if (paragraphs.length < 4) fail(`Day ${post.day}: compact post is missing body content after the hook.`);
    return paragraphs.slice(0, 3).join("\n\n");
  }
  const marker = `\n\n${post.title}\n\n`;
  const titleIndex = post.text.indexOf(marker);
  if (titleIndex < 0) fail(`Day ${post.day}: title is missing or not placed after the hook.`);
  return post.text.slice(0, titleIndex);
}

const posts = load(postsPath);
const prompts = load(promptsPath);
const calendar = load(calendarPath);

if (!Array.isArray(posts) || posts.length !== 13) fail("Expected exactly 13 posts.");
if (!Array.isArray(prompts) || prompts.length !== 13) fail("Expected exactly 13 image prompts.");
if (!Array.isArray(calendar.posts) || calendar.posts.length !== 13) fail("Expected exactly 13 calendar entries.");

const longPosts = posts.filter((post) => post.format === "long_x_post");
const compactPosts = posts.filter((post) => post.format === "compact_bullet_post");
if (longPosts.length !== 9) fail(`Expected 9 long posts, found ${longPosts.length}.`);
if (compactPosts.length !== 4) fail(`Expected 4 compact posts, found ${compactPosts.length}.`);

const titles = new Set();
const paths = new Set();

for (const [index, post] of posts.entries()) {
  const expectedDay = index + 1;
  if (post.day !== expectedDay) fail(`Post order mismatch at index ${index}.`);
  if (post.time !== expectedTime(post.day)) fail(`Day ${post.day}: expected ${expectedTime(post.day)} IST, found ${post.time}.`);
  if (titles.has(post.title)) fail(`Duplicate title: ${post.title}`);
  if (paths.has(post.imageLocalPath)) fail(`Duplicate image path: ${post.imageLocalPath}`);
  titles.add(post.title);
  paths.add(post.imageLocalPath);

  const hook = getHook(post);
  const hookLength = countCharacters(hook);
  if (hookLength < 240 || hookLength > 260) {
    fail(`Day ${post.day}: hook is ${hookLength} characters; expected 240–260.`);
  }
  const hookParagraphs = hook.split("\n\n");
  if (hookParagraphs.length !== 3 || hookParagraphs.some((line) => line.includes("\n") || !line.trim())) {
    fail(`Day ${post.day}: hook must contain exactly three non-empty paragraphs separated by blank lines.`);
  }
  if (!hook.includes("@dimitratech")) fail(`Day ${post.day}: hook is missing @dimitratech.`);
  if (!hook.trim().endsWith("👇")) fail(`Day ${post.day}: hook must end with 👇.`);
  if (hook.includes(post.title)) fail(`Day ${post.day}: title appears inside the hook.`);
  if (/\*\*|__/.test(post.text)) fail(`Day ${post.day}: Markdown emphasis markers are not allowed.`);
  if (/\bconclusion\b/i.test(post.text)) fail(`Day ${post.day}: contains the heading “Conclusion”.`);

  if (post.format === "compact_bullet_post") {
    const bulletCount = post.sections.reduce((sum, section) => sum + section.bullets.length, 0);
    if (bulletCount < 6 || bulletCount > 7) {
      fail(`Day ${post.day}: compact post has ${bulletCount} bullets; expected 6–7.`);
    }
  }

  const prompt = prompts.find((item) => item.day === post.day);
  if (!prompt) fail(`Day ${post.day}: missing image prompt.`);
  if (prompt.localPath !== post.imageLocalPath) fail(`Day ${post.day}: prompt/post image mapping mismatch.`);
  const calendarEntry = calendar.posts.find((item) => item.day === post.day);
  if (!calendarEntry) fail(`Day ${post.day}: missing calendar entry.`);
  if (calendarEntry.imageLocalPath !== post.imageLocalPath) fail(`Day ${post.day}: calendar/post image mapping mismatch.`);

  const imagePath = path.join(root, post.imageLocalPath);
  if (!fs.existsSync(imagePath)) fail(`Day ${post.day}: image does not exist at ${post.imageLocalPath}.`);
  const imageSize = fs.statSync(imagePath).size;
  if (imageSize <= 0 || imageSize >= 5 * 1024 * 1024) {
    fail(`Day ${post.day}: image size ${imageSize} is outside the 0–5 MB requirement.`);
  }
}

console.log(JSON.stringify({
  posts: posts.length,
  longPosts: longPosts.length,
  compactPosts: compactPosts.length,
  hooks: posts.map((post) => countCharacters(getHook(post))),
  images: paths.size,
  status: "valid"
}, null, 2));
