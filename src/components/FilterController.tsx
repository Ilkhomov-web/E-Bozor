import { Plus } from "lucide-react";

type PeriodType = "daily" | "monthly" | "yearly";
interface Props {
  selectedPeriod: PeriodType;
  setSelectedPeriod: React.Dispatch<React.SetStateAction<PeriodType>>;
  type?: string
}

const FilterController: React.FC<Props> = ({
  selectedPeriod,
  setSelectedPeriod,
  type
}) => {
  return (
    <div className="flex items-center justify-between gap-4 p-6 border-b border-border">
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
        {!type && (
			<button
          onClick={() => {
            setSelectedPeriod("daily");
          }}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            selectedPeriod === "daily"
              ? "bg-white text-accent"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          кунлик
        </button>
		)}
        <button
          onClick={() => {
            setSelectedPeriod("monthly");
          }}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            selectedPeriod === "monthly"
              ? "bg-white text-accent"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Ойлик
        </button>
        <button
          onClick={() => {
            setSelectedPeriod("yearly");
          }}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            selectedPeriod === "yearly"
              ? "bg-white text-accent"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Йиллик
        </button>
      </div>
      <div className="text-lg font-semibold text-gray-700"></div>
      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
        <Plus size={16} />
        Янги қатор қўшиш
      </button>
    </div>
  );
};

export default FilterController;
