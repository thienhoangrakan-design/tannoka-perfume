import AlternatingPreloader from "@/components/preloader/AlternatingPreloader";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import StoryScrollHomepage from "@/components/home/StoryScrollHomepage";

export default function HomePage() {
  return (
    <>
      <AlternatingPreloader />
      <SiteHeader />
      <main>
        <StoryScrollHomepage />
      </main>
      <SiteFooter />
    </>
  );
}
