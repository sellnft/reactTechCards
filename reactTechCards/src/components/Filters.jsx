function Filters({ activeFilter, setActiveFilter }) {

    const allFilters = [
        {id: "all", label: "Показать все"},
        {id: "completed", label: "Только выполненные"},
        {id: "in-progress", label: "В процессе"},
        {id: "not-started", label: "Не начатые"}
    ]
    const handleFilterClick = (filterId) => {
        setActiveFilter(filterId);
    };

    return (
        <div className="filter-buttons">
            {allFilters.map(filter => (
                <button
                    key={filter.id}
                    onClick={() => handleFilterClick(filter.id)}
                    className={`filter-btn ${activeFilter === filter.id ? "active" : ""}`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

export default Filters;