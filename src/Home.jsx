import FilterSection from './FilterSection'
import CountriesContainer from './CountriesContainer'
import SearchBar from './SearchBar'
import { useState } from 'react';

function Home() {
  const [query , setQuery]= useState("");
  const [region , setRegion]= useState("All")
  
  return (
    <>
    <FilterSection setQuery={setQuery} setRegion={setRegion}/>
    <CountriesContainer query={query} region={region}/>
    </>
  )
}
export default Home