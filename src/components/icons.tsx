import { siGithub, siTelegram } from "simple-icons";

export function Mark() {
  return (
    <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
      <path d="M3 19Q2 12 4 4Q5 2 7 3L15 9Q20 8 25 9L33 3Q35 2 36 4Q38 12 37 19C42 32 31 37 20 37S-2 32 3 19Z" fill="#080808" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="13" cy="22" rx="3" ry="5" />
      <ellipse cx="27" cy="22" rx="3" ry="5" />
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
