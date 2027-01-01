export interface FooterLink {
  label: string;
  href: string | null;
}

export const customerCareLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/#privacy" },
  { label: "Terms & Conditions", href: "/privacy-policy/#terms" },
  { label: "Return & Refund Policy", href: "/privacy-policy/#returns" },
];

// Add a verified URL when the brand's social destinations are supplied.
export const socialLinks: FooterLink[] = [
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
  { label: "LinkedIn", href: null },
  { label: "Pinterest", href: null },
  { label: "YouTube", href: null },
];
