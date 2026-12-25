import { Suspense } from "react";
import Link from "next/link";
import { Skeleton } from "@heroui/react";
import { ArrowUpDown, ChartPie, Gauge } from "lucide-react";
import TryDemo from "@/components/demo/TryDemo";
import DashboardPreview from "@/components/landing/DashboardPreview";
import Logo from "@/components/ui/Logo";
import { getDemoLogin, isDemoUser } from "@/lib/demo";
import { getSession } from "@/lib/session";

const FEATURES = [
  {
    icon: ArrowUpDown,
    title: "Income and expenses",
    text: "Save each one with a category, date and note, then search and filter them later.",
  },
  {
    icon: Gauge,
    title: "Monthly budgets",
    text: "Set a limit for a category and see when you are close to it or over it.",
  },
  {
    icon: ChartPie,
    title: "A clear overview",
    text: "See your balance, savings rate and top spending categories, month by month.",
  },
];

const GITHUB_URL = "https://github.com/AhmadZaid20187/hishab";

// Demo visitors still get the Sign up button
async function isLoggedIn() {
  const session = await getSession();
  return Boolean(session) && !isDemoUser(session.user);
}

async function HeaderLinks() {
  if (await isLoggedIn()) {
    return (
      <Link href="/dashboard" className="button button--primary">
        Go to dashboard
      </Link>
    );
  }
  return (
    <>
      <Link href="/login" className="button button--ghost">
        Log in
      </Link>
      <Link href="/register" className="button button--primary">
        Sign up
      </Link>
    </>
  );
}

// Checking the session takes a moment, so the rest of the page doesn't wait for it
async function HeroLinks() {
  if (await isLoggedIn()) {
    return (
      <Link href="/dashboard" className="button button--primary button--lg">
        Go to dashboard
      </Link>
    );
  }
  return (
    <>
      <Link href="/register" className="button button--primary button--lg">
        Sign up
      </Link>
      <Link href="/login" className="button button--tertiary button--lg">
        Log in
      </Link>
      {getDemoLogin() && <TryDemo size="lg" />}
    </>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8 lg:px-8">
      <header className="flex min-h-10 items-center justify-between gap-3">
        <p className="text-xl font-semibold tracking-tight">
          <Logo />
        </p>
        <nav aria-label="Account" className="flex gap-1 sm:gap-2">
          <Suspense fallback={<Skeleton className="h-10 w-36 rounded-3xl" />}>
            <HeaderLinks />
          </Suspense>
        </nav>
      </header>

      <section className="py-14 text-center sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Know where your money goes
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-muted">
          Hishab keeps your income, expenses and budgets in one place, in taka.
        </p>
        <div className="mt-8 flex min-h-11 flex-wrap justify-center gap-3">
          <Suspense
            fallback={
              <div role="status">
                <span className="sr-only">Loading</span>
                <Skeleton className="h-11 w-48 rounded-3xl" />
              </div>
            }
          >
            <HeroLinks />
          </Suspense>
        </div>
      </section>

      <DashboardPreview />

      <section aria-labelledby="features" className="py-14 sm:py-20">
        <h2 id="features" className="text-center text-2xl font-semibold tracking-tight">
          What you can do
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-surface p-5">
              <Icon aria-hidden="true" className="size-6 text-accent" />
              <h3 className="mt-3 font-medium">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex justify-center gap-6 border-t py-4 text-sm">
        <Link
          href="/privacy"
          className="inline-block py-2.5 text-muted underline underline-offset-4 hover:text-foreground"
        >
          Privacy
        </Link>
        <a
          href={GITHUB_URL}
          className="inline-block py-2.5 text-muted underline underline-offset-4 hover:text-foreground"
        >
          GitHub
        </a>
      </footer>
    </main>
  );
}
