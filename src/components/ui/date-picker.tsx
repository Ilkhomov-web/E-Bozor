"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

interface Props {
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
}

export function Calendar22({ date, setDate }: Props) {
  const [open, setOpen] = React.useState(false);
  console.log(date);

  return (
    <div className="flex flex-col w-[127px] gap-3 border-x border-border">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="rounded-none border-none" asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full justify-center font-normal text-[17px]"
          >
            {date ? format(date, "dd.MM.yyyy") : "Select date"}
            {/* <ChevronDownIcon /> */}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
