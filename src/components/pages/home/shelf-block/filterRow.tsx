import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import React from "react";
import { months, years } from "../../constants";
import { Calendar22 } from "@/components/ui/date-picker";
import { Button } from "@/components/ui/button";

interface Props {
  selectedPeriod: "daily" | "monthly" | "yearly";
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  currentYear: number;
  currentMonth: number;
  comparedYear: number;
  comparedtMonth: number;
  setCurrentYear: React.Dispatch<React.SetStateAction<number>>;
  setCurrentMonth: React.Dispatch<React.SetStateAction<number>>;
  setComparedYear: React.Dispatch<React.SetStateAction<number>>;
  setComparedMonth: React.Dispatch<React.SetStateAction<number>>;
}

const FilterRow: React.FC<Props> = ({
  selectedPeriod,
  date,
  setDate,
  currentYear,
  currentMonth,
  comparedYear,
  comparedtMonth,
  setCurrentYear,
  setCurrentMonth,
  setComparedYear,
  setComparedMonth,
}) => {

  return (
    <div className="flex justify-between items-center bg-white rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center gap-3">
        <CalendarIcon size={20} className="text-gray-500" />
        <h2 className="text-lg font-semibold text-gray-900">
          Санаси бўйича фильтр
        </h2>
      </div>
      <div className="flex gap-2">
        {selectedPeriod === "daily" && (
          <div className="flex gap-2">
            <div className="flex border border-border">
              <Button className="rounded-none" variant={"secondary"}>
                <ChevronLeft />
              </Button>
              <Calendar22 date={date} setDate={setDate} />
              <Button className="rounded-none" variant={"secondary"}>
                <ChevronRight />
              </Button>
            </div>
            <div className="flex border border-border">
              <Button className="rounded-none" variant={"secondary"}>
                <ChevronLeft />
              </Button>
              <Calendar22 date={date} setDate={setDate} />
              <Button className="rounded-none" variant={"secondary"}>
                <ChevronRight />
              </Button>
            </div>
          </div>
        )}
        {/* current year */}
        {(selectedPeriod === "yearly" || selectedPeriod === "monthly") && (
          <div className="flex flex-col">
            <label htmlFor="currentYear">йил</label>
            <select
              value={currentYear}
              onChange={(e) => setCurrentYear(Number(e.target.value))}
              id="currentYear"
              className="px-2 py-2 w-[150px] border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              {years?.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* current month */}
        {selectedPeriod === "monthly" && (
          <div className="flex flex-col">
            <label htmlFor="currentMonth">ой</label>
            <select
              value={currentMonth}
              onChange={(e) => setCurrentMonth(Number(e.target.value))}
              id="currentMonth"
              className="px-2 py-2 w-[150px] border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              {months?.map((month, i) => (
                <option key={i} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* compared year */}
        {(selectedPeriod === "monthly" || selectedPeriod === "yearly") && (
          <div className="flex flex-col">
            <label htmlFor="comparedYear">таққослаш йили</label>
            <select
              value={comparedYear}
              onChange={(e) => setComparedYear(Number(e.target.value))}
              id="comparedYear"
              className="px-2 py-2 w-[150px] border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              {years?.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        )}
        {/* compared month */}
        {selectedPeriod === "monthly" && (
          <div className="flex flex-col">
            <label htmlFor="comparedtMonth">ой</label>
            <select
              value={comparedtMonth}
              onChange={(e) => setComparedMonth(Number(e.target.value))}
              id="comparedtMonth"
              className="px-2 py-2 w-[150px] border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              {months?.map((month, i) => (
                <option key={i} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterRow;
