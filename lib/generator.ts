import { affiliateOffers, type AffiliateOffer } from "./affiliateData";

export type GenerationInput = {
  niche: string;
  audience: string;
  tone: string;
  contentGoal: string;
  platforms: string[];
  monetization: string;
  problem: string;
  offerId?: string;
};

export type ScriptSegment = {
  label: string;
  beat: string;
  prompts: string[];
  duration: string;
};

export type CampaignBlueprint = {
  offer: AffiliateOffer;
  hook: string;
  patternInterrupter: string;
  scriptSegments: ScriptSegment[];
  reelsCaption: string;
  reelsHashtags: string[];
  youtubeShortDescription: string;
  youtubeTags: string[];
  callToActionStack: string[];
  bonusIdeas: string[];
  contentIdeas: string[];
  postingSchedule: string[];
  productionNotes: string[];
};

const toneDescriptors: Record<string, string[]> = {
  bold: ["spicy", "no-fluff", "direct-response"],
  friendly: ["warm", "approachable", "story-first"],
  expert: ["authority-packed", "data-backed", "mentor-led"],
  playful: ["meme-friendly", "high-energy", "pattern-break"],
};

const monetizationAngles: Record<string, string[]> = {
  "list-building": [
    "Grow your email mini list using the freebie ladder",
    "Collect DMs with the 'keyword reply' automation",
    "Capture leads before the CTA hits",
  ],
  "direct-sale": [
    "Drive urgency with scarcity-backed CTA",
    "Stack social proof right before the link mention",
    "Drop price concession only in captions for exclusivity",
  ],
  "community": [
    "Invite followers into micro-community with low friction",
    "Use live Q&A to deepen trust before pitching",
    "Anchor value around community transformation stories",
  ],
  "coaching-upgrade": [
    "Present the offer as the first win before high-ticket upsell",
    "Highlight step zero of your framework as the hook",
    "Close with invite to the higher-touch container",
  ],
};

const patternInterrupts = [
  "Start with a loom-style selfie pointing at on-screen text: 'STOP scrolling'",
  "Hold the product while pacing to create movement in the first second",
  "Cut to a fast screen recording with finger overlay before you appear",
  "Begin with a bold on-screen stat and snap transition into your face",
  "Use a green-screen background of your DMs filling up",
];

const shortFormBeats: ScriptSegment[] = [
  {
    label: "Hook",
    beat: "Grab attention with a provocative question or bold claim.",
    prompts: [
      "Ask the audience if they still struggle with {problem}",
      "Promise a quick win tied to the offer",
      "Expose a common myth in the niche",
    ],
    duration: "0-3s",
  },
  {
    label: "Credibility Snap",
    beat: "Justify why you can speak on this topic in one line.",
    prompts: [
      "Share a quick stat or result you've achieved",
      "Point to social proof like messages or testimonials",
      "Mention time saved or growth experienced",
    ],
    duration: "3-6s",
  },
  {
    label: "Teach",
    beat: "Deliver a fast, structured breakdown of the solution.",
    prompts: [
      "Use 3 quick bullet points to instruct",
      "Show the workflow on screen with voiceover",
      "Contrast old vs new way and highlight difference",
    ],
    duration: "6-18s",
  },
  {
    label: "Product Bridge",
    beat: "Bridge the tip into the affiliate offer without sounding pushy.",
    prompts: [
      "Position the offer as the shortcut or toolkit",
      "Reference how often you personally use it",
      "Highlight key benefit that solves the frustration",
    ],
    duration: "18-24s",
  },
  {
    label: "CTA Stack",
    beat: "Layer urgency, incentive, and action in 3 beats.",
    prompts: [
      "Explain how to access your link or promo code",
      "Mention bonus asset waiting in the link hub",
      "Invite them to comment a keyword for DM automation",
    ],
    duration: "24-30s",
  },
];

const captionSegmentTemplates = [
  "🔥 Problem: {problem}",
  "💡 Micro-win: {microWin}",
  "🚀 Why it matters: {outcome}",
  "🎯 CTA: {cta}",
  "🔗 Link in bio or drop '{keyword}' below",
];

const youtubeDescriptionBlocks = [
  "⚡ What you get: {offerDescription}",
  "🧠 Perfect for: {audience}",
  "🎁 Bonus for my subscribers: {bonus}",
  "🛒 Grab it here: {url}",
  "📆 Content Game Plan: {plan}",
];

const shortTagSeeds: Record<string, string[]> = {
  Fitness: ["fitness", "wellness", "fitnesstips", "morningroutine"],
  Wellness: ["brainhealth", "focus", "productivityhack", "selfcare"],
  "Self-Improvement": [
    "selfcare",
    "selfimprovement",
    "habits",
    "productivity",
  ],
  "Creator Tools": [
    "creatoreconomy",
    "contentcreator",
    "shortformcontent",
    "aiworkflow",
  ],
  Tech: ["techtools", "gearreview", "creatorgear", "desksetup"],
};

const defaultTone = "friendly";

const randomFrom = <T,>(values: T[]): T => {
  if (!values.length) {
    throw new Error("Cannot pick from empty array");
  }
  return values[Math.floor(Math.random() * values.length)];
};

const buildOffer = (input: GenerationInput): AffiliateOffer => {
  if (input.offerId) {
    const direct = affiliateOffers.find((offer) => offer.id === input.offerId);
    if (direct) return direct;
  }

  const matching = affiliateOffers.filter(
    (offer) => offer.niche.toLowerCase() === input.niche.toLowerCase(),
  );

  if (matching.length) {
    return randomFrom(matching);
  }

  return randomFrom(affiliateOffers);
};

const buildHook = (offer: AffiliateOffer, input: GenerationInput): string => {
  const tone = input.tone || defaultTone;
  const descriptor =
    toneDescriptors[tone]?.[Math.floor(Math.random() * toneDescriptors[tone].length)] ??
    "attention-grabbing";

  const base = randomFrom(offer.hookAngles);
  const audience = input.audience || "your people";
  const tweak = input.problem
    ? ` so ${audience} stop feeling ${input.problem}`
    : "";

  return `${base} — ${descriptor} angle${tweak}`;
};

const fillTemplate = (template: string, tokens: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => tokens[key] ?? "");

const buildCaption = (
  offer: AffiliateOffer,
  input: GenerationInput,
): { caption: string; hashtags: string[] } => {
  const microWins = [
    `Go from ${input.problem || "struggling"} to seeing momentum in 7 days`,
    `Plug this into your ${input.platforms.join(" & ")} workflow tonight`,
    "Proof-first strategy that scales with your audience size",
  ];

  const outcomes = [
    `More clicks without acting salesy on ${input.platforms.join(", ")}`,
    "Smoother DM conversations that convert without pressure",
    `Freed up time to double-down on what actually grows ${input.audience}`,
  ];

  const caption = captionSegmentTemplates
    .map((template) =>
      fillTemplate(template, {
        problem: input.problem,
        microWin: randomFrom(microWins),
        outcome: randomFrom(outcomes),
        cta: randomFrom(offer.cta),
        keyword: input.niche.toLowerCase().replace(/\s+/g, ""),
      }),
    )
    .join("\n");

  const tags =
    shortTagSeeds[offer.niche as keyof typeof shortTagSeeds] ??
    shortTagSeeds.Tech;
  const toneTags = toneDescriptors[input.tone]?.map((item) =>
    item.replace(/[^a-z]/gi, ""),
  );

  const rawHashtags = [
    input.niche,
    ...tags,
    input.platforms.includes("Instagram") ? "reelsmarketing" : null,
    input.platforms.includes("YouTube") ? "youtubeshorts" : null,
    "affiliateprogram",
    toneTags?.[0] ?? null,
    toneTags?.[1] ?? null,
  ].filter((value): value is string => Boolean(value));

  const hashtags = Array.from(new Set(rawHashtags)).map((tag) =>
    `#${tag.toLowerCase()}`,
  );

  return { caption, hashtags };
};

const buildYoutubeDescription = (
  offer: AffiliateOffer,
  input: GenerationInput,
): { description: string; tags: string[] } => {
  const plan =
    input.contentGoal ||
    `Drop ${input.platforms.join("/")} content 3x weekly with CTA variations`;

  const bonus = randomFrom([
    "Access my swipe file of 15 viral hooks",
    "Download the Notion dashboard template",
    "Unlock the private Slack for accountability",
    "Get my automation SOP PDF instantly",
  ]);

  const description = youtubeDescriptionBlocks
    .map((template) =>
      fillTemplate(template, {
        audience: input.audience,
        offerDescription: offer.description,
        bonus,
        url: offer.landingUrl,
        plan,
      }),
    )
    .join("\n\n");

  const baseTags =
    shortTagSeeds[offer.niche as keyof typeof shortTagSeeds] ??
    shortTagSeeds.Tech;

  const tags = Array.from(
    new Set([
      input.niche.replace(/\s+/g, "").toLowerCase(),
      ...baseTags.map((tag) => tag.toLowerCase()),
      "affiliatemarketing",
      "shortformcontent",
      "reelsscripts",
    ]),
  );

  return { description, tags };
};

const buildContentIdeas = (
  offer: AffiliateOffer,
  input: GenerationInput,
): string[] => [
  `Case study carousel: Show before/after stats of someone who used ${offer.product}`,
  `POV Reel: "You after using ${offer.brand}'s ${offer.product} for 14 days" with jump cuts`,
  `Talking-head fast tips: 3 mistakes ${input.audience} makes and how ${offer.product} fixes them`,
  `Screen record workflow: How I deploy the ${offer.product} in my daily routine`,
  `UGC angle: Unboxing + mini review with overlay text about ${input.problem}`,
];

const buildPostingSchedule = (platforms: string[]): string[] => {
  const baseSchedule = [
    "Batch 3 hooks on Monday; record in 35-minute sprint",
    "Edit with jump-cut pacing + subtitles on Tuesday",
    "Schedule Instagram Reel + repurpose to Shorts on Wednesday morning",
    "Thursday: Go live or answer DMs to nurture leads",
    "Sunday: Review analytics & duplicate best performer",
  ];

  if (!platforms.includes("YouTube")) {
    return baseSchedule.filter(
      (item) => !item.toLowerCase().includes("shorts"),
    );
  }

  return baseSchedule;
};

const buildProductionNotes = (
  offer: AffiliateOffer,
  input: GenerationInput,
): string[] => [
  `${input.tone === "playful" ? "Lean into jump cuts + meme captions." : "Use crisp B-roll transitions."} Overlay the offer's core benefit in the first 2 seconds.`,
  `Show the product or interface during the "teach" segment for proof.`,
  `Mention the commission structure casually to build curiosity among creators.`,
  `Always pin a comment with CTA + bonus reminder immediately after posting.`,
];

export const generateCampaign = (
  input: GenerationInput,
): CampaignBlueprint => {
  const offer = buildOffer(input);
  const hook = buildHook(offer, input);
  const patternInterrupter = randomFrom(patternInterrupts);
  const scriptSegments = shortFormBeats.map((segment) => ({
    ...segment,
    prompts: segment.prompts.map((prompt) =>
      fillTemplate(prompt, {
        problem: input.problem,
        niche: input.niche,
        offer: offer.product,
      }),
    ),
  }));

  const { caption: reelsCaption, hashtags: reelsHashtags } = buildCaption(
    offer,
    input,
  );
  const {
    description: youtubeShortDescription,
    tags: youtubeTags,
  } = buildYoutubeDescription(offer, input);

  const callToActionStack = [
    randomFrom(offer.cta),
    randomFrom(monetizationAnglesFor(input.monetization)),
    "Comment the keyword for the automation to send the link instantly.",
  ];

  const bonusIdeas = monetizationAngles[input.monetization] ?? [
    "Bundle with a free resource to collect emails",
    "Offer DM audit for first ten buyers",
    "Create a notion tracker for buyers to stay accountable",
  ];

  const contentIdeas = buildContentIdeas(offer, input);
  const postingSchedule = buildPostingSchedule(input.platforms);
  const productionNotes = buildProductionNotes(offer, input);

  return {
    offer,
    hook,
    patternInterrupter,
    scriptSegments,
    reelsCaption,
    reelsHashtags,
    youtubeShortDescription,
    youtubeTags,
    callToActionStack,
    bonusIdeas,
    contentIdeas,
    postingSchedule,
    productionNotes,
  };
};

const monetizationAnglesFor = (key: string) =>
  monetizationAngles[key] ?? monetizationAngles["direct-sale"];
