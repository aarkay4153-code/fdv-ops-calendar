const fs = require("fs");
const path = require("path");
const { addDaysYmd, validatePostingThreads } = require("./posting-thread-core");

const startDate = "2026-12-30";
const imageDir = "images/dimitra-batch-2026-12-30";
const publicBase = "https://aarkay4153-code.github.io/fdv-ops-calendar/images/dimitra-batch-2026-12-30";

const records = [
  {
    title: "EUDR Readiness for Coffee and Commodity Supply Chains",
    slug: "01-eudr-readiness",
    hook: [
      "A shipment can look clean on paper and still fail the buyer’s most basic question: where did each lot grow?",
      "@dimitratech connects plot maps, satellite checks, and handling records so origin can be followed through the supply chain.",
      "Here’s what that kind of readiness asks of a cooperative 👇",
    ],
    sections: [
      { heading: "1. Start with the plot, not the shipment", body: "A broad statement about a region is rarely enough when a buyer needs to understand where a specific lot came from. The cooperative needs farm-level records that can be connected to the product moving downstream.", bullets: ["Map the member plots linked to production.", "Keep farm and lot records connected as products are collected.", "Make origin evidence usable by the people who need to review it."] },
      { heading: "2. Build evidence while the season is moving", body: "Mapping after a buyer’s request can turn into a scramble. Records are more useful when they’re gathered as part of normal cooperative work, then kept current as the crop moves through handling.", bullets: ["Satellite checks can add land-use context to mapped plots.", "Staff can flag missing or unclear farm information for follow-up.", "Each new season can build on records already in place."] },
      { heading: "3. Let the report come from the records", body: "A due diligence report is strongest when it reflects the work already captured, rather than a separate paperwork exercise assembled at the last minute.", bullets: ["Bring plot information, satellite evidence, and lot history together.", "Give exporters and buyers a clearer trail to review.", "Reduce the need to reconstruct the same evidence repeatedly."] },
      { heading: "4. The practical test", body: "The real test is whether a cooperative can answer “where did this lot come from?” with evidence that follows the product.", bullets: ["What part of that chain is hardest to document today?"] },
    ],
    imageScene: "A cooperative field officer and coffee farmer study a paper plot map while a buyer waits beside a plain coffee crate; show the question of whether each lot can be traced to its farms.",
  },
  {
    title: "Connected Farmer Platform Open Access",
    slug: "02-open-access",
    hook: [
      "Farm records shouldn’t begin and end inside a project office.",
      "@dimitratech has opened Connected Farmer for direct registration, giving growers and cooperatives a way to start building records themselves.",
      "Let’s look at what that change makes possible 👇",
    ],
    sections: [
      { heading: "1. Give farmers a place to begin", body: "A farmer should be able to start recording fields and activities without waiting for a program to arrive. A basic digital history can be useful even before a cooperative or buyer asks for it.", bullets: ["Individual growers can begin with field mapping and farm records.", "Farmers choose what information they want to share.", "A record can grow over time instead of being created all at once."] },
      { heading: "2. Make room for cooperative workflows", body: "A cooperative has a different job from an individual grower. It needs to manage member information, intake, processing, and lots while keeping the links between them clear.", bullets: ["Cooperative tools can support member onboarding and shared operations.", "Intake and processing records help maintain a connected history.", "Additional capabilities can be added as needs become clearer."] },
      { heading: "3. Start broad, deepen where needed", body: "The supplied source describes support across more than 50 commodities, with more specialized workflows currently available for coffee and cacao. That gives organizations room to begin with common tools and build from there.", bullets: ["Mapping and record keeping can serve many crop types.", "Coffee and cacao have more developed workflows in the supplied material.", "Groups can add capabilities as their operations demand them."] },
      { heading: "4. Access is only the first step", body: "Making registration open lowers the barrier to starting. The value comes when farmers and cooperatives keep using the records in everyday work.", bullets: ["What would make a digital farm record worth maintaining for you?"] },
    ],
    imageScene: "A farmer opens a small gate into a field while a cooperative manager opens another toward a shared record book; both begin their own path into farm records.",
  },
  {
    title: "Farmer Data Ownership and Governance",
    slug: "03-data-ownership",
    hook: [
      "Farm data can open better market doors, or become one more thing taken out of a farmer’s hands.",
      "@dimitratech says growers own their records and decide when to share them with other parties.",
      "That choice changes the relationship behind the data 👇",
    ],
    sections: [
      { heading: "1. Make ownership practical", body: "Ownership matters when it affects real choices: what a farmer records, who can see it, and whether it can be used for a new purpose.", bullets: ["Farm records remain under the farmer’s control.", "Cooperative records belong to the organization that maintains them.", "Sharing should follow consent, not assumption."] },
      { heading: "2. Collect once, use carefully", body: "Farmers and cooperative staff can be asked for the same information by buyers, lenders, and programs. Reusing well-governed records can reduce that repetition.", bullets: ["A mapped plot may support several legitimate workflows.", "Each request should be clear about what information is needed.", "Sensitive details should not travel just because a record exists."] },
      { heading: "3. Build a useful farm history", body: "A digital record becomes more valuable when it connects fields, activities, and harvests across seasons. It gives the farmer a reference point, not just a form to fill in for someone else.", bullets: ["Records can help farmers review their own operations.", "Selected information can be shared with buyers or lenders.", "A consistent history can make later requests easier to answer."] },
      { heading: "4. Trust has to be earned in use", body: "The promise of data ownership is credible only if people understand and can exercise their choices.", bullets: ["What would you want to control before sharing your farm data?"] },
    ],
    imageScene: "At a cooperative table, a farmer keeps a thick field notebook close while choosing one page to share with a representative who waits respectfully; show consent and ownership.",
  },
  {
    title: "AI Tools for Pest Prediction and Farm Insights",
    slug: "04-ai-farm-insights",
    hook: [
      "A pest warning is useful only if it arrives before the damage is obvious.",
      "@dimitratech is bringing photo reading and farm-data assistance into Connected Farmer, with users reviewing suggestions before they are saved.",
      "Let’s see where AI could help on the farm 👇",
    ],
    sections: [
      { heading: "1. Spot risk early enough to respond", body: "Farm conditions change quickly. Models that combine field information with weather and pest patterns can help identify where attention may be needed sooner.", bullets: ["Risk forecasts can help farmers watch for developing threats.", "Earlier notice may give people more time to assess a field.", "Any alert still needs to fit local conditions and judgment."] },
      { heading: "2. Turn rough inputs into usable records", body: "Farm work doesn’t always arrive as neat typed data. A photo of handwritten notes or a plant symptom can be a more natural starting point.", bullets: ["Photo tools can suggest a structured record.", "The user reviews the suggestion before saving it.", "AI assistance should reduce repetitive entry, not remove farmer oversight."] },
      { heading: "3. Keep insights close to the farm history", body: "When analysis sits beside the same maps and records used for day-to-day management, a recommendation has more context than a detached alert.", bullets: ["Farm data can help compare conditions across plots.", "Satellite inputs may highlight changes that need a closer look.", "Records can connect observations to later decisions."] },
      { heading: "4. Assistance still needs a human check", body: "AI is most useful when it helps people notice, organize, and decide. It shouldn’t be presented as a substitute for local knowledge.", bullets: ["Where would an earlier signal save the most effort on your farm?"] },
    ],
    imageScene: "A farmer and field agent inspect a damaged cacao leaf over a rough notebook; one points at the leaf while the other reviews a plain phone with no visible interface.",
  },
  {
    title: "Satellite Monitoring and Deforestation Detection",
    slug: "05-satellite-monitoring",
    hook: [
      "A satellite image is not a supply-chain record by itself.",
      "@dimitratech links plot checks to farm histories and shipment lots, giving land-use evidence the context it needs.",
      "Here’s how monitoring can travel from field to buyer 👇",
    ],
    sections: [
      { heading: "1. Begin with a mapped plot", body: "Satellite information becomes easier to interpret when there is a clear boundary to compare it against. Mapping gives the observation a location and an owner in the workflow.", bullets: ["Plot boundaries create a reference for land-use checks.", "Historical and current imagery can help show change over time.", "Unclear results can be sent for local follow-up."] },
      { heading: "2. Treat monitoring as a timeline", body: "A single check offers one moment. Ongoing monitoring can help teams see whether conditions have changed and when they may need to investigate.", bullets: ["Regular reviews can surface issues earlier.", "Field teams can verify a flagged area on the ground.", "A history makes later questions easier to trace."] },
      { heading: "3. Keep the evidence attached to the lot", body: "A mapped farm is only part of the story. Buyers also need to know which plots contributed to a specific harvest or shipment.", bullets: ["Connect plots to the lots they produce.", "Carry relevant satellite evidence alongside origin records.", "Preserve that connection as products move through handling."] },
      { heading: "4. Evidence needs context", body: "Satellite checks can strengthen a record, but they work best beside farm knowledge and handling history.", bullets: ["What would make remote monitoring more useful to your cooperative?"] },
    ],
    imageScene: "A field officer crouches beside a boundary marker, matching a folded plot map to a distant forest edge while a farmer points out a change; a tiny hand-drawn satellite sits in the sky.",
  },
  {
    title: "Generating and Using Due Diligence Reports",
    slug: "06-due-diligence-report",
    hook: [
      "When a buyer asks for proof, a cooperative shouldn’t have to rebuild the season from scattered files.",
      "@dimitratech’s Due Diligence Reports draw on farm, satellite, and lot records already held in the platform.",
      "Let’s follow the evidence into the report 👇",
    ],
    sections: [
      { heading: "1. Gather the pieces buyers need to see", body: "A report is easier to review when its evidence is organized around the lot, rather than spread across unrelated files and messages.", bullets: ["Include farm maps linked to the relevant production.", "Bring in satellite checks and handling records where available.", "Make the lot’s path understandable to a downstream reader."] },
      { heading: "2. Build from work already done", body: "If maps and lot records are maintained during the season, producing a report doesn’t have to mean starting from zero.", bullets: ["Select the farms and lots tied to a shipment.", "Reuse current records rather than copying them into new forms.", "Check gaps before the report is shared."] },
      { heading: "3. Make handoffs less fragile", body: "Cooperatives, exporters, and buyers may all need to work from the same underlying evidence. A clear structure can reduce repeated interpretation at each handoff.", bullets: ["Give exporters a consistent evidence package to pass on.", "Keep source records available for follow-up questions.", "Use the same process across shipments where it fits."] },
      { heading: "4. The report reflects the routine", body: "A polished document cannot repair missing farm records. The strongest report grows naturally from careful work throughout the season.", bullets: ["Which piece of evidence tends to take longest to assemble?"] },
    ],
    imageScene: "A cooperative clerk pulls one orderly report from farm maps, lot tags, and satellite prints while an exporter and buyer examine the same page from opposite sides of a desk.",
  },
  {
    title: "Supply Chain Traceability and Chain of Custody",
    slug: "07-chain-of-custody",
    hook: [
      "Coffee doesn’t stop being traceable when it leaves the farm gate.",
      "@dimitratech connects mapped origins with intake, processing, and shipment records across cooperative workflows.",
      "Here’s where chain of custody can break, and how records help 👇",
    ],
    sections: [
      { heading: "1. Keep the lot identifiable", body: "When harvests are collected and combined, origin information can become harder to follow. The workflow needs a way to retain the relationship between farms and lots.", bullets: ["Record which member farms contribute to each lot.", "Keep the lot identity through collection and consolidation.", "Preserve details needed to trace it back later."] },
      { heading: "2. Record what happens after harvest", body: "Processing changes the product, but it shouldn’t erase its history. Standard records help explain what happened between farm and shipment.", bullets: ["Log intake at collection points.", "Capture relevant processing and storage steps.", "Use consistent templates where they fit the crop and operation."] },
      { heading: "3. Give buyers something they can follow", body: "Buyers need more than a claim of origin. They need a chain of records they can understand and check against the lot they receive.", bullets: ["Link source plots to handling history.", "Keep evidence available for quality and compliance questions.", "Make the handoff from cooperative to exporter clearer."] },
      { heading: "4. Traceability is a habit", body: "A chain is only as strong as its least-recorded handoff. Building the habit before a request arrives makes the whole supply chain easier to explain.", bullets: ["Where does your traceability trail go quiet?"] },
    ],
    imageScene: "A coffee sack passes through farmer, collection worker, processor, and exporter hands; one tied tag travels with the bag through every handoff.",
  },
  {
    title: "The Role of the $DMTR Token",
    slug: "08-dmtr-token-utility",
    hook: [
      "A token has a stronger case when it serves a real workflow.",
      "@dimitratech positions $DMTR around access to selected reports, AI tools, and services in its agriculture ecosystem.",
      "Let’s separate platform utility from token speculation 👇",
    ],
    sections: [
      { heading: "1. Start with the service", body: "The practical work happens in farm management, reporting, and analysis. The token’s role makes sense only when it connects to a service someone needs.", bullets: ["Selected reports and tools have been associated with $DMTR use.", "Platform functions remain the core value for farmers and organizations.", "Token mechanics should be explained alongside the service they support."] },
      { heading: "2. Connect activity to real operations", body: "A useful model links activity to actual work rather than treating every token movement as proof of product demand.", bullets: ["Reporting and analysis can relate to agricultural workflows.", "The ecosystem includes app tools, satellite analytics, and record systems.", "Users should understand what a token enables."] },
      { heading: "3. Keep expectations grounded", body: "A utility token does not remove the need to assess the platform itself. For farmers, the usefulness of the records and tools should come first.", bullets: ["Consider the workflow before considering the token.", "Avoid treating utility as a promise of financial return.", "Keep product use separate from speculation."] },
      { heading: "4. Usefulness is the test", body: "The strongest case for $DMTR is a service that solves a real problem and is used for that reason.", bullets: ["Which agricultural workflow should token utility support most clearly?"] },
    ],
    imageScene: "A farmer and cooperative technician discuss a crop report at a workbench; a small coin is pushed aside while the report, field map, and practical service stay in focus.",
  },
  {
    title: "Expanding Digital Records Across Many Commodities",
    slug: "09-commodity-coverage",
    hook: [
      "One farm-record system can’t be useful only to one crop.",
      "@dimitratech says Connected Farmer supports more than 50 commodities, with deeper workflows today for coffee and cacao.",
      "That breadth matters for mixed cooperatives 👇",
    ],
    sections: [
      { heading: "1. Keep the basics useful across crops", body: "Field mapping, activity records, and satellite checks are not limited to a single commodity. They can give many farm operations a common digital starting point.", bullets: ["Map plots and maintain farm histories across crop types.", "Use core records even where specialized workflows are lighter.", "Keep information organized in one place where practical."] },
      { heading: "2. Match depth to the real workflow", body: "The source describes stronger specialized workflows for coffee and cacao. Broad support doesn’t mean every commodity has identical tools.", bullets: ["Use crop-specific templates where they are available.", "Identify gaps before promising a full workflow.", "Let user needs guide what gets added next."] },
      { heading: "3. Grow from one farm to a network", body: "A platform should support both an individual grower and a cooperative coordinating many members. The shared foundation makes expansion more manageable.", bullets: ["Farmers can keep personal farm records.", "Cooperatives can organize member plots and operations.", "Teams can add advanced analysis as requirements grow."] },
      { heading: "4. Breadth has to remain practical", body: "Supporting many commodities is a start; usefulness depends on how well the system fits each crop and its buyers.", bullets: ["Which crop should be better served next?"] },
    ],
    imageScene: "A cooperative manager stands among farmers carrying coffee, cacao, rubber, and palm fruit while sorting one shared field notebook beside separate crop baskets.",
  },
  {
    title: "Partnerships Supporting National and Regional Scale",
    slug: "10-local-partnerships",
    hook: [
      "Agriculture technology scales only when local operations can use it.",
      "@dimitratech’s work with partners such as PT Surveyor Indonesia combines digital traceability tools with local verification capacity.",
      "Let’s see why the people around the platform matter 👇",
    ],
    sections: [
      { heading: "1. Pair tools with local knowledge", body: "National and regional partners understand how farmers, cooperatives, and compliance processes work on the ground. That knowledge can shape how technology is used.", bullets: ["Local teams know relationships and operating realities.", "Digital systems can organize mapping and traceability records.", "Verification work can connect records to local practice."] },
      { heading: "2. Build around the supply chain", body: "A partnership becomes useful when it supports the actual path from farm to buyer, not just a technology demonstration.", bullets: ["Focus on the commodities and groups involved.", "Give cooperatives a clear role in member mapping and records.", "Keep evidence connected to lots and downstream requirements."] },
      { heading: "3. Learn from deployment", body: "Working across different regions can reveal where the same process works and where it needs adjustment. Scale depends on learning, not simply copying.", bullets: ["Adapt workflows to local operations.", "Use feedback to find missing steps and training needs.", "Keep responsibilities clear between technology and field partners."] },
      { heading: "4. Reach is built together", body: "The platform provides tools; partners help make those tools workable in real places.", bullets: ["What should a strong local partner bring beyond access to a network?"] },
    ],
    imageScene: "At a working farm’s edge, a local verification officer and cooperative leader compare a farm map with the real fields behind them; farmers join the conversation.",
  },
  {
    title: "Carbon Monitoring, Reporting, and Verification",
    slug: "11-carbon-mrv",
    hook: [
      "Environmental claims are only as convincing as the evidence behind them.",
      "@dimitratech’s farm and forest records can also support carbon monitoring, reporting, and verification workflows.",
      "Here’s how compliance data may do more than one job 👇",
    ],
    sections: [
      { heading: "1. Begin with data already being collected", body: "Farm maps and activity logs can form a practical base for environmental programs. Reusing them can reduce duplicate collection when the purpose is clear and consented.", bullets: ["Plot records can provide a location for monitoring.", "Activity logs can help document relevant changes.", "Data should be gathered for a clear purpose."] },
      { heading: "2. Make outcomes verifiable", body: "Carbon and conservation claims need evidence that others can review. Digital records can help organize that evidence over time.", bullets: ["Keep observations connected to specific plots.", "Record how monitoring was carried out.", "Make supporting information easier for partners to assess."] },
      { heading: "3. Connect programs to communities", body: "Environmental programs involve people who live and work in the landscape. Monitoring should support accountability to those communities as well as funders and buyers.", bullets: ["Local participation matters to conservation work.", "Clear records can support project reporting.", "Any potential value should be tied to verified outcomes, not assumed."] },
      { heading: "4. Evidence needs to travel responsibly", body: "One record system may support compliance and environmental reporting, but each use still needs proper governance.", bullets: ["What would make carbon monitoring credible to your community?"] },
    ],
    imageScene: "A community monitor and farmer walk from cultivated plots toward a forest edge, carrying a field notebook and carefully observing the land.",
  },
  {
    title: "What AgTech Recognition Says About Connected Farmer",
    slug: "12-agtech-recognition",
    hook: [
      "Awards are easy to announce; harder to show what the product does in everyday farm work.",
      "@dimitratech’s Connected Farmer was named 2026 Overall AgTech Solution of the Year, recognizing work across mapping and traceability.",
      "Let’s look past the trophy at the platform itself 👇",
    ],
    sections: [
      { heading: "1. Look at what was recognized", body: "The supplied source ties the award to farm mapping, traceability, and decision support, including deployments in more than 30 countries.", bullets: ["Recognition can draw attention to a platform’s scope.", "The underlying work still needs to solve everyday problems.", "Deployment experience matters more than a trophy alone."] },
      { heading: "2. Follow the same data through different jobs", body: "A platform’s strength may be in connecting simple farm records to larger supply-chain needs.", bullets: ["A farmer’s harvest entry can support a farm history.", "Mapping and lot records can support traceability.", "The same foundation may feed documentation for buyers."] },
      { heading: "3. Treat the award as a checkpoint", body: "Recognition can open a conversation, but it doesn’t prove every workflow is complete. Direct access and continued development are part of the next test.", bullets: ["Broader registration can make tools easier to try.", "User feedback should shape what gets improved.", "New features need to work in real conditions."] },
      { heading: "4. The product has to keep earning attention", body: "An award is a moment; usefulness is a habit.", bullets: ["What would you want to see Connected Farmer improve next?"] },
    ],
    imageScene: "A farmer demonstrates a field map and harvest ledger to a neighbor; a modest award ribbon is pinned far in the background while the working records take focus.",
  },
  {
    title: "Digital Farm Management for Smallholder Farmers",
    slug: "13-farm-management",
    hook: [
      "A farm app matters when it fits the day, not just the demo.",
      "@dimitratech’s Connected Farmer lets growers map fields, log activity, and keep records that can sync when connectivity returns.",
      "Here’s what useful farm management looks like 👇",
    ],
    sections: [
      { heading: "1. Replace scattered notes with a growing history", body: "A farmer’s knowledge is already there, often across notebooks, memory, and conversations. Digital tools can make that information easier to find later.", bullets: ["Map fields and record crops, activities, and harvests.", "Keep a history that can carry across seasons.", "Make records useful to the farmer, not only outside reviewers."] },
      { heading: "2. Design for the field, not perfect connectivity", body: "Farm work doesn’t pause because a signal disappears. The source describes mobile use that can capture information and sync when a connection returns.", bullets: ["Enter records where the work happens.", "Keep the workflow usable in low-connectivity settings.", "Sync information later when service is available."] },
      { heading: "3. Reduce the paperwork burden", body: "Photo-based entry and AI assistance may help with repetitive tasks, while templates can make common cooperative workflows clearer.", bullets: ["Use photos as a starting point for record entry.", "Review suggestions before accepting them.", "Spend less time recreating information already captured."] },
      { heading: "4. Let the record become useful over time", body: "A few fields entered once won’t transform farm management. A reliable history can help a farmer see patterns and answer future questions.", bullets: ["What would you want your farm record to remember?"] },
    ],
    imageScene: "A smallholder records a harvest observation beside a crop row, with a child holding a basket nearby; show farm management as ordinary daily rhythm, not a futuristic app scene.",
  },
  {
    title: "Blockchain for Immutable Agricultural Records",
    slug: "14-blockchain-records",
    hook: [
      "A PDF can be edited. A trustworthy record needs a way to show if it changed.",
      "@dimitratech can anchor selected records on blockchain, adding a tamper-evident trail while keeping sensitive details controlled.",
      "Let’s see where that proof fits 👇",
    ],
    sections: [
      { heading: "1. Make changes detectable", body: "A tamper-evident record can help a reviewer see whether important information has been altered after it was created.", bullets: ["Selected reports or transactions may be anchored on-chain.", "The record can retain evidence of its history.", "This supports auditability; it doesn’t prove every input was true."] },
      { heading: "2. Keep the protocol beneath the workflow", body: "Farmers and cooperative staff need usable tools first. Protocol infrastructure can standardize how activity is recorded behind those workflows.", bullets: ["Applications handle mapping and farm operations.", "Protocol components can support consistent accounting and records.", "On-chain elements complement off-chain information."] },
      { heading: "3. Share proof without exposing everything", body: "Verifiability and privacy have to work together. Buyers may need confidence in origin without receiving every sensitive detail about a farmer.", bullets: ["Share relevant evidence with the right parties.", "Keep personal and commercial information controlled.", "Use consent and purpose to guide what is disclosed."] },
      { heading: "4. Proof is strongest when it has context", body: "An immutable record can show that data stayed intact; the quality of the original information still matters.", bullets: ["What should be verifiable without becoming public?"] },
    ],
    imageScene: "An exporter and cooperative clerk inspect a paper record and its untouched carbon copy; a physical seal and filing trail suggest tamper-evidence without digital chain imagery.",
  },
  {
    title: "Preparing Cooperatives for Buyer and Lender Requirements",
    slug: "15-cooperative-readiness",
    hook: [
      "The worst time to start mapping farms is after a buyer asks for the records.",
      "@dimitratech’s Connected Farmer brings mapping, lot tracking, and reporting into cooperative workflows before requests land.",
      "Here’s how preparation can preserve options 👇",
    ],
    sections: [
      { heading: "1. Know what partners may ask for", body: "Buyers and lenders can request plot maps, origin details, and supporting evidence. A cooperative that understands those needs early has more time to respond well.", bullets: ["List the records current partners expect.", "Find which member farms or lots are missing information.", "Keep evidence organized before the request arrives."] },
      { heading: "2. Make mapping part of the routine", body: "If mapping happens only during a compliance push, staff and farmers carry an extra burden. It’s easier to sustain when it fits intake and membership work.", bullets: ["Train field agents and cooperative staff.", "Keep data-quality checks close to the work.", "Update records as farms and operations change."] },
      { heading: "3. Use a foundation that can grow", body: "The supplied source describes free Community and Cooperative editions as a way to begin building records, with additional capabilities available as needs grow.", bullets: ["Start with mapping and basic record keeping.", "Add reporting or analysis when the workflow calls for it.", "Keep individual farm and cooperative records connected."] },
      { heading: "4. Preparation can widen choices", body: "The same records may help with compliance, quality claims, or finance conversations. That doesn’t guarantee a better deal, but it gives the cooperative a clearer starting point.", bullets: ["Which partner request would you prepare for first?"] },
    ],
    imageScene: "Before a buyer meeting, cooperative staff calmly check farm maps and a lot ledger while a field agent adds a missing plot detail; preparation appears as routine work, not panic.",
  },
];

function postText(record) {
  const blocks = [...record.hook];
  for (const section of record.sections) {
    blocks.push(section.heading, section.body, ...section.bullets.map((bullet) => `▪️ ${bullet}`));
  }
  return blocks.join("\n\n");
}

function scheduleTime(day) {
  const total = 18 * 60 + (day - 1) * 15;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

const posts = records.map((record, index) => {
  const day = index + 1;
  const date = addDaysYmd(startDate, index);
  const imageLocalPath = `${imageDir}/${record.slug}.png`;
  const imageUrl = `${publicBase}/${record.slug}.png`;
  return {
    day,
    date,
    time: scheduleTime(day),
    project: "Dimitra",
    handle: "@dimitratech",
    title: record.title,
    format: "long_x_post",
    text: postText(record),
    sections: record.sections.map(({ heading, bullets }) => ({ heading, bullets })),
    imageLocalPath,
    imageUrl,
    sourceLinks: ["https://www.dimitra.io/"],
  };
});

const prompts = records.map((record, index) => {
  const post = posts[index];
  return {
    day: post.day,
    project: "Dimitra",
    handle: "@dimitratech",
    title: record.title,
    prompt: `Portrait 4:5 black-and-white pencil-and-ink newspaper editorial caricature on lightly textured newsprint. Scene: ${record.imageScene} Use expressive, respectful human faces and gestures, loose imperfect contour lines and hand-worked cross-hatching. Keep the art monochrome; add the exact Dimitra logo afterward as a separate green overlay in the lower-right corner. No generated logo, text, letters, labels, numbers, UI, watermark, color, watercolor, gradients, collage, glossy digital finish, or futuristic effects.`,
    localPath: post.imageLocalPath,
    publicUrl: post.imageUrl,
  };
});

const calendar = {
  startDate,
  endDate: posts.at(-1).date,
  project: "Dimitra",
  cadence: "One post daily, starting 2026-12-30, with a 15-minute later time each day from 18:00 through 21:30 IST.",
  timezone: "Asia/Kolkata",
  posts: posts.map(({ day, date, time, title, format, imageLocalPath, imageUrl }) => ({
    day, date, time, project: "Dimitra", title, format, imageLocalPath, imageUrl,
  })),
};

const validation = validatePostingThreads(posts);
if (validation.length) throw new Error(validation.join("; "));

const root = process.cwd();
for (const [filename, value] of [
  ["posting_threads_dimitra_editorial_15.json", posts],
  ["image_prompts_dimitra_editorial_15.json", prompts],
  ["calendar_data_dimitra_editorial_15.json", calendar],
]) {
  fs.writeFileSync(path.join(root, filename), `${JSON.stringify(value, null, 2)}\n`);
}
console.log(JSON.stringify({ posts: posts.length, prompts: prompts.length, startDate, endDate: calendar.endDate }));
