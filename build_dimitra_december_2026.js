const fs = require("fs");

const outDir = "images/dimitra-december-2026";
const baseUrl = "https://aarkay4153-code.github.io/fdv-ops-calendar/images/dimitra-december-2026";
const commonSources = [
  "https://dimitra.io/platform-overview/",
  "https://dimitra.io/connected-farmer/",
  "https://dimitra.io/connected-coffee2/",
  "https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/roles-and-responsibilities_en",
  "https://x.com/dimitratech/status/2126385954906570864",
  "https://x.com/dimitratech/status/2125989709046247825",
  "https://x.com/dimitratech/status/2124945414218494046",
  "https://x.com/dimitratech/status/2122755643312361906",
  "https://x.com/dimitratech/status/2122378841997873222"
];

function staggeredTime(day) {
  const totalMinutes = (18 * 60 + (day - 1) * 30) % (24 * 60);
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const minutes = String(totalMinutes % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function longPost(day, date, title, hook, sections, question, slug, visual) {
  const bullets = ["▪️", "◾", "🔹", "🔸"];
  const bullet = bullets[(day - 1) % bullets.length];
  const body = sections.map((section, index) => [
    `${index + 1}. ${section.heading}`,
    "",
    ...section.bullets.flatMap((line) => [`${bullet} ${line}`, ""])
  ].join("\n").trim()).join("\n\n");
  return {
    day,
    date,
    time: staggeredTime(day),
    project: "Dimitra",
    handle: "@dimitratech",
    title,
    format: "long_x_post",
    text: `${hook}\n\n${title}\n\n${body}\n\n${question}`,
    sections,
    imagePrompt: visual,
    imageLocalPath: `${outDir}/day-${String(day).padStart(2, "0")}-${slug}.png`,
    imageUrl: `${baseUrl}/day-${String(day).padStart(2, "0")}-${slug}.png`,
    sourceLinks: commonSources
  };
}

function compactPost(day, date, title, hook, points, question, slug, visual) {
  const body = points.map((point) => `▪️ ${point}`).join("\n\n");
  return {
    day,
    date,
    time: staggeredTime(day),
    project: "Dimitra",
    handle: "@dimitratech",
    title,
    format: "compact_bullet_post",
    text: `${hook}\n\n${body}\n\n${question}`,
    sections: [{ heading: title, bullets: points }],
    imagePrompt: visual,
    imageLocalPath: `${outDir}/day-${String(day).padStart(2, "0")}-${slug}.png`,
    imageUrl: `${baseUrl}/day-${String(day).padStart(2, "0")}-${slug}.png`,
    sourceLinks: commonSources
  };
}

const posts = [
  longPost(
    1,
    "2026-12-01",
    "The EUDR Deadline Is Not the Real Deadline",
    "A regulation can begin on one date while the commercial deadline arrives earlier.\n\n@dimitratech is focused on the evidence buyers need before coffee or cacao reaches the shipment stage.\n\nHere is why waiting until 30 December leaves almost no room to recover 👇",
    [
      { heading: "Buyer time runs differently", bullets: [
        "A buyer may need plot origin, legal-production records, and risk evidence before accepting a lot, not after the shipment is already assembled.",
        "That moves the practical deadline upstream into procurement, onboarding, and cooperative preparation."
      ]},
      { heading: "The missing record is rarely one file", bullets: [
        "Farm boundaries, farmer identities, deliveries, processing events, and shipment records have to connect well enough for another party to follow the chain.",
        "A folder full of evidence is not the same thing as a defensible sequence."
      ]},
      { heading: "Why early testing matters", bullets: [
        "Teams need time to find duplicated farmers, incomplete polygons, unlinked lots, and documents that cannot be matched to the right supplier.",
        "Those are operational problems, not formatting problems."
      ]},
      { heading: "The readiness test", bullets: [
        "The strongest setup is one that can answer a buyer while the conversation is still happening.",
        "If proof takes weeks to reconstruct, the deadline has already arrived."
      ]}
    ],
    "What would be hardest for your team to retrieve today: the plot, the farmer, or the shipment trail?",
    "real-deadline",
    "A tactile editorial evidence dossier about deadline readiness: torn calendar sheet, coffee shipment tag, plot map on tracing paper, red thread linking farm to buyer folder, hand-stamped approval and risk marks."
  ),
  longPost(
    2,
    "2026-12-02",
    "Traceability Usually Breaks After the Farm Gate",
    "A mapped farm can vanish inside an untraceable shipment.\n\n@dimitratech is connecting origin records to collecting, consolidation, processing, storage, and export events.\n\nLet us follow the lot through the places where its identity is most likely to get lost 👇",
    [
      { heading: "Origin is only the first link", bullets: [
        "A plot map can identify where production began, but buyers also need to understand how that production entered a specific commercial lot.",
        "The chain becomes fragile when intake records and farmer records live apart."
      ]},
      { heading: "Aggregation creates the hard questions", bullets: [
        "Collecting stations combine deliveries, processors split and recombine batches, and warehouses may move inventory between containers.",
        "Every transformation needs an event that preserves the relationship to origin."
      ]},
      { heading: "Why cooperative workflows matter", bullets: [
        "The people recording purchases, grades, weights, and transfers are often the real custodians of traceability.",
        "Software has to fit their work instead of creating a parallel paperwork system."
      ]},
      { heading: "The durable outcome", bullets: [
        "A buyer should be able to move backward from shipment to lot, from lot to deliveries, and from deliveries to farms.",
        "That is when traceability becomes usable evidence."
      ]}
    ],
    "Where does chain of custody become most fragile in your supply chain?",
    "after-farm-gate",
    "A hand-assembled chain-of-custody foldout: farm sketch, collecting station receipts, drying rack, warehouse tag, container seal and buyer desk connected by stitched green thread, with one nearly broken link highlighted in vermilion."
  ),
  longPost(
    3,
    "2026-12-03",
    "One Evidence Base, Many Buyer Templates",
    "The same sustainability evidence gets copied into five forms.\n\n@dimitratech ESG Compass is built around structuring field and supply-chain data once, then reusing it across reporting needs.\n\nHere is what changes when the record survives the template 👇",
    [
      { heading: "Templates are not the underlying truth", bullets: [
        "A buyer questionnaire, lender review, ESG report, and internal scorecard may ask different questions about the same farm activity.",
        "Re-entering the answer each time creates drift and avoidable errors."
      ]},
      { heading: "Structure creates reuse", bullets: [
        "Consistent farmer, plot, practice, and supply-chain records can be mapped into different frameworks without rebuilding the evidence from scratch.",
        "The value sits in the stable record beneath the report."
      ]},
      { heading: "Comparability becomes possible", bullets: [
        "Shared definitions let program teams compare suppliers, regions, and reporting periods without forcing every source document into the same visual format.",
        "That makes gaps easier to see before an external review."
      ]},
      { heading: "The practical payoff", bullets: [
        "Teams spend less time copying answers and more time resolving missing proof or improving performance.",
        "Reporting becomes an output of operations rather than a separate annual rescue project."
      ]}
    ],
    "Which report does your team rebuild most often from the same underlying data?",
    "one-evidence-base",
    "An editorial desk collage with one central field ledger feeding several differently shaped buyer forms through translucent tracing-paper overlays, rubber stamps, pencil annotations and green carbon-copy marks."
  ),
  longPost(
    4,
    "2026-12-04",
    "The Data Exists. The Connections Do Not.",
    "Compliance failures often begin with data that cannot find its neighbour.\n\n@dimitratech is tackling consolidation across farm, lot, document, and risk systems.\n\nLet us see why four correct databases can still produce one weak answer on demand 👇",
    [
      { heading: "Correct records can still be disconnected", bullets: [
        "A farmer registry may be accurate while the warehouse system uses different names, identifiers, or spelling for the same supplier.",
        "The issue appears only when a shipment has to be reconstructed."
      ]},
      { heading: "Identifiers carry the workload", bullets: [
        "Stable links between farmer, plot, delivery, lot, and shipment allow information to travel without relying on manual memory.",
        "Weak identifiers turn every audit into a matching exercise."
      ]},
      { heading: "Consolidation needs rules", bullets: [
        "Combining systems is not simply importing files; teams must decide which record wins when dates, names, boundaries, or quantities disagree.",
        "Those decisions need an audit trail of their own."
      ]},
      { heading: "What good looks like", bullets: [
        "The user should be able to start with a shipment and retrieve the connected evidence without opening four applications and a spreadsheet.",
        "That is the difference between stored data and operational proof."
      ]}
    ],
    "Which two systems inside your organization struggle most to agree?",
    "connections-not-data",
    "A physical evidence board made from four mismatched ledgers, punch cards and map fragments that fail to align until green thread and matching stamped IDs connect them into one shipment record."
  ),
  longPost(
    5,
    "2026-12-05",
    "Buyers and Lenders Read the Same Farm Differently",
    "The buyer asks whether a shipment is defensible. The lender asks whether the business is dependable.\n\n@dimitratech can connect both conversations to the same farm and supply-chain evidence.\n\nHere is where their questions overlap, and where they do not 👇",
    [
      { heading: "The buyer starts with the product", bullets: [
        "Origin, chain of custody, quality, legality, and environmental risk shape whether a lot can enter a market or meet a contract.",
        "The focus is the shipment and the evidence attached to it."
      ]},
      { heading: "The lender starts with the operation", bullets: [
        "Production history, delivery behaviour, inventory, cash-flow timing, and operational consistency can help explain whether financing is likely to be repaid.",
        "The focus is continuity across seasons."
      ]},
      { heading: "The shared foundation", bullets: [
        "Farmer identity, mapped plots, harvest records, deliveries, and verified transactions can support both views when the data is complete and permissioned appropriately.",
        "One workflow can create several useful outputs."
      ]},
      { heading: "The boundary that matters", bullets: [
        "More data does not automatically mean a financing decision or buyer approval; standards, underwriting, verification, and commercial judgement still apply.",
        "Infrastructure strengthens the case. It does not replace the decision-maker."
      ]}
    ],
    "If you could improve one record for both buyers and lenders, which would you choose?",
    "buyers-and-lenders",
    "A split-screen analogue dossier: left side a buyer inspecting a sealed coffee lot and chain-of-custody file, right side a lender reviewing seasonal farm ledgers, both connected to the same central farmer map by green thread."
  ),
  longPost(
    6,
    "2026-12-06",
    "Offline-First Is Not a Feature. It Is the Field Reality.",
    "A farm record fails if it only works where the signal is strong.\n\n@dimitratech Connected Farmer is designed for low connectivity, shared devices, and producer networks.\n\nHere is why reliable syncing actually matters more than a polished dashboard 👇",
    [
      { heading: "The field cannot wait for perfect connectivity", bullets: [
        "Onboarding, plot visits, and activity records often happen far from stable mobile data, especially across dispersed smallholder networks.",
        "Workflows need to continue even when the connection does not."
      ]},
      { heading: "Capture first, sync carefully", bullets: [
        "Offline-first design lets field teams record essential information at the source and consolidate it when a reliable connection returns.",
        "The difficult part is preventing duplicates, conflicts, and silent data loss."
      ]},
      { heading: "Shared devices change the design", bullets: [
        "One field officer may support many farmers, and one device may move across teams or villages.",
        "Permissions, identity checks, and clear handoffs become part of data quality."
      ]},
      { heading: "The adoption test", bullets: [
        "The best field system reduces repeat visits and administrative burden instead of turning every farmer into a data-entry operator.",
        "Usability is part of traceability."
      ]}
    ],
    "What breaks first in your field workflow when connectivity disappears?",
    "offline-first",
    "A documentary field notebook scene: agronomist and farmer recording a plot on a phone with no signal, paper backup and hand-drawn map nearby, later syncing at a cooperative office through a stitched green line."
  ),
  longPost(
    7,
    "2026-12-07",
    "A Polygon Is Not a Due-Diligence System",
    "A farm boundary feels like progress because it creates something visible.\n\n@dimitratech combines mapping with supplier data, risk screening, traceability, and records.\n\nHere is why the polygon is the beginning of the evidence, not the end 👇",
    [
      { heading: "Location answers one question", bullets: [
        "A farm boundary shows where production is associated, which is essential for land-use and deforestation-risk analysis.",
        "It does not prove who supplied a shipment or whether production followed every applicable law."
      ]},
      { heading: "Risk needs context", bullets: [
        "Satellite analysis can flag land-cover change, but teams may still need dates, local evidence, ownership records, or field verification to interpret the signal.",
        "A coloured map is not a final judgement."
      ]},
      { heading: "Traceability joins geography to commerce", bullets: [
        "Deliveries and lots must remain linked to the mapped farms as product moves through collection, processing, storage, and export.",
        "Otherwise the risk result cannot follow the goods."
      ]},
      { heading: "The stronger answer", bullets: [
        "Mapping becomes useful when it sits inside a workflow that can explain origin, risk, remediation, and chain of custody together.",
        "That is what makes the evidence defensible."
      ]}
    ],
    "What proof would you want to see alongside a farm polygon?",
    "polygon-not-system",
    "A layered tracing-paper map dossier: green farm polygon on satellite texture, supplier card, land-use history, delivery receipt and shipment tag stacked physically, with annotations showing that the polygon is only one layer."
  ),
  longPost(
    8,
    "2026-12-08",
    "A Red Risk Flag Is Only the Start of the Work",
    "Risk dashboards make danger look tidy. Real remediation rarely is.\n\n@dimitratech can bring satellite screening, field records, and follow-up evidence into one environmental workflow.\n\nLet us trace what should happen after a plot turns red on the map 👇",
    [
      { heading: "A flag is not a verdict", bullets: [
        "Automated screening can surface areas that deserve review, but cloud cover, boundary errors, timing, or land-use context may affect interpretation.",
        "The result needs a documented next step."
      ]},
      { heading: "Verification creates the case file", bullets: [
        "Teams may review imagery, correct boundaries, request documents, visit the field, or gather local evidence before deciding how to classify the risk.",
        "Each action should remain attached to the original alert."
      ]},
      { heading: "Remediation must be visible", bullets: [
        "If a supplier needs corrective action, the workflow should record responsibility, deadline, evidence, and the outcome of the follow-up.",
        "A closed alert without a trail creates a new audit question."
      ]},
      { heading: "The trust test", bullets: [
        "A defensible system explains not only which plots were flagged, but how uncertainty was investigated and resolved.",
        "That turns screening into due diligence."
      ]}
    ],
    "How does your team document the journey from alert to resolution?",
    "risk-to-remediation",
    "An investigative case-file collage: red stamped plot alert, magnified satellite print, corrected boundary tracing, field photograph, signed follow-up note and final green resolution stamp, all joined by hand-drawn arrows."
  ),
  longPost(
    9,
    "2026-12-09",
    "Traceability Becomes Valuable When It Protects the Contract",
    "Traceability is often treated as a compliance cost. That misses the commercial question.\n\n@dimitratech helps cooperatives turn farm and shipment records into buyer-ready evidence.\n\nHere is how proof can move from an audit expense to contract infrastructure 👇",
    [
      { heading: "Contracts depend on confidence", bullets: [
        "Buyers want to know that origin claims, quality records, legal production, and environmental evidence will still stand when a shipment is challenged.",
        "Reliable records reduce unpleasant surprises."
      ]},
      { heading: "Speed changes negotiations", bullets: [
        "A cooperative that can retrieve plot and lot evidence during the buyer conversation can answer questions before uncertainty turns into delay.",
        "That does not guarantee a contract, but it improves readiness."
      ]},
      { heading: "Repeatability matters more than one perfect shipment", bullets: [
        "Commercial trust grows when the same workflow works across suppliers, seasons, and lots rather than being reconstructed for one showcase transaction.",
        "Consistency is part of the product."
      ]},
      { heading: "The lasting measure", bullets: [
        "The strongest traceability system is not the one with the most dashboards; it is the one that helps good suppliers remain usable to demanding markets.",
        "That is where compliance begins to support revenue."
      ]}
    ],
    "Which buyer question currently creates the longest delay for your team?",
    "contract-infrastructure",
    "A tactile commercial dossier: cooperative shipment ledger passes across a negotiating table to a buyer, with verified farm map, quality card and lot history fanned out like evidence exhibits; restrained green approval stamps."
  ),
  compactPost(
    10,
    "2026-12-10",
    "Seven Things a Buyer Should See From One Shipment",
    "A shipment should not need a detective story before a buyer can trust it.\n\n@dimitratech is connecting origin, handling, risk, and lot records into one usable evidence trail.\n\nHere are seven answers the shipment record should make easy to retrieve 👇",
    [
      "Which farms and plots supplied the product.",
      "Which farmers and deliveries formed each lot.",
      "Where lots were combined, split, processed, or stored.",
      "Which environmental and legal checks were completed.",
      "Which quality or grading events changed the product record.",
      "Who handled each important transfer or approval.",
      "Which unresolved exception still needs attention."
    ],
    "Which of these seven answers takes your team the longest to produce?",
    "seven-shipment-answers",
    "A seven-panel analogue infographic laid out like an evidence contact sheet: plot, farmer, delivery, processor, warehouse, risk check and shipment seal, each represented by a distinct linocut icon and connected by green thread."
  ),
  compactPost(
    11,
    "2026-12-11",
    "Six Signs Your Data Stack Will Struggle in an Audit",
    "Audits rarely expose one dramatic failure. They expose small shortcuts living together.\n\n@dimitratech is building around connected records rather than isolated files.\n\nUse this quick stress test before the next buyer or regulator asks for proof 👇",
    [
      "The same farmer has multiple IDs across systems.",
      "Plot boundaries exist, but no shipment links back to them.",
      "Risk screenshots are saved without the underlying case history.",
      "Supplier documents cannot be compared without manual rewriting.",
      "Lot changes depend on staff memory rather than recorded events.",
      "Corrected data replaces the old value without an audit trail."
    ],
    "Which warning sign would you investigate first?",
    "six-audit-signs",
    "A six-card audit stress-test board made from worn index cards, duplicated IDs, broken plot-to-lot string, loose screenshots, mismatched forms, memory note and overwritten record, using red stamps and green correction marks."
  ),
  compactPost(
    12,
    "2026-12-12",
    "Seven Handoffs Where Traceability Can Quietly Break",
    "Traceability usually survives the farm and fails during an ordinary handoff.\n\n@dimitratech keeps product identity connected as people, places, and lots change.\n\nWatch these seven transitions before a clean record becomes an unprovable shipment 👇",
    [
      "Farmer to collecting agent.",
      "Collection point to cooperative intake.",
      "Delivery receipt to newly created lot.",
      "Wet processing to drying and grading.",
      "Warehouse transfer to container allocation.",
      "Exporter documentation to buyer reporting.",
      "Risk exception to corrective-action closure."
    ],
    "Where would you place the strongest control?",
    "seven-handoffs",
    "A horizontal seven-step physical process infographic built from torn paper stations and stamped transfer tickets, with green stitched thread crossing each handoff and one loose knot emphasized as the risk point."
  ),
  compactPost(
    13,
    "2026-12-13",
    "Six Questions Before Anyone Says EUDR Ready",
    "EUDR ready is easy to print on a slide and harder to defend shipment by shipment.\n\n@dimitratech connects mapping, supplier proof, risk review, and chain of custody.\n\nAsk these six practical questions and demand traceable evidence behind every answer 👇",
    [
      "Can every relevant shipment be traced to its production plots?",
      "Are plot boundaries complete, current, and linked to the right suppliers?",
      "Can flagged risk be investigated and resolved with a visible trail?",
      "Do legality records match the producer and place of production?",
      "Can lot transformations be followed through collection, processing, and export?",
      "Can the team reproduce the answer quickly without rebuilding it manually?"
    ],
    "Which question would reveal the biggest gap today?",
    "six-eudr-questions",
    "A six-question readiness wheel assembled from layered kraft-paper wedges: plot, supplier, risk, legality, lot transformation and retrieval speed, surrounding a central shipment seal with hand-stamped green checks and one caution mark."
  )
];

const designSystem = [
  "Use case: infographic-diagram.",
  "Asset type: portrait 4:5 X social infographic.",
  "Style: tactile editorial field-evidence dossier assembled by hand, not a digital render.",
  "Materials: torn recycled kraft paper, off-white archival forms, graphite, wax pencil, linocut agriculture, tracing-paper maps, thread, staples, rubber stamps, imperfect photocopy grain and subtle fingerprints.",
  "Palette: agricultural forest green, warm paper, charcoal and a restrained vermilion risk accent.",
  "Composition: asymmetric human-made layout, believable scale, distinct visual hierarchy, plenty of breathing room.",
  "People: when present, documentary and imperfect, natural working poses, no plastic skin or stock-photo expressions.",
  "Constraints: no title text, no captions, no labels, no numbers, no UI, no glossy 3D, no neon glow, no futuristic holograms, no generic AI symmetry, no watermark, no invented brand marks.",
  "Branding: leave a quiet lower-right paper tab for the exact Dimitra logo overlay; do not generate the logo inside the artwork."
].join(" ");

for (const post of posts) post.imagePrompt = `${designSystem} Scene: ${post.imagePrompt}`;

const hooks = posts.map((post) => post.text.split("\n\n").slice(0, 3).join("\n\n"));
const errors = [];
posts.forEach((post, index) => {
  const hook = hooks[index];
  if (hook.length < 240 || hook.length > 260) errors.push(`Day ${post.day} hook length ${hook.length}`);
  if (!hook.includes("@dimitratech")) errors.push(`Day ${post.day} hook missing handle`);
  if (!hook.endsWith("👇")) errors.push(`Day ${post.day} hook missing continuation`);
  if (/\*\*|Conclusion/i.test(post.text)) errors.push(`Day ${post.day} has forbidden heading style`);
  if (!post.text.includes("\n\n")) errors.push(`Day ${post.day} spacing missing`);
  if (post.format === "compact_bullet_post" && post.sections[0].bullets.length < 6) errors.push(`Day ${post.day} compact bullets too short`);
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const prompts = posts.map((post) => ({
  day: post.day,
  project: post.project,
  title: post.title,
  prompt: post.imagePrompt,
  localPath: post.imageLocalPath,
  publicUrl: post.imageUrl
}));

const calendar = {
  startDate: "2026-12-01",
  endDate: "2026-12-13",
  project: "Dimitra",
  cadence: "daily from 2026-12-01 through 2026-12-13, with the IST time advancing by 30 minutes per post from 18:00 through 00:00",
  composition: { longPosts: 9, compactBulletPosts: 4 },
  posts: posts.map(({ day, date, time, project, title, format, imageLocalPath, imageUrl }) => ({ day, date, time, project, title, format, imageLocalPath, imageUrl }))
};

fs.writeFileSync("posting_threads_dimitra_december_2026.json", `${JSON.stringify(posts, null, 2)}\n`);
fs.writeFileSync("image_prompts_dimitra_december_2026.json", `${JSON.stringify(prompts, null, 2)}\n`);
fs.writeFileSync("calendar_data_dimitra_december_2026.json", `${JSON.stringify(calendar, null, 2)}\n`);
const review = [
  "# Dimitra December 2026 — 13-Day Campaign Review",
  "",
  "Prepared from the official Dimitra X activity reviewed on 30 November 2026 and current Dimitra product/EUDR sources.",
  "",
  "The dates and staggered IST times shown here are production metadata only. They are not included in the Buffer post copy.",
  "",
  ...posts.flatMap((post) => [
    `## Day ${post.day} — ${post.date} — ${post.title}`,
    "",
    `Format: ${post.format === "long_x_post" ? "Long post" : "Compact 6–7 bullet post"}`,
    "",
    `![Day ${post.day} image](${post.imageLocalPath})`,
    "",
    "### Buffer-ready copy",
    "",
    post.text,
    "",
    "<details>",
    "<summary>Image direction</summary>",
    "",
    post.imagePrompt,
    "",
    "</details>",
    ""
  ])
].join("\n");
fs.writeFileSync("dimitra_december_2026_review.md", `${review}\n`);
console.log(JSON.stringify({ posts: posts.length, hookLengths: hooks.map((hook) => hook.length), formats: posts.map((post) => post.format) }, null, 2));
