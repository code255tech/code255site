import type { ReactNode } from "react";

export const Arrow = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M1 9L9 1M9 1C7.22222 1.33333 3.33333 2 1 1M9 1C8.66667 2.66667 8 6.33333 9 9"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export function PrimaryBtn({
  href,
  children = "Start The Journey",
  variant = "",
}: {
  href: string;
  children?: ReactNode;
  variant?: string;
}) {
  return (
    <a href={href} className={`primary-btn3 ${variant} btn-hover`}>
      {children}
      <Arrow />
      <span></span>
    </a>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  variant = "three",
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  variant?: string;
}) {
  return (
    <div className={`section-title ${variant}`}>
      {eyebrow ? <span>{eyebrow}</span> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
