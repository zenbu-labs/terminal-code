import Link from "next/link";

import { GithubMark } from "./icons";

const REPO = "zenbu-labs/terminal-code";

async function getStars(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data: { stargazers_count?: number } = await res.json();
    return data.stargazers_count ?? null;
  } catch {
    return null;
  }
}

function formatStars(n: number) {
  if (n < 1000) return String(n);
  return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}

export default async function SiteHeader() {
  const stars = await getStars();

  return (
    <header className="border-b border-border-soft">
      <div className="mx-auto flex h-[52px] max-w-[880px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center text-[14px] tracking-tight text-text"
        >
          terminal-code
        </Link>
        <a
          href={`https://github.com/${REPO}`}
          target="_blank"
          rel="noreferrer"
          aria-label="terminal-code on GitHub"
          title="zenbu-labs/tode"
          className="flex items-center gap-[7px] text-[12px] text-faint transition-colors hover:text-text"
        >
          <GithubMark />
          {stars !== null && (
            <span
              className="tabular-nums"
              title={`${stars.toLocaleString("en-US")} stars`}
            >
              {formatStars(stars)}
            </span>
          )}
        </a>
      </div>
    </header>
  );
}
