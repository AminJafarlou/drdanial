import { languageUrls, sectionPages } from "@/config/doctor";
export const dynamic = "force-static";
export default function sitemap() {
  return (["home", ...sectionPages] as const).flatMap((page) => {
    const languages = languageUrls(page);
    return [languages.fa, languages.en].map((url) => ({
      url,
      alternates: { languages },
    }));
  });
}
