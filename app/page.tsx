import { PublicLayout } from "@/components/layout/public-layout";
import { PublicHero } from "@/components/public/public-hero";
import { PublicHomeSections } from "@/components/public/public-home-sections";

export default function HomePage() {
  return (
    <PublicLayout>
      <PublicHero />
      <PublicHomeSections />
    </PublicLayout>
  );
}
