export interface FooterLink {
  label: string;
  href: string | null;
}

export const customerCareLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/#privacy" },
  { label: "Terms & Conditions", href: "/terms-conditions/" },
  { label: "Return & Refund Policy", href: "/return-refund-policy/" },
];

// Add a verified URL when the brand's social destinations are supplied.
export const socialLinks: FooterLink[] = [
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
  { label: "LinkedIn", href: null },
  { label: "Pinterest", href: null },
  { label: "YouTube", href: null },
];
