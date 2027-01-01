/* From Uiverse.io by satyamchaudharydev - https://uiverse.io/satyamchaudharydev/afraid-yak-30
MIT License, Copyright (c) satyamchaudharydev (satyam) */

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import styles from "./ProductActionButton.module.css";

type ProductActionButtonProps = {
  label: string;
  className: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
};

export function ProductActionButton({ label, className, href, onClick, disabled = false }: ProductActionButtonProps) {
  const content = (
    <span className={styles.wrapper}>
      <span className={styles.text} aria-hidden="true">{label}</span>
      <span className={styles.icon} aria-hidden="true"><ShoppingCart /></span>
    </span>
  );
  const buttonClassName = `${styles.button} ${className}`;

  if (href) {
    return <Link href={href} aria-label={label} data-tooltip={label} className={buttonClassName}>{content}</Link>;
  }

  return <button type="button" aria-label={label} data-tooltip={label} onClick={onClick} disabled={disabled} className={buttonClassName}>{content}</button>;
}
