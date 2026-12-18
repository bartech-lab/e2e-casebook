import { useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CardEditor } from '../board/CardEditor.tsx';
import { Booking, type BookingStep } from '../booking/Booking.tsx';
import { Reviews } from '../shop/Reviews.tsx';
import { Split } from '../shop/Split.tsx';
import { HttpError } from '../http.ts';
import { Link } from '../router.tsx';
import { fetchSandbox } from './api.ts';
import { PAGES } from './pages.ts';
import { ROUTES } from './routes.tsx';
import { SandboxNav } from './SandboxNav.tsx';
import { NewsStory } from '../newsroom/Newsroom.tsx';
import { Members } from '../members/Members.tsx';

const nameKey = (sandbox: string) => `name:${sandbox}`;

export function SandboxShell({ sandbox, page }: { sandbox: string; page: string }) {
  const [name, setName] = useState(() => sessionStorage.getItem(nameKey(sandbox)));
  const main = useRef<HTMLElement>(null);
  const info = useQuery({ queryKey: ['sandbox', sandbox], queryFn: () => fetchSandbox(sandbox), staleTime: Infinity });

  if (info.error instanceof HttpError && info.error.status === 404) {
    return (
      <main>
        <section>
          <h1>Sandbox not found</h1>
          <p>
            It may have expired. <a href="/">Start a new sandbox</a>.
          </p>
        </section>
      </main>
    );
  }

  if (!name) {
    return (
      <main>
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const value = new FormData(e.currentTarget).get('name');
            if (typeof value !== 'string' || !value.trim()) return;
            sessionStorage.setItem(nameKey(sandbox), value.trim());
            setName(value.trim());
          }}
        >
          <h1>Join the sandbox</h1>
          <label>
            Your name <input name="name" maxLength={40} required autoComplete="off" />
          </label>
          <button type="submit">Join</button>
        </form>
      </main>
    );
  }

  const base = `/s/${sandbox}`;
  const route = Object.hasOwn(ROUTES, page) ? ROUTES[page as keyof typeof ROUTES] : undefined;
  const card = /^cards\/(\d+)$/.exec(page);
  const product = /^shop\/([a-z]+)$/.exec(page);
  const split = /^shop\/orders\/(\d+)\/split$/.exec(page);
  const booking = /^booking\/(dates|guests|review|done)$/.exec(page);
  const newsStory = /^newsroom\/(\d+)$/.exec(page);
  const membersPage = /^members(?:\/(sign-in|minutes|accounts))?$/.exec(page);
  return (
    <>
      {/* Moves focus without touching the URL: history and the hash are part of several cases.
          main is focusable only from here to its blur, so a click on empty space does not focus it. */}
      <a
        href="#page-content"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          main.current?.setAttribute('tabindex', '-1');
          main.current?.focus();
        }}
      >
        Skip to the page
      </a>
      <SandboxNav sandbox={sandbox} page={page} name={name} />
      <main
        id="page-content"
        ref={main}
        onBlur={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.removeAttribute('tabindex');
        }}
      >
        {route ? (
          route({ sandbox, name })
        ) : card ? (
          <CardEditor key={card[1]} sandbox={sandbox} id={Number(card[1])} name={name} />
        ) : membersPage ? (
          <Members sandbox={sandbox} sub={membersPage[1] ?? ''} />
        ) : newsStory ? (
          <NewsStory sandbox={sandbox} id={Number(newsStory[1])} />
        ) : booking ? (
          <Booking sandbox={sandbox} step={booking[1] as BookingStep} />
        ) : split ? (
          <Split key={split[1]} sandbox={sandbox} order={Number(split[1])} />
        ) : product ? (
          <Reviews key={product[1]} sandbox={sandbox} sku={product[1]!} name={name} />
        ) : (
          <SandboxHome base={base} />
        )}
      </main>
    </>
  );
}

function SandboxHome({ base }: { base: string }) {
  return (
    <section>
      <h1>Sandbox</h1>
      <p>Open this page in a second window or browser to be a second user.</p>
      <ul>
        {PAGES.filter((p) => p.blurb).map((p) => (
          <li key={p.path}>
            <Link href={`${base}/${p.path}`}>{p.label}</Link>
            {p.path === 'account' && (
              <>
                {' and '}
                <Link href={`${base}/mail`}>Mail</Link>
              </>
            )}
            : {p.blurb}
          </li>
        ))}
      </ul>
    </section>
  );
}
