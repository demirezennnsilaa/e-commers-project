import Slider from "../components/Slider";
import Brands from "../components/Brands";
import TopProducts from "../components/TopProducts";
import BestsellerProducts from "../components/BestsellerProducts";
import WeLoveWhatWeDo from "../components/WeLoveWhatWeDo";
import Services from "../components/Services";
import FeaturedPosts from "../components/FeaturedPosts";


export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Slider />
      <Brands />
      <TopProducts />
      <BestsellerProducts />
      <WeLoveWhatWeDo />
      <Services />
      <FeaturedPosts />
      


    </div>
  );
}