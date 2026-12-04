import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/portfolio";
import { getContent, isLocale } from "@/content/site";

export const instant = false;

function published(relative: string) {
  return existsSync(path.join(process.cwd(), "public", relative)) ? `/${relative}` : null;
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);
  const covers = Object.fromEntries(content.projects.map((project) => [project.id, published(`images/projects/${project.id}.webp`)]));
  const shots = [1, 2, 3].map((index) => published(`images/projects/talentaz-shot-${index}.webp`)).filter((shot): shot is string => Boolean(shot));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.person.name,
    jobTitle: content.person.title,
    email: content.person.email,
    telephone: content.person.phoneHref.replace("tel:", ""),
    url: `/${locale}`,
    sameAs: [content.person.linkedin, content.person.talentaz],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Portfolio
        content={content}
        images={{
          about: published("images/portrait/about.webp"),
          covers,
          shots,
        }}
      />
    </>
  );
}
