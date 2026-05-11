import data from './data.json';
import CountryCard from './CountryCard';
import CountryDetail from './CountryDetail';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function CountriesContainer({query,region}){
    // const { darkMode, toggleTheme } = useContext(ThemeContext);
  // console.log(query);
  const filteredCountries = data.filter((country) => {
  const matchesSearch = country.name
    .toLowerCase()
    .includes(query.toLowerCase());

  const matchesRegion =
    region === "All" || country.region.toLowerCase() === region.toLowerCase();

  return matchesSearch && matchesRegion;
});
  const navigate = useNavigate();
  const handleClick = (country) => {
        navigate(`/country/${country.name}`);
        console.log(country);
  };
  return (
    <>
     <div className='md:min-h-[calc(100vh-14.4vh)]'>
<div className='mt-8 px-4 md:px-10 grid gap-6 
[grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]
md:[grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]'>
       {filteredCountries.map((country,index) => {
       return <CountryCard onClick={() => handleClick(country)} key={index}  country={country}/>
      })}
     </div>
      </div>
    </>
  )
}

export default CountriesContainer;