import { Community } from "@/components/community";
import { Hero } from "@/components/hero";
import { News } from "@/components/news";
import { SiteLayout } from "@/components/site-layout";
import { getDebianNews } from "@/lib/debian-news";
import { getStableRelease } from "@/lib/debian-release";

export default async function HomePage() {
  const [news, stableRelease] = await Promise.all([
    getDebianNews(),
    getStableRelease(),
  ]);

  return (
    <SiteLayout>
      <main className="flex-grow">
        <Hero stableRelease={stableRelease} />
        <Community />
        <News {...news} />
      </main>
    </SiteLayout>
  );
}
