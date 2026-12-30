import { ComparisonPage } from "@/components/marketing/comparison-page";
import { buildPageMetadata } from "@/lib/page-metadata";
import { mampPrice } from "@/content/comparisons";

export const metadata = buildPageMetadata({
  path: "/vs/mamp",
  title: "DevStackBox vs MAMP",
  description:
    "Compare DevStackBox and MAMP for local PHP development. An MIT-licensed Windows stack with per-site PHP, or MAMP's cross-platform free and PRO editions.",
});

export default function Page() {
  return (
    <ComparisonPage
      title="DevStackBox vs MAMP"
      competitor="MAMP"
      intro="MAMP runs on macOS and Windows and offers free and PRO editions. DevStackBox is Windows-only and MIT-licensed, with every feature in one installer and no paid tier."
      rows={[
        ["Price", "Free (MIT), no paid tier", mampPrice],
        ["Platform", "Windows 10/11 x64", "macOS and Windows"],
        ["Stack", "Apache, PHP, MySQL 8.4 LTS, phpMyAdmin, Composer", "Apache or Nginx, PHP, MySQL"],
        ["Per-project PHP", "Selected per website in the free product", "Multiple hosts and PHP versions in PRO"],
        ["Local HTTPS", "Trusted certificates via mkcert", "Available, edition dependent"],
        ["AI client access", "Opt-in local MCP server with per-action approval", "Not provided"],
      ]}
      tradeoff="Choose DevStackBox if you work on Windows and want per-site PHP and trusted HTTPS without a PRO upgrade. Choose MAMP if you need the same tool on macOS and Windows, or already rely on its PRO workflow. Check current edition features before deciding."
      source="https://www.mamp.info/en/mamp-pro/"
      sourceLabel="Official MAMP editions"
    />
  );
}
