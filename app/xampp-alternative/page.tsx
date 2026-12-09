import Link from "next/link";
import { ComparisonPage } from "@/components/marketing/comparison-page";
import { xamppDatabase, xamppWindowsPhp } from "@/content/comparisons";
import { stackVersions } from "@/content/stack-versions";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  path: "/xampp-alternative",
  title: "Free XAMPP alternative for Windows",
  description: "Compare DevStackBox and XAMPP for local PHP development. Keep your existing project folder, choose PHP per site and install Apache and MySQL on Windows.",
  ogImage: "/og/xampp-alternative.png",
});

export default function Page() {
  return (
    <ComparisonPage
      title="A free XAMPP alternative for Windows"
      intro="DevStackBox is an MIT-licensed local PHP stack for Windows 10 and 11 (x64). One installer includes Apache, MySQL, PHP and phpMyAdmin. You can keep a project in htdocs or on another drive, give it a .test hostname and choose its PHP version independently."
      competitor="XAMPP (Windows)"
      rows={[
        ["Price", "Free and open source (MIT)", "Free and open source"],
        ["PHP", `PHP ${stackVersions.php.bundledBranch} included. Add ${stackVersions.php.onDemandBranches.join(", ")} in the app and select a version per site.`, xamppWindowsPhp],
        ["Database", `MySQL ${stackVersions.mysql.bundledLabel}`, xamppDatabase],
        ["Project folders", "Connect an existing folder in place or create a site under www.", "htdocs by default. Apache virtual hosts can serve other folders."],
        ["Local HTTPS", "Set up localhost and project certificates from the app with mkcert.", "Configure Apache and certificate trust for your development hostname."],
      ]}
      tradeoff="If one project needs a different PHP version from another, you can pin each site to its own installed runtime in DevStackBox. If an application depends on MariaDB-specific SQL, test a copy of its database in MySQL before moving the project."
      source="https://www.apachefriends.org/download.html"
      sourceLabel="Official XAMPP downloads"
    >
      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold">Run your first project on Windows</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7">
          <li>Follow the <Link href="/docs/getting-started/installation" className="link-primary">Windows installation guide</Link>. If XAMPP is running on the same ports, stop its conflicting services or configure separate ports.</li>
          <li>Start Apache. Open <strong>Projects → Add project / site</strong> and choose the project folder. For a Laravel app, choose its <code>public</code> folder as the document root.</li>
          <li>Save a hostname such as <code>shop.test</code> and open it from Projects. To test secure cookies on that hostname, follow the <Link href="/docs/user-guide/local-https" className="link-primary">HTTPS for local development guide</Link>.</li>
        </ol>
        <h2 className="mt-10 text-2xl font-semibold">Can I keep my XAMPP sites and databases?</h2>
        <p className="mt-4 leading-8 text-muted-foreground">
          Yes. Connect the existing site folder directly. For a database-backed site, export SQL from the original server, start DevStackBox MySQL and import into a separate test database. Update the local application connection and verify its data before retiring the original. See the <Link href="/docs/user-guide/xampp-migration" className="link-primary">XAMPP migration walkthrough</Link>.
        </p>
      </section>
    </ComparisonPage>
  );
}
