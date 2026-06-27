const Filters = ({ filters, setFilters }) => {
  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by title or description..."
        className="filters__search"
        value={filters.search}
        onChange={(e) => handleChange("search", e.target.value)}
      />

      <select
        value={filters.status}
        onChange={(e) => handleChange("status", e.target.value)}
        className="filters__select"
      >
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={filters.sortBy}
        onChange={(e) => handleChange("sortBy", e.target.value)}
        className="filters__select"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="priority">Priority</option>
        <option value="dueDate">Due Date</option>
      </select>
    </div>
  );
};

export default Filters;
