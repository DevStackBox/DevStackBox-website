import { ReleaseHighlights } from "@/components/marketing/release-highlights";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Download, ExternalLink, ShieldCheck } from "lucide-react";
import { ReleaseBody } from "@/components/release-body";
import { homepage } from "@/content/homepage";
import {
  findWindowsInstaller,
  findSha256,
  formatReleaseDate,
  getLatestRelease,
} from "@/lib/github";

import { StackIncludedPanel } from "@/components/marketing/stack-included-panel";
import { buildPageMetadata } from "@/lib/page-metadata";

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  path: "/download",
  title: "Download",
  description:
    "Download DevStackBox for Windows - free XAMPP alternative with PHP 8.3, MySQL 8.4 LTS, and PHP 8.5 on demand.",
  ogImage: "/og/download.png",
});

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const installer = release ? findWindowsInstaller(release) : null;
  const checksum = findSha256(installer);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <section className="grid gap-10 rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">DevStackBox for Windows</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {release
              ? `${release.tag_name} is the latest stable release from GitHub.`
              : "Open GitHub Releases to find the latest Windows installer."}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Download the local PHP stack.</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Install Apache, PHP, MySQL, and phpMyAdmin in one desktop application. Your projects and settings stay on your PC.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {installer ? (
              <a href={installer.browser_download_url} className="btn-primary plausible-event-name=Installer+Download">
                <Download className="size-4" />
                Download {release?.tag_name}
              </a>
            ) : (
              <a href="https://github.com/DevStackBox/DevStackBox/releases/latest" className="btn-primary">
                <ExternalLink className="size-4" />
                View latest release
              </a>
            )}
            <Link href="/docs/getting-started/installation" className="btn-secondary">Installation guide</Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {release ? `Latest stable: ${release.tag_name} · ${formatReleaseDate(release.published_at)}` : "Release information is temporarily unavailable."}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-border bg-background p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-primary/10 p-2.5 text-primary"><ShieldCheck className="size-5" /></span>
            <div>
              <h2 className="font-semibold">Windows 10/11 · 64-bit</h2>
              <p className="mt-1 text-sm text-muted-foreground">Single installer for supported Windows PCs.</p>
            </div>
          </div>
          {installer ? (
            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Version</dt><dd className="font-medium">{release?.tag_name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">File</dt><dd className="break-all text-right font-mono text-xs">{installer.name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Size</dt><dd>{(installer.size / 1024 / 1024).toFixed(1)} MB</dd></div>
            </dl>
          ) : (
            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">The installer details will appear here when GitHub release data is available.</p>
          )}
          {checksum && installer ? (
            <div className="mt-5 min-w-0 rounded-xl border border-primary/30 bg-primary/5 p-4">
              <h3 className="flex items-center gap-2 font-semibold"><Check aria-hidden="true" className="size-4 text-primary" />Installer SHA-256</h3>
              <code className="mt-2 block select-all break-all font-mono text-sm leading-relaxed">{checksum}</code>
              <p className="mt-3 text-sm leading-6">Open PowerShell in your download folder and run</p>
              <code className="mt-2 block select-all break-all font-mono text-sm leading-relaxed">Get-FileHash -Algorithm SHA256 -LiteralPath &apos;{installer.name.replaceAll("'", "''")}&apos;</code>
              <p className="mt-3 text-sm leading-6">Compare all 64 characters with the GitHub checksum above. If they differ, delete the file and download it again from the official release.</p>
            </div>
          ) : installer ? (
            <p className="mt-5 text-sm">GitHub has not supplied a SHA-256 checksum for this installer. Check the <a className="link-primary" href={release?.html_url}>release files</a> for verification details.</p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="smartscreen" className="mt-6 rounded-2xl border border-border bg-card p-6">
        <h2 id="smartscreen" className="text-xl font-semibold">Why Windows may warn you</h2>
        <p className="mt-2 leading-7">
          This installer is unsigned. Microsoft Defender SmartScreen may say &ldquo;Windows protected your PC&rdquo; and Windows may show &ldquo;Unknown publisher&rdquo;.
          Check that you downloaded it from the official DevStackBox GitHub release and verify its SHA-256 before opening it.
        </p>
        <p className="mt-2 leading-7">
          If the file matches and you trust the source, select <strong>More info</strong> and then <strong>Run anyway</strong> if available.
          Installation requires administrator approval. If Windows reports malware or your organization blocks installation, stop.
        </p>
        <div className="mt-3 flex flex-wrap gap-4">
          <Link href="/docs/faq#why-does-windows-smartscreen-warn-about-the-installer" className="link-primary">SmartScreen FAQ</Link>
          <Link href="/security" className="link-primary">Security guidance</Link>
        </div>
      </section>

      <section aria-labelledby="update-restart" className="mt-6 rounded-2xl border border-border bg-card p-6">
        <h2 id="update-restart" className="text-xl font-semibold">Updating from v0.1.23</h2>
        <p className="mt-2 leading-7">
          Back up your sites and databases. Open <strong>About → Check Updates</strong> and select <strong>Download &amp; Install</strong>.
          Let setup finish and wait for DevStackBox to reopen. If the app is already in the system tray, click its icon to show the window.
        </p>
        <p className="mt-2 leading-7">
          If Visual C++ requests a Windows restart (code 3010), save your work and restart Windows.
          Then open DevStackBox and check for updates again, or rerun the downloaded installer. Confirm the installed version in About.
        </p>
      </section>

      <section id="upgrade-recovery" aria-labelledby="recovery-title" className="mt-6 scroll-mt-24 rounded-2xl border border-border bg-card p-6">
        <h2 id="recovery-title" className="text-xl font-semibold">Recover an interrupted Windows upgrade</h2>
        <p className="mt-3 leading-7">
          Before upgrading, export your databases and back up your sites and configuration outside the installation folder.
          If setup stops, keep both the old and new files. Do not uninstall or assume Windows rolled back the changes.
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7 [overflow-wrap:anywhere]">
          <li>Wait for setup to exit. Stop Apache and MySQL normally, quit DevStackBox from the tray and close PHP terminals. If services cannot shut down safely, stop here and get help.</li>
          <li>Open your installation folder (usually <code>C:\devstackbox</code>). Copy it and <code>%LOCALAPPDATA%\devstackbox</code> to a new, private backup location outside any web root. Keep separate copies of projects stored elsewhere.</li>
          <li>If <code>_www_preserve</code> contains your original sites, move any current <code>www</code> to a separate safe location, then rename <code>_www_preserve</code> to <code>www</code>. If there is no preserved folder, leave <code>www</code> alone.</li>
          <li>In <code>phpmyadmin</code>, look for <code>config.inc.php.dsb-upgrade-backup</code>. If present, move any current <code>config.inc.php</code> to a private location outside the web root, then rename the backup to <code>config.inc.php</code>. If setup reports an old <code>phpmyadmin\setup</code> folder, move that folder outside all web roots before retrying.</li>
          <li>If a site or configuration is missing or you cannot identify the original files, <a className="link-primary" href="https://github.com/DevStackBox/DevStackBox/issues">ask for help</a> before continuing. Share the error and versions only. Keep configuration files, database contents and passwords private.</li>
          <li>Verify the installer checksum for the version you are installing, run setup again in the same installation folder and approve the upgrade. Start the services and check your sites, phpMyAdmin settings, databases and important records before removing any backups.</li>
        </ol>
        <details className="mt-5 border-t border-border pt-4">
          <summary className="cursor-pointer font-semibold">Recover a previous v0.1.23 environment</summary>
          <p className="mt-3 leading-7">Use the previous installer only with matching backups in a separate clean environment. It lacks the v0.1.24 restart fixes.</p>
          <a className="link-primary mt-3 inline-block" href="https://github.com/DevStackBox/DevStackBox/releases/download/v0.1.23/DevStackBox_0.1.23_x64-setup.exe">Download v0.1.23 for Windows x64</a>
          <p className="mt-2 text-sm font-semibold">v0.1.23 SHA-256</p>
          <code className="block select-all break-all text-sm">FEE2883006C22B7DA4603861DF83B9AFDA896A7DE94763E1B4CF991FB967D3CE</code>
        </details>
        <details className="mt-5 border-t border-border pt-4">
          <summary className="cursor-pointer font-semibold">Fallback installer for a previous v0.1.22 environment</summary>
          <p className="mt-3 leading-7">
            Use this older version only in a separate, clean recovery environment with compatible pre-upgrade backups.
            It lacks the v0.1.23 security fixes. Never install it over a failed upgrade or point its older MySQL at a data folder already upgraded by v0.1.23.
          </p>
          <a className="link-primary mt-3 inline-block" href="https://github.com/DevStackBox/DevStackBox/releases/download/v0.1.22/DevStackBox_0.1.22_x64-setup.exe">Download v0.1.22 for Windows x64</a>
          <p className="mt-2 text-sm font-semibold">v0.1.22 SHA-256</p>
          <code className="mt-1 block select-all break-all text-sm">D9F54708F067AA7CA73C6C4348E49A09EAB2B2E70544C4C5ACA0E9DFFCFADB3B</code>
        </details>
      </section>

      <ReleaseHighlights tag={release?.tag_name} />

      <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight">Stack contents</h2>
        <div className="mt-6">
          <StackIncludedPanel />
        </div>

      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <section>
            <h2 className="text-2xl font-bold tracking-tight">What you need</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {homepage.systemRequirements.map((req) => <li key={req} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{req}</li>)}
            </ul>
          </section>
          <section className="mt-10 rounded-2xl border border-border bg-card p-5">
            <h2 className="font-semibold">Prefer to verify the release?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Review the release files on GitHub and compare the installer’s SHA-256 digest when available.</p>
            <a href={release?.html_url ?? "https://github.com/DevStackBox/DevStackBox/releases/latest"} target="_blank" rel="noopener noreferrer" className="link-primary mt-4 inline-flex items-center gap-2 text-sm">Open GitHub release <ExternalLink className="size-3.5" /></a>
          </section>
        </div>

        <section className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight">Release notes</h2>
            <Link href="/releases" className="link-primary text-sm">All releases</Link>
          </div>
          {release?.body ? <ReleaseBody body={release.body} className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-7" /> : <p className="mt-5 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">Release notes are temporarily unavailable. Visit GitHub Releases to view them.</p>}
        </section>
      </div>

      <nav aria-label="Download page links" className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-7 text-sm">
        <Link href="/releases" className="link-primary">Previous releases</Link>
        <Link href="/changelog" className="link-primary">Changelog</Link>
        <Link href="/docs/getting-started/installation" className="link-primary">Installation guide</Link>
        <Link href="/community" className="link-primary">Get help</Link>
      </nav>
    </div>
  );
}
