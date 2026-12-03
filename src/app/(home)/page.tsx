import { Profile, profileMetadata } from "@/components/Profile";
export const metadata = profileMetadata("fa");
export default function Home() {
  return <Profile locale="fa" />;
}
