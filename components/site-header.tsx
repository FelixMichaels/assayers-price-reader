import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="column header-inner">
        <Link className="wordmark" href="/">
          The Assayer&apos;s Price
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
