/**
 * EnterMyUniverse — single content source.
 *
 * Rules enforced by main.js:
 * - Social rows render only when `url` is set
 * - Audience counts render only when `followers` is a positive number
 * - Total audience is calculated from linked social profiles
 * - Monthly views line renders when `monthlyPostViews` or `monthlyPostViewsLabel` is set
 * - Featured videos render only when both `cover` and `url` are set
 * - Booking CTAs render only for items with a non-empty `url`
 * - Brand email renders when set
 *
 * Never put a personal Gmail address in this file.
 */

export const content = {
  name: "Adams Braimah",
  tagline: "",
  siteUrl: "https://entermyuniverse.com",
  metaTitle: "Adams Braimah",
  metaDescription:
    "Creator portfolio and links for Adams Braimah. Find Instagram, TikTok, YouTube, Facebook, and Snapchat in one place.",

  portrait: "/portrait.webp",

  /** Approved cross-platform post views (last 30 days) — manual; not live API */
  monthlyPostViews: 200_000_000,
  monthlyPostViewsLabel: "200M+",
  monthlyPostViewsText: "post views in the last 30 days",

  socials: [
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/braimahadams",
      followers: 80_000,
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@braimahadams",
      followers: 295_000,
      audienceLabel: "295K+ followers",
    },
    {
      id: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@braimahadams.",
      followers: 24_000,
      audienceLabel: "24K+ subscribers",
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/braimahadams001",
      followers: 170_000,
      audienceLabel: "170K+ followers",
    },
    {
      id: "snapchat",
      label: "Snapchat",
      url: "https://www.snapchat.com/t/RvRPW9dq",
      followers: 10_000,
      audienceLabel: "10K+ followers",
    },
  ],

  featuredVideos: [],

  /**
   * Paid Cal.com consultation calls (Stripe on Cal.com).
   * Leave `booking` empty to hide the section on the homepage.
   */
  bookingTitle: "Consultation",
  bookingBlurb: "",
  booking: [
    {
      label: "15 min",
      priceLabel: "$9.99",
      url: "https://cal.com/braimahadams/15min",
      primary: true,
    },
    {
      label: "30 min",
      priceLabel: "$17.99",
      url: "https://cal.com/braimahadams/30min",
      primary: false,
    },
  ],

  brandEmail: "adams@entermyuniverse.com",
  brandEmailLabel: "Brand inquiries",
};
