"use client";
import React, { useState } from "react";
import Stall from "./Stall";
import Vegetable from "./Vegetable";
import Melon from "./Melon";
import Bread from "./Bread";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CirclePlus } from "lucide-react";
import { Calendar22 } from "@/components/ui/date-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter, useSearchParams } from "next/navigation";
import PaymentHistory from "../payment-history";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CreateShelf from "./CreateShelf";

const Shelf = ({ params }: { params: string }) => {
  const [currentDate, setCurrentDate] = useState<Date | undefined>(new Date());
  const [comparedDate, setComparedDate] = useState<Date | undefined>(
    new Date()
  );
  const searchParams = useSearchParams();
  const router = useRouter();
  const getHistory = useSearchParams().get("history");

  const changeDate = (days: number, date: Date | undefined, type: string) => {
    const newDate = date ? new Date(date) : new Date();
    newDate.setDate(newDate.getDate() + days);
    if (type === "current") {
      setCurrentDate(newDate);
    } else if (type === "compared") {
      setComparedDate(newDate);
    }
  };

  const btns = [1, 2, 3, 4, 5, 6, 7];
  const getPage = useSearchParams().get("page");
  const page = getPage ? Number(getPage) : 1;

  const handlePagination = (value: number) => {
    const params = new URLSearchParams(searchParams.toString());
    const url = String(value);
    params.set("page", url);
    router.push(`?${params.toString()}`);
  };

  return !getHistory ? (
    <Container className="mt-7 mb-5">
      <p className="text-[22px] text-black font-semibold mb-5">
        "PASTDARG`OM MEVA-SABZAVOT DEHQON BOZORI" MCHJга қарашли полиз айвон
        рўйхати
      </p>
      <div className="border border-gray-200 overflow-hidden rounded-[12px]">
        {params === "расталар" ? (
          <Stall />
        ) : params === "сабзавотлар (картошка, пиёз)" ? (
          <Vegetable />
        ) : params === "полиз айвон" ? (
          <Melon />
        ) : (
          <Bread />
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center pt-2 pb-[10px]">
          <Button
            onClick={() => handlePagination(page != 1 ? page - 1 : page)}
            className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
            variant={"outline"}
          >
            <ChevronLeft />
          </Button>
          {btns?.map((item) => (
            <Button
              onClick={() => handlePagination(item)}
              key={item}
              className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
              variant={item === page ? "link" : "outline"}
            >
              {item}
            </Button>
          ))}
          <Button
            onClick={() =>
              handlePagination(page !== btns.length ? page + 1 : page)
            }
            className="rounded-[0px] w-8 h-[35px] border-gray-200 shadow-none"
            variant={"outline"}
          >
            <ChevronRight />
          </Button>
        </div>
        <p className="text-">
          Умумий <span className="font-bold">672</span> тa ёзувларнинг{" "}
          <span className="font-bold">1</span> дан{" "}
          <span className="font-bold">100</span> гачаси кўрсатилмоқда
        </p>
      </div>

      {/* filter */}
      <div className="flex gap-2 w-full">
        <div className="flex border border-border rounded-sm overflow-hidden">
          <Button
            onClick={() => changeDate(-1, currentDate, "current")}
            className="rounded-none"
            variant={"secondary"}
          >
            <ChevronLeft />
          </Button>
          <Calendar22 date={currentDate} setDate={setCurrentDate} />
          <Button
            onClick={() => changeDate(1, currentDate, "current")}
            className="rounded-none"
            variant={"secondary"}
          >
            <ChevronRight />
          </Button>
        </div>

        <div className="flex border border-border rounded-sm overflow-hidden">
          <Button
            onClick={() => changeDate(-1, comparedDate, "compared")}
            className="rounded-none"
            variant={"secondary"}
          >
            <ChevronLeft />
          </Button>
          <Calendar22 date={comparedDate} setDate={setCurrentDate} />
          <Button
            onClick={() => changeDate(1, comparedDate, "compared")}
            className="rounded-none"
            variant={"secondary"}
          >
            <ChevronRight />
          </Button>
        </div>

        <Select>
          <SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
            <SelectValue placeholder="тўлов ҳолати" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem value="design">тўланган</SelectItem>
            <SelectItem value="development">тўланмаган</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
            <SelectValue placeholder="Блокни танланг" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="development">Development</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="flex items-center !border-border w-[180px] bg-white py-2 px-3 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 cursor-pointer">
            <SelectValue placeholder="Блокни танланг" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="development">Development</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex-1 flex justify-end"></div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="h-9 flex items-center" variant={"link"}>
              <CirclePlus />
              <p className="mt-[-2px]">қўшиш</p>
            </Button>
          </DialogTrigger>
          <CreateShelf />
        </Dialog>
      </div>
    </Container>
  ) : (
    <PaymentHistory />
  );
};

export default Shelf;
