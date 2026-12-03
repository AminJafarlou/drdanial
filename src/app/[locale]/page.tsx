import { Profile, profileMetadata } from "@/components/Profile";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  return profileMetadata((await params).locale === "fa" ? "fa" : "en");
}
export default async function Page({ params }: Props) {
  return <Profile locale={(await params).locale === "fa" ? "fa" : "en"} />;
}
