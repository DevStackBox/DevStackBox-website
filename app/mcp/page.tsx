import Link from "next/link";
import { SeoLanding } from "@/components/marketing/seo-landing";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  path: "/mcp",
  title: "MCP server for local PHP development on Windows",
  description:
    "Connect Claude Code, VS Code or another MCP client to your local Apache, PHP and MySQL stack. Opt-in pairing, per-action approval, no network listener.",
});

export default function Page() {
  return (
    <>
      <SeoLanding
        title="Give your AI coding tool real context about your local PHP stack"
        intro="DevStackBox ships an opt-in Model Context Protocol server, so an AI client can read which PHP version a site actually uses, whether Composer is available and whether Apache and MySQL are running, instead of asking you to paste output. It is off until you pair a client yourself, runs over a local Windows named pipe with no network listener, and every change it proposes needs your approval."
        bullets={[
          "Stop pasting terminal output. The client reads the stack directly.",
          "No more wrong-runtime advice: it knows a project is pinned to PHP 8.4 before suggesting a command.",
          "Attended by design. Switching PHP or starting a service is a request you approve within 60 seconds, never a standing permission.",
          "No network exposure. A local named pipe scoped to your Windows account, created only after you generate a single-use invitation.",
          "Sessions expire within an hour, and closing DevStackBox ends them.",
          "Paths, credentials and database contents stay private. Only the projects you tick are visible.",
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <h2 className="text-2xl font-semibold">Read the full guide</h2>
        <p className="mt-4 leading-8 text-muted-foreground">
          The documentation covers the tools a client can call, the pairing walkthrough, request receipts
          that stop a retry running twice, and the complete security model.
        </p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <Link href="/docs/user-guide/local-mcp" className="link-primary">
            Local MCP for AI clients
          </Link>
          <Link href="/docs/user-guide/settings" className="link-primary">
            Settings and connection management
          </Link>
          <Link href="/docs/user-guide/php" className="link-primary">
            Composer and per-project PHP
          </Link>
        </div>
      </div>
    </>
  );
}
