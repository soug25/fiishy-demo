import PremiumNavbar from "@/components/PremiumNavbar";
import CinematicHero from "@/components/CinematicHero";
import DeliveryExperience from "@/components/DeliveryExperience";
import FeaturedDishes from "@/components/FeaturedDishes";
import WhyFiishy from "@/components/WhyFiishy";

export default function HomePage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      <PremiumNavbar />

      <CinematicHero />

      <FeaturedDishes />

      <DeliveryExperience />

      <WhyFiishy />

    </main>
  );
}