"use client";

import { FormEvent, useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  affiliateOffers,
  type AffiliateOffer,
} from "@/lib/affiliateData";
import {
  generateCampaign,
  type CampaignBlueprint,
  type GenerationInput,
} from "@/lib/generator";

const platformOptions = ["Instagram", "YouTube", "TikTok"];
const toneOptions = ["friendly", "bold", "expert", "playful"];
const monetizationOptions = [
  { value: "direct-sale", label: "Direct Sale / DM Close" },
  { value: "list-building", label: "List Building" },
  { value: "community", label: "Community On-Ramp" },
  { value: "coaching-upgrade", label: "Coaching Upgrade" },
];

const uniqueNiches = Array.from(
  new Set(affiliateOffers.map((offer) => offer.niche)),
);

const defaultOffer = affiliateOffers[1] ?? affiliateOffers[0];

const defaultInput: GenerationInput = {
  niche: defaultOffer?.niche ?? "Creator Tools",
  audience: "busy creators needing smarter workflows",
  tone: "friendly",
  contentGoal: "Publish 3 Reels + 2 Shorts weekly that convert to affiliate clicks",
  platforms: ["Instagram", "YouTube"],
  monetization: "direct-sale",
  problem: "stressed about creating daily content without burning out",
  offerId: defaultOffer?.id,
};

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <div className="section-heading">
    <span className="section-heading__eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    <p>{description}</p>
  </div>
);

const OfferCard = ({
  offer,
  active,
  onSelect,
}: {
  offer: AffiliateOffer;
  active: boolean;
  onSelect: (offerId: string) => void;
}) => (
  <button
    type="button"
    className={clsx("offer-card", active && "offer-card--active")}
    onClick={() => onSelect(offer.id)}
  >
    <div className="offer-card__brand">{offer.brand}</div>
    <h3>{offer.product}</h3>
    <p>{offer.description}</p>
    <div className="offer-card__meta">
      <span>{offer.niche}</span>
      <span>{offer.commission}</span>
    </div>
  </button>
);

const copyToClipboard = async (
  label: string,
  text: string,
  onComplete: (label: string) => void,
) => {
  try {
    await navigator.clipboard.writeText(text);
    onComplete(label);
    setTimeout(() => onComplete(""), 2500);
  } catch (error) {
    console.error("Unable to copy content", error);
  }
};

export default function Home() {
  const [input, setInput] = useState<GenerationInput>(defaultInput);
  const [blueprint, setBlueprint] = useState<CampaignBlueprint>(() =>
    generateCampaign(defaultInput),
  );
  const [copiedLabel, setCopiedLabel] = useState("");

  const selectedOffer = useMemo(
    () =>
      affiliateOffers.find((offer) => offer.id === input.offerId) ??
      affiliateOffers[0],
    [input.offerId],
  );

  const handleChange = (field: keyof GenerationInput, value: unknown) => {
    setInput((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const togglePlatform = (platform: string) => {
    setInput((prev) => {
      const exists = prev.platforms.includes(platform);
      return {
        ...prev,
        platforms: exists
          ? prev.platforms.filter((item) => item !== platform)
          : [...prev.platforms, platform],
      };
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBlueprint(generateCampaign(input));
  };

  return (
    <main className="main-shell">
      <header className="hero">
        <span className="hero__badge">Affiliate Launch OS</span>
        <h1>
          Launch AI-crafted affiliate campaigns that print attention on
          Instagram Reels &amp; YouTube Shorts.
        </h1>
        <p>
          Drop your niche, vibe, and goal — we&apos;ll build the hook, video
          script, captions, CTA stack, and promo checklist so you can focus on
          creating scroll-stopping content that converts.
        </p>
        <div className="hero__cta">
          <div>
            <strong>Short-form ready.</strong> Optimised for 30s Reels, Shorts,
            and TikTok.
          </div>
          <div>
            <strong>Affiliate proven.</strong> Curated offers with high
            commissions and aligned angles.
          </div>
          <div>
            <strong>Distribution built-in.</strong> Hashtag packs, posting
            cadence, and DM automations.
          </div>
        </div>
      </header>

      <section className="glass-panel">
        <SectionHeading
          eyebrow="Your inputs"
          title="Tell the AI how you sell"
          description="Dial in your audience, tone, and offer. We’ll translate it into a plug-and-play promo system."
        />

        <form className="input-grid" onSubmit={handleSubmit}>
          <label className="form-control">
            <span>Niche</span>
            <select
              value={input.niche}
              onChange={(event) => handleChange("niche", event.target.value)}
            >
              {uniqueNiches.map((niche) => (
                <option key={niche} value={niche}>
                  {niche}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span>Audience Persona</span>
            <input
              value={input.audience}
              onChange={(event) => handleChange("audience", event.target.value)}
              placeholder="ex: solopreneurs scaling personal brands"
              required
            />
          </label>

          <label className="form-control">
            <span>Tone &amp; Energy</span>
            <select
              value={input.tone}
              onChange={(event) => handleChange("tone", event.target.value)}
            >
              {toneOptions.map((tone) => (
                <option key={tone} value={tone}>
                  {tone}
                </option>
              ))}
            </select>
          </label>

          <label className="form-control">
            <span>Content Goal</span>
            <input
              value={input.contentGoal}
              onChange={(event) =>
                handleChange("contentGoal", event.target.value)
              }
              placeholder="ex: Convert content binge-watchers into buyers"
              required
            />
          </label>

          <label className="form-control full-width">
            <span>Audience Pain Point</span>
            <textarea
              value={input.problem}
              onChange={(event) => handleChange("problem", event.target.value)}
              placeholder="ex: Spending hours editing videos that don't convert"
            />
          </label>

          <fieldset className="form-control">
            <legend>Primary Platforms</legend>
            <div className="chip-group">
              {platformOptions.map((platform) => (
                <button
                  type="button"
                  key={platform}
                  className={clsx(
                    "chip",
                    input.platforms.includes(platform) && "chip--active",
                  )}
                  onClick={() => togglePlatform(platform)}
                >
                  {platform}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="form-control">
            <span>Monetisation Strategy</span>
            <select
              value={input.monetization}
              onChange={(event) =>
                handleChange("monetization", event.target.value)
              }
            >
              {monetizationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <div className="input-grid__offers full-width">
            <span className="input-grid__offers-label">
              Curated Affiliate Offers
            </span>
            <div className="input-grid__offers-list">
              {affiliateOffers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  active={offer.id === input.offerId}
                  onSelect={(offerId) => handleChange("offerId", offerId)}
                />
              ))}
            </div>
          </div>

          <button type="submit" className="primary-button">
            Generate Affiliate Campaign
          </button>
        </form>
      </section>

      <section className="glass-panel">
        <SectionHeading
          eyebrow="AI Blueprint"
          title="Your short-form conversion system"
          description="Copy, paste, record, and ship. Every piece is optimised for high-retention vertical video."
        />

        <div className="blueprint-grid">
          <article className="blueprint-card">
            <header>
              <h3>Hook &amp; Pattern Interrupt</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "Hook",
                    `${blueprint.hook}\nPattern interrupt: ${blueprint.patternInterrupter}`,
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "Hook" ? "Copied!" : "Copy"}
              </button>
            </header>
            <p className="hook-text">{blueprint.hook}</p>
            <p className="pattern-text">{blueprint.patternInterrupter}</p>
          </article>

          <article className="blueprint-card blueprint-card--wide">
            <header>
              <h3>30-Second Script Beats</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "Script",
                    blueprint.scriptSegments
                      .map(
                        (segment) =>
                          `${segment.label} (${segment.duration})\n${segment.beat}\n- ${segment.prompts.join(
                            "\n- ",
                          )}`,
                      )
                      .join("\n\n"),
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "Script" ? "Copied!" : "Copy"}
              </button>
            </header>
            <div className="script-grid">
              {blueprint.scriptSegments.map((segment) => (
                <div key={segment.label} className="script-item">
                  <span>{segment.duration}</span>
                  <h4>{segment.label}</h4>
                  <p>{segment.beat}</p>
                  <ul>
                    {segment.prompts.map((prompt, index) => (
                      <li key={index}>{prompt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>Instagram Caption Stack</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "IG Caption",
                    `${blueprint.reelsCaption}\n\nHashtags: ${blueprint.reelsHashtags.join(
                      " ",
                    )}`,
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "IG Caption" ? "Copied!" : "Copy"}
              </button>
            </header>
            <pre>{blueprint.reelsCaption}</pre>
            <div className="hashtags">
              {blueprint.reelsHashtags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>YouTube Shorts Description</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "YT Description",
                    `${blueprint.youtubeShortDescription}\n\nTags: ${blueprint.youtubeTags.join(
                      ", ",
                    )}`,
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "YT Description" ? "Copied!" : "Copy"}
              </button>
            </header>
            <pre>{blueprint.youtubeShortDescription}</pre>
            <p className="tags">
              {blueprint.youtubeTags.map((tag) => `#${tag}`).join(" ")}
            </p>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>CTA Stack &amp; Bonuses</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "CTA Stack",
                    `CTAs:\n${blueprint.callToActionStack.join(
                      "\n",
                    )}\n\nBonuses:\n${blueprint.bonusIdeas.join("\n")}`,
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "CTA Stack" ? "Copied!" : "Copy"}
              </button>
            </header>
            <div className="list-block">
              <strong>Call to action stack</strong>
              <ul>
                {blueprint.callToActionStack.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="list-block">
              <strong>Bonus ideas</strong>
              <ul>
                {blueprint.bonusIdeas.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>Content Bank</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "Content Bank",
                    blueprint.contentIdeas.join("\n"),
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "Content Bank" ? "Copied!" : "Copy"}
              </button>
            </header>
            <ul className="content-ideas">
              {blueprint.contentIdeas.map((idea, index) => (
                <li key={index}>{idea}</li>
              ))}
            </ul>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>Weekly Rhythm</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "Schedule",
                    blueprint.postingSchedule.join("\n"),
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "Schedule" ? "Copied!" : "Copy"}
              </button>
            </header>
            <ol className="schedule-list">
              {blueprint.postingSchedule.map((item, index) => (
                <li key={index}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </article>

          <article className="blueprint-card">
            <header>
              <h3>Production Notes</h3>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    "Production Notes",
                    blueprint.productionNotes.join("\n"),
                    setCopiedLabel,
                  )
                }
              >
                {copiedLabel === "Production Notes" ? "Copied!" : "Copy"}
              </button>
            </header>
            <ul className="production-notes">
              {blueprint.productionNotes.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="glass-panel">
        <SectionHeading
          eyebrow="Traffic Flywheel"
          title="Promote across Instagram &amp; YouTube effortlessly"
          description="The system keeps working after you hit publish — reuse scripts, automate DMs, and track performance inside your dashboard of choice."
        />

        <div className="flywheel">
          <div>
            <h3>1. Record &amp; Repurpose</h3>
            <p>
              Batch scripts, shoot vertical clips, and repurpose to Shorts,
              Reels, and TikTok with subtitled templates.
            </p>
          </div>
          <div>
            <h3>2. Automate Links</h3>
            <p>
              Use Manychat, Make, or HighLevel to send your affiliate link via
              keywords like “LINK” in your comments or DMs.
            </p>
          </div>
          <div>
            <h3>3. Optimise &amp; Scale</h3>
            <p>
              Double down on the best hooks, rotate bonuses weekly, and track
              conversions with UTMs inside your reporting stack.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
