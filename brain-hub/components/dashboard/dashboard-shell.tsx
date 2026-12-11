import { BackButton } from "@/components/dashboard/back-button";
import { LogoutButton } from "@/components/dashboard/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";

type Props = {
  children: React.ReactNode;
  title?: string;
};

export function DashboardShell({ children, title = "Жеке кабинет" }: Props) {
  return (
    <div className="min-h-full bg-[var(--muted)] text-[var(--foreground)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href="/dashboard"
              className="font-display text-lg font-bold tracking-tight text-[var(--foreground)] sm:text-xl"
            >
              Brain <span className="bh-accent-text">Hub</span>
            </a>
            <nav className="hidden items-center gap-5 text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-[var(--foreground-soft)] sm:flex">
              <a href="/dashboard" className="hover:text-[var(--primary)]">
                Басты бет
              </a>
              <a
                href="/dashboard/ielts"
                className="hover:text-[var(--primary)]"
              >
                VIP IELTS
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden text-sm text-[var(--muted-foreground)] md:inline">
              {title}
            </span>
            <ThemeToggle />
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6">
          <BackButton />
        </div>
        {children}
      </main>
    </div>
  );
}
