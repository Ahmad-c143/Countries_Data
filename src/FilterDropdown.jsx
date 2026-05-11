import downArrow from './assets/downArrow.png'
import { useState } from 'react'
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function FilterDropdown({setRegion}) {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
    const [open, setOpen] = useState(false)
    const toggleDropdown=()=>{
        setOpen(!open)
    }
  return (
  <>
  <div className={`relative flex shadow-md p-4 md:p-3 w-[250px] md:w-[180px] rounded-md justify-between items-center mt-8 ${darkMode
      ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
      : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]"}`} onClick={toggleDropdown}>
  <button>Filter by Region</button><img className={`w-4 h-4 ${darkMode?"invert":""}`} src={downArrow} alt="downSybmol" />
  {open&&(<div className={`w-[250px] absolute top-17 rounded-md left-0 shadow ${darkMode
      ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
      : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]"}`}>
    <div className='pt-3 font-medium pl-6' onClick={(e) => {
    setRegion('All');
        e.stopPropagation();
  }}>All</div>
    <div className='pt-1 font-medium pl-6' onClick={(e) => {
    setRegion('Africa');
    e.stopPropagation();
setOpen(false);
  }}>Africa</div>
    <div className='pt-1 font-medium pl-6' onClick={(e) => {
    setRegion('Americas');
    e.stopPropagation();
setOpen(false);
  }}>America</div>
    <div className='pt-1 font-medium pl-6' onClick={(e) => {
    setRegion('Asia');
    e.stopPropagation();
setOpen(false);
  }}>Asia</div>
    <div className='pt-1 font-medium pl-6' onClick={(e) => {
    setRegion('Europe');
    e.stopPropagation();
setOpen(false);
  }}>Europe</div>
    <div className='pt-1 pb-3 font-medium pl-6' onClick={(e) => {
    setRegion('Oceania');
    e.stopPropagation();
setOpen(false);
  }}>Oceania</div>
  </div>
  )
}
  </div>
  </>
  )
}

export default FilterDropdown 