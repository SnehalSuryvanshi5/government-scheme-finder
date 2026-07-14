type StateFilterProps = {
  selectedState: string;
  setSelectedState: (state: string) => void;
};

const states = [
  "All",
  "All India",
  "Maharashtra",
];

export default function StateFilter({
  selectedState,
  setSelectedState,
}: StateFilterProps) {
  return (
    <section className="py-6 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-4">
          Filter by State
        </h2>

        <div className="flex gap-4 flex-wrap">
          {states.map((state) => (
            <button
              key={state}
              onClick={() =>
                setSelectedState(state === "All" ? "" : state)
              }
              className={`px-5 py-2 rounded-lg transition ${
                selectedState === (state === "All" ? "" : state)
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 hover:bg-green-100"
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}