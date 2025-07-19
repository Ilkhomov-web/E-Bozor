"use client";
import { Button } from "@/components/ui/button";
import { shopPaymentSchema } from "@/lib/validation";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import z from "zod";
import ShopForm from "./forms/ShopForm";
import StallForm from "./forms/StallForm";
import SecondaryStallForm from "./forms/SecondaryStallForm";
import OtherForm from "./forms/OtherForm";

type Payment = "dukon" | "rasta" | "yoyma" | "boshqa";

const Payment = () => {
  const [selectedPayment, setSelectedPayment] = useState<Payment>("dukon");
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = searchParams.get("payment") as Payment | null;
    if (params) {
      setSelectedPayment(params);
    }
  }, [searchParams]);

  const handleSelectPayment = (value: Payment) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("payment", value);
    router.push(`?${params.toString()}`);
  };

  const handlePay = (values: any) => {
    console.log(values);
  };
  return (
    <div className="text-black">
      <div className="flex items-center justify-center">
        <div className="bg-bg max-w-[458px] w-full my-6 shadow rounded-[16px] p-4">
          <h3 className="text-[24px] font-semibold">Тўлов қўшиш</h3>
          <div className="bg-white p-1 rounded-[16px] flex justify- mt-5">
            <Button
              onClick={() => handleSelectPayment("dukon")}
              className={`rounded-[16px] flex-1 h-[41px] bg-transparent shadow-none hover:bg-transparent transition-colors cursor-pointer ${
                selectedPayment === "dukon" && "bg-bg hover:bg-bg"
              }`}
            >
              Дўкон
            </Button>
            <Button
              onClick={() => handleSelectPayment("rasta")}
              className={`rounded-[16px] flex-1 h-[41px] bg-transparent shadow-none hover:bg-transparent transition-colors cursor-pointer ${
                selectedPayment === "rasta" && "bg-bg hover:bg-bg"
              }`}
            >
              Раcта
            </Button>
            <Button
              onClick={() => handleSelectPayment("yoyma")}
              className={`rounded-[16px] flex-1 h-[41px] bg-transparent shadow-none hover:bg-transparent transition-colors cursor-pointer ${
                selectedPayment === "yoyma" && "bg-bg hover:bg-bg"
              }`}
            >
              Ёймалар
            </Button>
            <Button
              onClick={() => handleSelectPayment("boshqa")}
              className={`rounded-[16px] flex-1 h-[41px] bg-transparent shadow-none hover:bg-transparent transition-colors cursor-pointer ${
                selectedPayment === "boshqa" && "bg-bg hover:bg-bg"
              }`}
            >
              Бошқа
            </Button>
          </div>
          {selectedPayment === "rasta" ? (
            <StallForm handlePay={handlePay} />
          ) : selectedPayment === "yoyma" ? (
            <SecondaryStallForm handlePay={handlePay}/>
          ) : selectedPayment === "boshqa" ? (
            <OtherForm handlePay={handlePay} />
          ) : (
            <ShopForm handlePay={handlePay} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
