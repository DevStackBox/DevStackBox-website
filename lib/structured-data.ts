import { siteConfig } from "@/content/homepage";
import { stackVersions } from "@/content/stack-versions";
import { pageUrl } from "@/lib/page-metadata";

export const ORGANIZATION_LOGO = `${siteConfig.url}/brand/icon-512.png`;

type Breadcrumb = { label: string; href?: string };

// Mirrors the "Frequently asked" section of docs/user-guide/local-mcp.
// Structured data must match visible page content.
const MCP_FAQ_ENTRIES = [
  {
    question: "Does this expose my machine to the internet?",
    answer:
      "No. There is no network listener. The transport is a local named pipe and the client must run as you, on the same computer.",
  },
  {
    question: "Does it run when DevStackBox is closed?",
    answer: "No. Closing the app ends every session.",
  },
  {
    question: "Which clients work?",
    answer:
      "Any client that launches a local stdio MCP server. Claude Code and VS Code have both been exercised against it.",
  },
  {
    question: "Can an AI client edit my code?",
    answer:
      "Not through this server. Code editing stays in your editor; the MCP integration covers DevStackBox operations.",
  },
  {
    question: "Can it change PHP or start services without asking?",
    answer:
      "No. Those are action requests, each needing Approve once inside 60 seconds.",
  },
  {
    question: "What if a request times out?",
    answer:
      "Check the local result before retrying, and reuse the same request_id.",
  },
];

const FAQ_ENTRIES = [
  {
    question: "What is DevStackBox?",
    answer:
      "DevStackBox is a free XAMPP alternative for Windows with Apache, MySQL 8.4 LTS, phpMyAdmin, and PHP 8.3 in one desktop app.",
  },
  {
    question: "Which PHP versions are supported?",
    answer: `PHP ${stackVersions.php.bundledLabel} ships in the installer. PHP ${stackVersions.php.onDemandBranches.join(", ")} can be downloaded in the app (latest: ${stackVersions.php.latestSupportedBranch}).`,
  },
  {
    question: "Is DevStackBox free?",
    answer:
      "Yes. DevStackBox is MIT-licensed open source. There is no paid tier.",
  },
  {
    question: "Where does DevStackBox install?",
    answer:
      "The application installs to C:\\devstackbox by default. User data is stored in %LOCALAPPDATA%\\devstackbox\\.",
  },
  {
    question: "Does DevStackBox collect telemetry?",
    answer:
      "DevStackBox does not collect usage telemetry. Optional update checks and downloads make network requests.",
  },
  {
    question: "Why does Windows SmartScreen warn about the installer?",
    answer:
      "The installer is not Windows Authenticode-signed, so SmartScreen may show an unknown publisher. Download from the official GitHub release and verify the SHA-256 checksum before running. Minisign signatures apply to in-app updates only.",
  },
  {
    question: "Can each project use a different PHP version?",
    answer:
      "Yes for website requests: download runtimes in PHP Versions, then pick an installed version per project or inherit the global default. Terminal sessions still use global PHP.",
  },
];

export function websiteSchemas(options?: { softwareVersion?: string }) {
  const softwareVersion = options?.softwareVersion;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      description:
        "Apache, PHP, MySQL and phpMyAdmin in one free, open-source desktop application for Windows.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
      logo: ORGANIZATION_LOGO,
      sameAs: [siteConfig.githubUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows 10, Windows 11",
      description:
        "Free XAMPP alternative: PHP 8.3 bundled, PHP up to 8.5 in app, MySQL 8.4 LTS, Apache, phpMyAdmin, project workspaces with per-site PHP and trusted HTTPS.",
      featureList: [
        "PHP 8.3 bundled; PHP 8.2–8.5 on demand",
        "Per-project PHP for websites",
        "Project workspaces (.test hostnames)",
        "Trusted HTTPS (mkcert)",
        "MySQL 8.4 LTS",
        "Import from XAMPP",
        "No telemetry",
      ],
      ...(softwareVersion ? { softwareVersion } : {}),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      url: siteConfig.url,
      downloadUrl: `${siteConfig.url}/download`,
    },
  ];
}

export function docArticleSchema({
  slug,
  title,
  description,
  modifiedTime,
}: {
  slug: string;
  title: string;
  description?: string;
  modifiedTime?: string | null;
}) {
  const path = slug ? `/docs/${slug}` : "/docs";
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url: pageUrl(path),
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: ORGANIZATION_LOGO,
    },
    ...(modifiedTime ? { dateModified: modifiedTime } : {}),
  };
}

export function breadcrumbSchema(crumbs: Breadcrumb[]) {
  const items = crumbs
    .filter((c) => c.href)
    .map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: pageUrl(c.href!),
    }));
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function faqPageSchema(entries = FAQ_ENTRIES) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

export function docPageSchemas({
  slug,
  title,
  description,
  crumbs,
  modifiedTime,
}: {
  slug: string;
  title: string;
  description?: string;
  crumbs: Breadcrumb[];
  modifiedTime?: string | null;
}) {
  const schemas: object[] = [
    docArticleSchema({ slug, title, description, modifiedTime }),
  ];
  const breadcrumbs = breadcrumbSchema(crumbs);
  if (breadcrumbs) schemas.push(breadcrumbs);
  if (slug === "faq") schemas.push(faqPageSchema());
  if (slug === "user-guide/local-mcp") schemas.push(faqPageSchema(MCP_FAQ_ENTRIES));
  return schemas;
}
