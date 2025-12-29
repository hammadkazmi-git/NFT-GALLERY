function FilterBar({ setArtist, setSort }) {
  return (
    <div className="filters">
      <select onChange={(e) => setArtist(e.target.value)}>
        <option value="">All Artists</option>
        <option value="Hammad">Hammad</option>
        <option value="Ali">Ali</option>
      </select>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="asc">1000 → 3000 pkr</option>
        <option value="desc">3000 → 1000 pkr</option>
      </select>
    </div>
  );
}

export default FilterBar;
