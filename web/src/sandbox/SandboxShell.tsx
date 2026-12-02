import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CardEditor } from '../board/CardEditor.tsx';
import { fetchSandbox } from '../chat/api.ts';
import { Booking, type BookingStep } from '../booking/Booking.tsx';
import { Reviews } from '../shop/Reviews.tsx';
import { Split } from '../shop/Split.tsx';
import { HttpError } from '../http.ts';
import { Link } from '../router.tsx';
import { PAGES } from './pages.ts';
import { ROUTES } from './routes.tsx';
import { SandboxNav } from './SandboxNav.tsx';
import { NewsStory } from '../newsroom/Newsroom.tsx';
import { Members } from '../members/Members.tsx';

const nameKey = (sandbox: string) => `name:${sandbox}`;

export function SandboxShell({ sandbox, page }: { sandbox: string; page: string }) {
  const [name, setName] = useState(() => sessionStorage.getItem(nameKey(sandbox)));
  const info = useQuery({ queryKey: ['sandbox', sandbox], queryFn: () => fetchSandbox(sandbox), staleTime: Infinity });

  if (info.error instanceof HttpError && info.error.status === 404) {
    return (
      <section>
        <h1>Sandbox not found</h1>
        <p>
          It may have expired. <a href="/">Start a new sandbox</a>.
        </p>
      </section>
    );
  }

  if (!name) {
    return (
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
      <SandboxNav sandbox={sandbox} page={page} name={name} />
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
