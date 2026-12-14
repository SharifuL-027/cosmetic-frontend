import Hero from '../Home/Hero';
import ReviewSection from '../Pages/ReviewSection';
import ShopTheLook from '../Pages/ShopTheLook';
import BannerPromotion from './BannerPromotion';
import CategoryShowcase from './CategoryShowcase';
import FaqSection from './FaqSection';
import FoundationBanner from './FoundationBanner';
import LatestFromWBB from './LatestFromWBB';
import LuxuryBeauty from './LuxuryBeauty';
import TrendingMarquee from './TrendingMarquee';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <LuxuryBeauty/>
      <FoundationBanner/>
      <CategoryShowcase/>
      <TrendingMarquee/>
      <ShopTheLook/>
      <BannerPromotion/>
      <LatestFromWBB/>
      <ReviewSection/>
      <FaqSection/>
    </div>
  );
}