import Link from "next/link";
import { Boxes, Plug } from "lucide-react";

export function ReleaseHighlights({ tag }: { tag?: string }) {
  const version = tag?.replace(/^v/, "");
  const restartPatch = version === "0.1.24";
  return (
    <section aria-labelledby="release-highlights" className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
      <p className="eyebrow">{restartPatch ? "New in v0.1.24" : "Developer tools"}</p>
      {restartPatch && <p className="mt-3 leading-7">Windows setup now waits until installation finishes to reopen DevStackBox. Updates preserve your local HTTPS preference. <Link className="link-primary" href="/download#update-restart">Read the update instructions →</Link></p>}
      <h2 id="release-highlights" className="text-section mt-3">Composer and Local MCP</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-border bg-card p-7">
          <Boxes aria-hidden className="size-6 text-primary" />
          <h3 className="mt-4 text-xl font-semibold">Run Composer with your project’s PHP</h3>
          <p className="mt-3 leading-7 text-muted-foreground">
            Open a project and scroll to PHP &amp; tools. Check the working folder and PHP version,
            validate composer.json, check platform requirements, audit packages or install dependencies.
            A project terminal uses the same PHP selection.
          </p>
          <Link className="link-primary mt-5 inline-flex" href="/docs/user-guide/php#composer">Use Composer 2.11.4 →</Link>
        </article>
        <article className="rounded-2xl border border-border bg-card p-7">
          <Plug aria-hidden className="size-6 text-primary" />
          <h3 className="mt-4 text-xl font-semibold">Choose what your AI assistant can access</h3>
          <p className="mt-3 leading-7 text-muted-foreground">
            Open Settings → Local MCP to pair a trusted client. Share selected projects or service
            status, review individual requests and disconnect at any time. Access starts off.
          </p>
          <Link className="link-primary mt-5 inline-flex" href="/docs/user-guide/settings#local-mcp">Set up Local MCP →</Link>
        </article>
      </div>
      <p className="mt-6 text-sm leading-6 text-muted-foreground">
        DevStackBox includes Apache 2.4.72, MySQL 8.4.13.1 LTS, PHP 8.3.38 and phpMyAdmin 5.2.3.
        Reopening the app brings your window forward. On quit, choose whether to stop managed services.{" "}
        <Link className="link-primary" href="/changelog">Read the changelog →</Link>
      </p>
    </section>
  );
}
