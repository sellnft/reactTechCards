import React from 'react';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Поиск технологий по названию..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button 
          onClick={() => setSearchQuery('')}
          className="search-clear-btn"
          aria-label="Очистить поиск"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;