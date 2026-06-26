function SearchBar({ search, setSearch }) {
  return (
    <div className="mt-6">
      <input
        type="text"
        placeholder="Search by title or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 shadow-sm"
      />
    </div>
  );
}

export default SearchBar;