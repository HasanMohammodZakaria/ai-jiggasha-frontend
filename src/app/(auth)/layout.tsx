import Link from "next/link";
import type { ReactNode } from "react";

import { JiggashaLogo } from "../../components/brand/jiggasha-logo";
import { ThemeToggle } from "../../components/layout/theme-toggle";
import { PageContainer } from "../../components/shared/page-container";
import { RedirectIfAuthenticated } from "../../features/auth/components/redirect-if-authenticated";
import { GoogleProvider } from "../../providers/google-provider";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <GoogleProvider>
      <RedirectIfAuthenticated>
        <div className="flex min-h-dvh flex-col overflow-x-clip">
          <header className="border-b border-border">
            <PageContainer className="flex h-16 items-center justify-between">
              <Link href="/" aria-label="Jiggasha home" className="rounded-md">
                <JiggashaLogo />
              </Link>
              <ThemeToggle />
            </PageContainer>
          </header>
          <main className="flex flex-1 items-start justify-center px-4 py-8 sm:items-center sm:py-12">
            {children}
          </main>
        </div>
      </RedirectIfAuthenticated>
    </GoogleProvider>
  );
}
