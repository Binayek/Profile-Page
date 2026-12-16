import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-12rem)] items-center justify-center overflow-hidden px-4 py-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
      />
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border bg-card shadow-2xl shadow-primary/5 md:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#3A2618] via-[#3A2618] to-[#A9744F] p-10 text-white dark:from-[#0B0F14] dark:via-[#0B0F14] dark:to-[#4361EE] md:flex lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-80 rounded-full bg-[#A9744F]/20 blur-3xl dark:bg-[#C0FF3E]/15"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-20 size-72 rounded-full bg-[#FBF6EF]/10 blur-3xl dark:bg-[#4361EE]/20"
          />
          <div className="relative">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to portfolio
            </Link>
          </div>
          <div className="relative my-12">
            <span className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <Sparkles aria-hidden="true" className="size-5 text-[#FBF6EF] dark:text-[#C0FF3E]" />
            </span>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#FBF6EF]/80 dark:text-[#C0FF3E]/80">
              Admin workspace
            </p>
            <h1 className="max-w-md text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
              Good to have you back.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-white/65">
              Sign in to shape what comes next: new projects, fresh writing, and
              everything in between.
            </p>
          </div>
          <p className="relative text-sm text-white/45">
            A little space to keep your portfolio up to date.
          </p>
        </section>

        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="mx-auto w-full max-w-sm">
            <Link
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:hidden"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to portfolio
            </Link>
            <div className="mb-8">
              <p className="mb-3 text-sm font-medium text-primary">Welcome back</p>
              <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Use your admin account to continue to the dashboard.
              </p>
            </div>
            <LoginForm />
            <p className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>Private area</span>
              <span aria-hidden="true">·</span>
              <span>For the site administrator</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
