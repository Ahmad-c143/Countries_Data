import SearchBar from './SearchBar'
import FilterDropdown from './FilterDropdown'
import { useState } from 'react'

function FilterSection({setQuery,setRegion}) {
  return (
    <>
    <div className='md:flex md:justify-between px-4 md:px-10'>
    <SearchBar setQuery={setQuery}/>
    <FilterDropdown setRegion={setRegion}/>
    </div> 
    </>
  )
}
export default FilterSection