import Header from './Header'
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function App() {
    const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <>
    <div className={darkMode ? "bg-[hsl(207,26%,17%)]" : "bg-[hsl(0,0%,99%)]"}>
      <Header/>
    <Outlet/>
    </div>
    </>
  )
}
export default App

