export const SITE_NAME = "Sports Hub";
export const SUPPORTED_SPORTS = ["football", "cricket", "basketball"] as const;
export type SupportedSport = (typeof SUPPORTED_SPORTS)[number];
