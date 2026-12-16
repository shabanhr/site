import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-full flex-1 flex-col justify-center gap-16">
      <div className="cpx">
        <h1 className="font-heading font-medium tracking-wider">404</h1>
        <p className="text-muted-foreground">
          This page doesn’t exist, or it has moved. Head back{" "}
          <Link className="link-underline" href="/">
            home
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
