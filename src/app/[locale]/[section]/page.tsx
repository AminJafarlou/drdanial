import { notFound } from "next/navigation";
import { Profile, profileMetadata } from "@/components/Profile";
import { sectionPages } from "@/config/doctor";

type Props = { params: Promise<{ locale: string; section: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return sectionPages.map((section) => ({ section }));
}
async function resolvePage({ params }: Props) {
  const { locale, section } = await params;
  const page = sectionPages.find((key) => key === section);
  if (!page || (locale !== "en" && locale !== "fa")) notFound();
  return { locale, page } as const;
}
export async function generateMetadata(props: Props) {
  const { locale, page } = await resolvePage(props);
  return profileMetadata(locale, page);
}
export default async function SectionPage(props: Props) {
  return <Profile {...await resolvePage(props)} />;
}
