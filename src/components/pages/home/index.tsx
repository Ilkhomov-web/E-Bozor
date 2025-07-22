"use client";
import { useSearchParams } from "next/navigation";
import MarketContent from "./MarketContent";
import MarketMenu from "./MarketMenu";

const Home = () => {
  const params = useSearchParams().get("stall");
  console.log(params);

  return (
    <>
      {!params && <MarketMenu />}
      <MarketContent />
    </>
  );
};

export default Home;
