import Banner from "@/components/home/Banner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import Categories from "@/components/home/Categories";

// Always fetch fresh equipment instead of building a static page
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Banner />
      <FeaturedEquipment />
      <Categories />
    </>
  );
}