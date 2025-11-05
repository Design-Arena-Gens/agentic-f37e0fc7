export type AffiliateOffer = {
  id: string;
  niche: string;
  brand: string;
  product: string;
  description: string;
  commission: string;
  hookAngles: string[];
  cta: string[];
  landingUrl: string;
};

export const affiliateOffers: AffiliateOffer[] = [
  {
    id: "fitfuel-lean",
    niche: "Fitness",
    brand: "FitFuel Labs",
    product: "Lean Metabolic Greens",
    description:
      "Clean daily greens powder crafted for busy professionals who want sustainable weight management.",
    commission: "40% per sale + $10 bonus after 10 conversions",
    hookAngles: [
      "The 3PM craving fix nutritionists swear by",
      "Drink this before scrolling and watch your cravings vanish",
      "How I keep my energy high without another espresso shot",
    ],
    cta: [
      "Grab your greens bundle and stack the 40% commission",
      "Use my FitFuel link before midnight for a free shaker bottle",
      "Join the 7-day reset challenge linked in bio",
    ],
    landingUrl: "https://fitfuel.example.com/partners",
  },
  {
    id: "creatorflow-suite",
    niche: "Creator Tools",
    brand: "CreatorFlow",
    product: "CreatorFlow Automation Suite",
    description:
      "All-in-one tool to schedule, repurpose, and monetize short-form content automatically.",
    commission: "30% recurring monthly subscription",
    hookAngles: [
      "I let AI repurpose one video and woke up to 3 new brand deals",
      "Your 9-5 deserves this automation hack",
      "Creators: this workflow schedules 30 days in 30 minutes",
    ],
    cta: [
      "Start your free 14-day automation trial via my dashboard link",
      "Upgrade with code FLOW30 for lifetime 30% off",
      "Access the template stack inside the link hub",
    ],
    landingUrl: "https://creatorflow.example.com/affiliate",
  },
  {
    id: "zenhustle-journal",
    niche: "Self-Improvement",
    brand: "Zen Hustle Co.",
    product: "Zen Hustle Productivity Journal",
    description:
      "Minimalist productivity journal balancing deep work, habit tracking, and mindful breaks.",
    commission: "25% per sale + bundles up to 35%",
    hookAngles: [
      "If you're stuck scrolling, try this 3-minute reset ritual",
      "What my Sunday reset actually looks like (with receipts)",
      "Burnout-proof your grind with this analog system",
    ],
    cta: [
      "Steal my Sunday reset blueprint from the link hub",
      "Bundle up for 35% off with code HUSTLE35",
      "Tap the link to join the 21-day focus sprint",
    ],
    landingUrl: "https://zenhustle.example.com/partners",
  },
  {
    id: "aquamind-omega",
    niche: "Wellness",
    brand: "AquaMind Labs",
    product: "Omega IQ Softgels",
    description:
      "Ultra-pure omega-3 supplement for sharper focus and calmer energy throughout the day.",
    commission: "35% per sale",
    hookAngles: [
      "My focus stack for editing 6 videos in one sitting",
      "Creators: boost your brain without caffeine crashes",
      "From foggy to focused in 21 days—here's what changed",
    ],
    cta: [
      "Claim the focus stack via the link in bio",
      "Use code IQBRAIN for 20% off + free shipping",
      "Download the Brain Boost morning routine inside the link",
    ],
    landingUrl: "https://aquamind.example.com/affiliate",
  },
  {
    id: "streamkit-pro",
    niche: "Tech",
    brand: "StreamKit",
    product: "StreamKit Pro Bundle",
    description:
      "Plug-and-play lighting, mic, and workflow kit for modern creators shooting vertical content.",
    commission: "10% hardware + 25% for digital workflow add-ons",
    hookAngles: [
      "The lighting stack that finally fixed my grainy reels",
      "How to shoot crispy content in a studio apartment",
      "Upgrade your creator desk without the tech overwhelm",
    ],
    cta: [
      "Build your cart using my StreamKit checklist link",
      "Bundle the kit + presets and stack 25% commission",
      "Grab the creator upgrade kit before the price jumps",
    ],
    landingUrl: "https://streamkit.example.com/partners",
  },
];
