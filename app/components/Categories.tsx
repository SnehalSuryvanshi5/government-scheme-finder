type CategoriesProps = {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
};

const categories = [
  "All",
  "Agriculture",
  "Health",
  "Employment",
  "Education",
  "Housing",
  "Women",
];

export default function Categories({
  selectedCategory,
  setSelectedCategory,
}: CategoriesProps) {
  return (
    <section className="py-10 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Browse by Category
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category === "All" ? "" : category)
              }
              className={`px-6 py-3 rounded-lg font-medium transition ${
                selectedCategory ===
                (category === "All" ? "" : category)
                  ? "bg-blue-700 text-white"
                  : "bg-white border hover:bg-blue-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

