import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { cn } from "cn";
import { ThemeProvider } from "@/components/theme-provider";
import { fontHeading, fontMono, fontSans } from "@/lib/fonts";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  canonicalUrl: "/",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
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
          <main className="relative flex w-full flex-col justify-between overflow-hidden">
            <div className="pointer-events-none absolute inset-0 flex justify-center">
              <div className="absolute inset-y-0 h-full w-xl border-x" />
              <div className="border-border/90 absolute inset-y-0 h-full w-3xl border-x" />
              <div className="border-border/80 absolute inset-y-0 h-full w-4xl border-x" />
              <div className="border-border/70 absolute inset-y-0 h-full w-6xl border-x" />
              <div className="border-border/60 absolute inset-y-0 h-full w-7xl border-x" />
            </div>
            <div className="mx-auto flex min-h-screen w-full max-w-128.5 flex-col justify-between border-x">
              {children}
            </div>
          </main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
