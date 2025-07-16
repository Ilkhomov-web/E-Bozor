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
  currentDate: Date | undefined;
  comparedDate: Date | undefined;
  currentYear: number;
  currentMonth: number;
  comparedYear: number;
  comparedtMonth: number;
  setCurrentYear: React.Dispatch<React.SetStateAction<number>>;
  setCurrentMonth: React.Dispatch<React.SetStateAction<number>>;
  setComparedYear: React.Dispatch<React.SetStateAction<number>>;
  setComparedMonth: React.Dispatch<React.SetStateAction<number>>;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  setComparedDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
}

const FilterRow: React.FC<Props> = ({
  selectedPeriod,
  currentDate,
  comparedDate,
  currentYear,
  currentMonth,
  comparedYear,
  comparedtMonth,
  setCurrentDate,
  setComparedDate,
  setCurrentYear,
  setCurrentMonth,
  setComparedYear,
  setComparedMonth,
}) => {
  const changeDate = (days: number, date: Date | undefined, type: string) => {
    const newDate = date ? new Date(date) : new Date();
    newDate.setDate(newDate.getDate() + days);
    if (type === "current") {
      setCurrentDate(newDate);
    } else if (type === "compared") {
      setComparedDate(newDate);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-border p-6 mb-6">
      <div className="flex gap-2">
        {selectedPeriod === "daily" && (
          <div className="flex gap-2">
            <div>
              <p>сана</p>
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
            </div>
            <div>
              <p>таққослаш санаси</p>
              <div className="flex border border-border rounded-sm overflow-hidden">
                <Button
                  onClick={() => changeDate(-1, comparedDate, "compared")}
                  className="rounded-none"
                  variant={"secondary"}
                >
                  <ChevronLeft />
                </Button>
                <Calendar22 date={comparedDate} setDate={setComparedDate} />
                <Button
                  onClick={() => changeDate(1, comparedDate, "compared")}
                  className="rounded-none"
                  variant={"secondary"}
                >
                  <ChevronRight className="text-[20px]" />
                </Button>
              </div>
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
