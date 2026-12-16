import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { cn } from "cn";
import { SiteFooter } from "@/components/footer";
import { SiteHeader } from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { fontHeading, fontMono, fontSans } from "@/lib/fonts";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  url: "/",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html data-scroll-behavior="smooth" lang="en" suppressHydrationWarning>
      <body
        className={cn(
          fontSans.variable,
          fontHeading.variable,
          fontMono.variable,
          "bg-background text-foreground overscroll-none font-sans antialiased"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange={true}
        >
          <div className="relative flex w-full flex-col justify-between overflow-hidden">
            <div className="pointer-events-none absolute inset-0 flex justify-center max-md:hidden">
              <div className="border-border/75 absolute inset-y-0 h-full w-3xl border-x" />
              <div className="border-border/60 absolute inset-y-0 h-full w-4xl border-x" />
              <div className="border-border/45 absolute inset-y-0 h-full w-6xl border-x" />
              <div className="border-border/30 absolute inset-y-0 h-full w-7xl border-x" />
            </div>

            <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-between md:border-x">
              <SiteHeader />
              <main className="flex flex-1 flex-col">{children}</main>
              <SiteFooter />
            </div>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
