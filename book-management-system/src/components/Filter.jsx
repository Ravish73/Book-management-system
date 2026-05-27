function Filter({ genre, setGenre }) {
  return (
    <select value={genre} onChange={(e) => setGenre(e.target.value)}>
      <option value="All">All Genres</option>
      <option value="Programming">Programming</option>
      <option value="Self Help">Self Help</option>
      <option value="Finance">Finance</option>
      <option value="Science">Science</option>
      <option value="Fiction">Fiction</option>
    </select>
  );
}

export default Filter;
