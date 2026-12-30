import { ComparisonPage } from "@/components/marketing/comparison-page";
import { buildPageMetadata } from "@/lib/page-metadata";
import { wampStack } from "@/content/comparisons";

export const metadata = buildPageMetadata({
  path: "/vs/wamp",
  title: "DevStackBox vs WampServer",
  description:
    "Compare two Windows local PHP stacks: DevStackBox's MIT-licensed Apache, PHP and MySQL workflow and WampServer's long-standing Windows environment.",
});

export default function Page() {
  return (
    <ComparisonPage
      title="DevStackBox vs WampServer"
      competitor="WampServer"
      intro="Both run Apache, PHP and MySQL on Windows. DevStackBox adds project workspaces with .test hostnames, per-site PHP selection, trusted local HTTPS and an opt-in MCP server for AI clients."
      rows={[
        ["Price", "Free (MIT)", "Free"],
        ["Platform", "Windows 10/11 x64", "Windows"],
        ["Stack", "Apache, PHP, MySQL 8.4 LTS, phpMyAdmin, Composer", wampStack],
        ["Per-project PHP", "Selected per website, independent of the CLI default", "Switchable globally"],
        ["Local HTTPS", "Trusted certificates via mkcert", "Manual configuration"],
        ["Project folders", "Connect a folder on any drive with a .test hostname", "Served from the web root"],
        ["AI client access", "Opt-in local MCP server with per-action approval", "Not provided"],
      ]}
      tradeoff="Choose DevStackBox if you want per-project PHP, trusted HTTPS and project folders outside the web root without hand-editing virtual hosts. WampServer remains a dependable, widely documented Windows stack if a single global PHP version and the default web root suit your work."
      source="https://wampserver.aviatechno.net/"
      sourceLabel="Official WampServer downloads"
    />
  );
}
