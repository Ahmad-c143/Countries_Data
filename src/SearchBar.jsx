import React, { useState } from 'react'
import searchIcon from './assets/i.svg'
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

  function SearchBar ({setQuery}){
    const { darkMode, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`shadow-sm flex pl-8 p-3 md:p-3 rounded-md mt-8 md:w-sm ${darkMode
      ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
      : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]"}`}>
      <img className={`w-[40px] ${darkMode ? "invert" : ""}`} src={searchIcon} alt="" />
      <input className={`pl-6 outline-none w-full font-bold opacity-75 ${darkMode?"placeholder-[hsl(0,100%,100%)]":"placeholder-[hsl(200,15%,8%)]"}`}   
      onChange={(e) => setQuery(e.target.value)}
 type="text" placeholder='Search for a country...'/></div>
  )
}
export default SearchBar