import { Button } from "@/components/ui/button";

const MailPage = () => {
  const mailUrl = "https://mail.hostinger.com/v2";

  return (
    <section className="min-h-screen bg-muted/20 py-24">
      <div className="container max-w-4xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm uppercase tracking-wide text-primary">Internal</p>
          <h1 className="text-3xl font-semibold">6soft Mail Portal</h1>
          <p className="text-muted-foreground">
            Hostinger’s security headers block their webmail from being embedded inside other
            sites, so launch it in a separate tab via the button below.
          </p>
        </header>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
          <h2 className="text-xl font-semibold">Need help?</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• Use your 6soft inbox credentials on the Hostinger screen.</li>
            <li>• Bookmark the tab for quicker access next time.</li>
            <li>
              • If the page fails to load, clear cookies for <code>mail.hostinger.com</code> and try
              again.
            </li>
          </ul>

          <Button asChild size="lg" className="mt-6 rounded-full">
            <a href={mailUrl} target="_blank" rel="noreferrer">
              Open Hostinger Webmail
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MailPage;
