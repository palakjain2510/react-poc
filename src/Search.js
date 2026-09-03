import React, { useState, useEffect } from 'react';
import './style.css'
export default function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState([]);
  const [filteredOptions, setFilteredOptions] = useState([]);

  useEffect(() => {
    const url = 'https://jsonplaceholder.typicode.com/todos';
    fetch(url)
      .then((resp) => resp.json())
      .then((data1) => {
        setData(data1);
      });
  }, []);
  function searchHandler(e) {
    setSearchTerm(e.target.value);

    // Filter the choices based on the current user input
    setFilteredOptions(
      data.filter((option) =>
        option.title.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '400px',
      }}
    >
      <h3>Search Options</h3>

      {/* Search Input Box */}
      <input className="searchInput"
        type="text"
        placeholder="Search (e.g., todos)..."
        value={searchTerm}
        onChange={searchHandler}
      />

      {/* Dynamic Results Display */}
      <ul className="search-results" style={{ listStyleType: 'none', padding: 0 }}>
        {filteredOptions.map((option, index) => {
          // Rule: Turn green ONLY if the string is exactly "todos"
          const isExactMatch = option.title.toLowerCase() === searchTerm;

          return (
            <li className="search-list"
              key={index}
            >
              <span className="search-span"
                style={{
                  backgroundColor: isExactMatch ? '#2ecc71' : '#e74c3c',
                  
                }}
              >
                {option.title}
              </span>

              {/* Conditional Indicator Badge */}
              <span className="search-indicator"
                style={{
                  backgroundColor: isExactMatch ? '#2ecc71' : '#e74c3c', // Green if true, Red if false
                }}
              >
                {isExactMatch ? 'Exact Match' : 'No Match'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
