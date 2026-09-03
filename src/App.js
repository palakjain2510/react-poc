import React from 'react';
import Search from './Search';
import Counter from './Counter';
import FetchAPI from './FetchAPI';
import Pagination from './Pagination.js'
import ArrayState from './ArrayState'
import './style.css';

export default function App() {
  
  return (
    <div>
      <Search />
      <ArrayState />
      <Counter />
      <FetchAPI/>
      <Pagination/>
    </div>
  );
}
