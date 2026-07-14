type SearchBarProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <section className="bg-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <input
          type="text"
          placeholder="🔍 Search Government Schemes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:border-blue-600"
        />
      </div>
    </section>
  );
}