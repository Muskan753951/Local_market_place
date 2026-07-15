import HeroSection from "../../components/Home/HeroSection";
import CategorySection from "../../components/Home/CategorySection";
import FeaturedStores from "../../components/Home/FeaturedStores";
import TrendingProducts from "../../components/Home/TrendingProducts";

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedStores />
      <TrendingProducts />
    </>
  );
};

export default Home;