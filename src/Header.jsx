import moonIcon from './assets/moon.svg'
import sunIcon from './assets/sun.svg'
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
function Header() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
   <header
  className={`flex justify-between px-[3%] items-center h-[15vh] md:h-[10vh] shadow-xs ${
    darkMode
      ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
      : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]"
  }`}
>
        <div className="font-bold text-xl">Where in the world?</div>
      <div className='flex flex-row items-center gap-1'> <div><img
  className={`w-5`} src={darkMode?sunIcon:moonIcon}
/></div><div className='text-md font-semibold' onClick={toggleTheme}>{darkMode?"Light Mode":"Dark Mode"}</div></div>
    </header>
  )
}
export default Header