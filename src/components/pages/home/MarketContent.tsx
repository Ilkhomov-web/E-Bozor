'use client'
import { useSearchParams } from 'next/navigation'
import MarketBlock from './MarketBlock'
import ShelftBlock from './ShelftBlock'
import ServicesBlock from './services-block'

const MarketContent = () => {
  const searchParams = useSearchParams();
  const active = searchParams.get("blocks");

  switch (active) {
    case "market":
      return <MarketBlock />;
    case "shelf":
      return <ShelftBlock />;
    case "services":
      return <ServicesBlock />;

    default:
      return <MarketBlock />;
  }
};

export default MarketContent;
