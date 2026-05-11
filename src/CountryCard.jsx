import React from 'react'
import image from './assets/image.jpg'
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function CountryCard({country,onClick}) {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`w-[280px] md:w-[230px] h-[350px] md:max-h-[305px] mx-auto shadow-md rounded-md  ${darkMode?"bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]":"bg-[hsl(0,0%,99%)] text-[hsl(200,15%,8%)]"} `}onClick={onClick}> 
        <div className='w-full h-[50%]'>
            <img className='w-full h-full object-cover' src={country.flag} alt="CountryImage" />
            </div>
        <div className='pl-6 w-full h-[50%] top-[50%]  w-full'>
            <p className='py-5 font-extrabold text-md leading-tight line-clamp-2'><span>{country ? country.name : "Country"}</span></p>
            <p className='font-bold'>Population:<span className='pl-1 font-normal'>{country? country.population.toLocaleString('en-PK'):'----'}</span></p>
            <p className='font-bold'>Capital:<span className='pl-1 font-normal'>{country? country.capital:'----'}</span></p>
            <p className='font-bold'>Region:<span className='pl-1 font-normal'>{country? country.region:'----'}</span></p>
        </div>
    </div>
  )
}

export default CountryCard
