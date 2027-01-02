import Link from 'next/link';
import { site } from '@/lib/site';

const { author } = site;
const heading = 'text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]';
const icons = {
  mail: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
  mic: <><rect x="9" y="2" width="6" height="13" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6" /></>,
  web: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  medium: <g fill="currentColor" stroke="none"><circle cx="7" cy="12" r="6" /><ellipse cx="17" cy="12" rx="2.7" ry="6" /><ellipse cx="22" cy="12" rx="1" ry="5" /></g>,
  quora: <path strokeWidth="2.6" d="M19 11a7 8 0 1 1-14 0 7 8 0 1 1 14 0ZM10 15c5-4 5 10 11 5" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.5" cy="6.5" r=".6" /></>,
  unsplash: <path fill="currentColor" stroke="none" d="M9 3h6v5H9zM2 10h6v6h8v-6h6v11H2z" />,
  pexels: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 17V7h4a3 3 0 0 1 0 6h-1v4z" /></>,
};

type Entry = [keyof typeof icons, string, string, string?];

function LinkGroup({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul className="mt-3 space-y-1">
        {entries.map(([icon, href, label, detail]) => {
          const external = href.startsWith('https://');
          return (
            <li key={icon}>
              <a href={href} target={external ? '_blank' : undefined} rel={external ? 'me noopener' : undefined}
                className="group flex min-h-11 items-center gap-3 py-1.5 text-sm hover:text-[color:var(--accent)]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--line)] text-[color:var(--accent)] transition-colors group-hover:bg-[var(--fg)] group-hover:text-[color:var(--bg)]">
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="font-medium">{label}</span>
                  {external && <span aria-hidden="true" className="ml-1.5 text-xs text-[color:var(--muted)]">↗</span>}
                  {detail && <span className="block text-xs text-[color:var(--muted)] mt-0.5">{detail}</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 grid gap-y-9 gap-x-6 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_0.75fr]">
        <div>
          <p className="font-display text-xl">
            anxious<span className="text-[color:var(--accent)]">diver</span>
          </p>
          <p className="mt-3 mb-7 text-sm text-[color:var(--muted)] max-w-xs">
            Field notes on fear, calm, and going deeper — by {author.name}, technical diver.
          </p>
          <LinkGroup title="Get in touch" entries={[
            ['mail', `mailto:${author.email}`, author.email],
            ['mic', '/about/#interview', 'Request an interview'],
          ]} />
        </div>

        <LinkGroup title="Writing & web" entries={[
          ['web', author.website, 'Personal site', 'iangabaraev.com'],
          ['code', author.devBlog, 'Dev blog', 'iangabaraev.dev'],
          ['medium', author.medium, 'Medium', '@iangabaraev'],
          ['quora', author.quora, 'Quora', 'Ian Gabaraev'],
        ]} />

        <LinkGroup title="Photography" entries={[
          ['instagram', author.instagram, 'Instagram', '@iangabaraev'],
          ['unsplash', author.unsplash, 'Unsplash', '@iangabaraev'],
          ['pexels', author.pexels, 'Pexels', 'Ian Gabaraev'],
        ]} />

        <div>
          <h2 className={heading}>Read</h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-3 text-sm sm:grid-cols-1">
            <li><Link href="/posts/" className="ink-link">All writing</Link></li>
            <li><Link href="/upcoming/" className="ink-link">Upcoming</Link></li>
            <li><Link href="/topics/anxiety/" className="ink-link">Anxiety</Link></li>
            <li><Link href="/topics/medicine/" className="ink-link">Diving Medicine</Link></li>
            <li><Link href="/topics/tech/" className="ink-link">Tech diving</Link></li>
            <li><Link href="/topics/gear/" className="ink-link">Gear</Link></li>
            <li><Link href="/topics/stories/" className="ink-link">Stories</Link></li>
            <li><a href="/rss.xml" className="ink-link">RSS</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[color:var(--muted)]">
          <p>© {new Date().getFullYear()} {site.author.name}. All writing is mine; the ocean is no one's.</p>
          <p>Built quietly. Hosted on Cloudflare.</p>
        </div>
      </div>
    </footer>
  );
}

