import { siGithub, siTelegram } from "simple-icons";

export function Mark() {
  return (
    <svg width="36" height="32" viewBox="0 0 27 24" aria-hidden="true" fill="currentColor">
      <path d="M3 0h6.8l-3 24H0zm15.6 0H27L15 12l9.5 12h-8.2L7.8 12.2z" />
    </svg>
  );
}

export function SocialIcon({ name, size = 20 }: {name: "github" | "telegram"; size?: number}) {
  const icon = name === "github" ? siGithub : siTelegram;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
