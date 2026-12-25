import Link from "next/link";
import Logo from "@/components/ui/Logo";

export const metadata = {
  title: "Privacy",
  description: "What Hishab saves about you, where it is kept and how to delete it.",
};

// TODO: put your real email address here before going live
const CONTACT_EMAIL = "ahmadzaid20187@gmail.com";

// Keep this page true: update it, and the date, when the app saves something
// new or starts using another service
const UPDATED = "25 December 2026";

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function List({ children }) {
  return <ul className="flex list-disc flex-col gap-2 pl-5">{children}</ul>;
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
      <Link href="/" className="inline-block rounded-lg py-1.5 text-xl font-semibold tracking-tight">
        <Logo />
      </Link>

      <h1 className="mt-10 text-3xl font-semibold tracking-tight">Privacy</h1>
      <p className="mt-2 text-muted">Last updated {UPDATED}</p>

      <div className="mt-8 flex flex-col gap-8 leading-relaxed">
        <p>
          Hishab saves what it needs to run your account and show you your money. It has no ads and
          no visitor tracking, and it doesn&apos;t sell your data.
        </p>

        <Section title="What is saved">
          <List>
            <li>
              <strong className="font-medium">Your account:</strong> your name, your email address and
              your password, if you have one. The password is saved scrambled (hashed), so nobody can
              read it, not even us.
            </li>
            <li>
              <strong className="font-medium">From Google:</strong> if you continue with Google or
              connect it, Google shares your name, email address, the address of your profile picture
              and the ID of your Google account. Hishab saves these with the login tokens that Google
              gives. It can&apos;t see your Google password, your emails or your contacts.
            </li>
            <li>
              <strong className="font-medium">Password links:</strong> when you ask for a link to set a
              password, the link and its end time. It works once, for 1 hour.
            </li>
            <li>
              <strong className="font-medium">What you add:</strong> your transactions (type, amount,
              category, date and note), your categories and your monthly budgets.
            </li>
            <li>
              <strong className="font-medium">Your logins:</strong> for each login, the time, your IP
              address and the type of browser and device.
            </li>
            <li>
              <strong className="font-medium">Demo visits:</strong> opening the demo is saved as a login
              to the shared demo account, with your IP address and type of browser. Other demo visitors
              can&apos;t see it.
            </li>
            <li>
              <strong className="font-medium">Tries:</strong> a short count of requests from an IP
              address, for example when logging in. It stops people from guessing passwords.
            </li>
          </List>
          <p>
            Hishab doesn&apos;t connect to your bank or ask for card numbers. Please don&apos;t write
            card numbers or passwords in your notes.
          </p>
        </Section>

        <Section title="In your browser">
          <p>
            Hishab uses one cookie, which keeps you logged in. While you log in with Google, a second
            one protects that login. It ends after a few minutes. You are logged out if you don&apos;t
            use Hishab for about 7 days. When you log in or out, a small entry in your browser&apos;s
            storage tells your other open Hishab tabs. It holds no name, email or money details.
          </p>
        </Section>

        <Section title="Services Hishab uses">
          <List>
            <li>
              <strong className="font-medium">MongoDB Atlas</strong> is the database. Everything listed
              under &quot;What is saved&quot; is kept there.
            </li>
            <li>
              <strong className="font-medium">Vercel</strong> hosts the website. Every visit goes
              through it, so it handles your IP address and the data you send.
            </li>
            <li>
              <strong className="font-medium">Google</strong> is used only if you choose to log in with
              it. It then knows that you use Hishab.
            </li>
            <li>
              <strong className="font-medium">Gmail</strong>, also from Google, sends the emails with a
              link to set a password. It handles your email address and the email, and a copy stays in
              the Gmail account of the person who runs Hishab.
            </li>
          </List>
          <p>Your data is not sent to any other company.</p>
        </Section>

        <Section title="Who can see your data">
          <p>
            Other users can&apos;t see your data. The person who runs Hishab can open the database, and
            could see your name, email, transactions, categories, budgets and logins there.
          </p>
        </Section>

        <Section title="Changing and deleting your data">
          <p>
            You can change or delete transactions, categories and budgets at any time, and change your
            name and password in Settings.
          </p>
          <p>
            To delete everything, open Settings and choose Delete account. This removes your account,
            transactions, categories, budgets and login records from the database right away. It
            can&apos;t be undone. If you used Google, you can also remove Hishab in the settings of your
            Google account.
          </p>
          <p>
            Until you delete your account, your data is kept, including records of old logins that ended
            without logging out.
          </p>
        </Section>

        <Section title="Questions">
          <p>
            Write to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium wrap-anywhere underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </Section>
      </div>
    </main>
  );
}
