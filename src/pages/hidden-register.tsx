import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import {
  listCredentials,
  registerCredential,
  removeCredential,
  type StoredCredential,
} from "@/lib/credential-store";

const registrationCode = import.meta.env.VITE_REGISTRATION_CODE?.trim();

const HiddenRegister = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [existing, setExisting] = useState<StoredCredential[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setExisting(listCredentials());
    }
  }, []);

  const refreshCredentials = () => {
    setExisting(listCredentials());
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (registrationCode && accessCode.trim() !== registrationCode) {
      toast({
        title: "Invalid access code",
        description: "Use the private code shared with the leadership team.",
        variant: "destructive",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast({
        title: "Passwords do not match",
        description: "Double‑check the values and try again.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await registerCredential(identifier, password);
      toast({
        title: "Credential saved",
        description: `${identifier} can now access the portal.`,
      });

      setIdentifier("");
      setPassword("");
      setConfirmPassword("");
      if (registrationCode) {
        setAccessCode("");
      }
      refreshCredentials();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save credential.";
      toast({
        title: "Registration failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemove = (id: string) => {
    removeCredential(id);
    refreshCredentials();
  };

  return (
    <section className="min-h-screen bg-background py-16">
      <div className="container max-w-2xl space-y-8">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Private</p>
          <h1 className="text-3xl font-semibold">Hidden Registration</h1>
          <p className="text-muted-foreground">
            Create or revoke predefined usernames that unlock the internal experience. Keep this
            link secret—only trusted admins should be here.
          </p>
          <Link to="/login" className="text-primary underline-offset-2 hover:underline">
            Return to login
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-lg"
        >
          {registrationCode ? (
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="accessCode">
                Access code
              </label>
              <Input
                id="accessCode"
                value={accessCode}
                onChange={(event) => setAccessCode(event.target.value)}
                placeholder="Enter the private code"
                required
                autoComplete="off"
              />
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              Tip: Set <code className="text-primary">VITE_REGISTRATION_CODE</code> to require an
              access code for this page.
            </p>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="identifier">
              Username / Email
            </label>
            <Input
              id="identifier"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="e.g. growth.team or team@6soft.com"
              autoComplete="off"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a strong password"
              autoComplete="new-password"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="confirmPassword">
              Confirm password
            </label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat the password"
              autoComplete="new-password"
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Register credential"}
          </Button>
        </form>

        {existing.length ? (
          <div className="space-y-4 rounded-2xl border border-border bg-card/60 p-6">
            <h2 className="text-lg font-semibold">Existing credentials</h2>
            <ul className="space-y-3">
              {existing.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between rounded-xl border border-border/80 bg-background px-4 py-3"
                >
                  <div>
                    <p className="font-medium">{entry.identifier}</p>
                    <p className="text-xs text-muted-foreground">
                      Added {new Date(entry.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(entry.id)}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No custom credentials yet. Create one above to get started.
          </p>
        )}
      </div>
    </section>
  );
};

export default HiddenRegister;
