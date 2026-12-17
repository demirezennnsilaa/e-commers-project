import Slider from "../components/Slider";
import Brands from "../components/Brands";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Slider />
      <Brands />
    </div>
  );
}