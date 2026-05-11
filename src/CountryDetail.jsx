import React from 'react'
import Header from './Header'
import leftArrow from './assets/arrow.png'
import pic from './assets/image.jpg'
import { Link, useNavigate, useParams } from 'react-router-dom'
import  data from './data.json'
import { Navigate } from 'react-router-dom'
import { ThemeContext } from "./ThemeContext";
import { useContext } from 'react'

function CountryDetail() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const name= useParams().name;
  const country = data.find((c) => c.name === name);
   if (!country) {
    return <h1>Country not found</h1>;
  }
  const flag=country.flag;
  const country_name=country.name;
  const native_name=country.nativeName;
  const population=country.population.toLocaleString('en-PK');
  const region=country.region;
  const subRegion=country.subregion;
  const capital=country.capital;
  const topLevelDomain=country.topLevelDomain;
const currencies = Object.values(country.currencies || {}).map(c => c.name).join(", ");
  const languages = country.languages?.map((lang) =>lang.name).join(", ");
  const navigate = useNavigate();

const handleClick = (b) => {
  const matchedCountry = data.find((c) =>
    c.alpha3Code === b
  );
  if (matchedCountry) {
    navigate(`/country/${matchedCountry.name}`);
  }
};

const borders=country.borders?.map((b,i)=>{
  return(
       <button className={` min-w-20 font-light text-sm  shadow-md rounded-xs ${darkMode
      ? "bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]"
      : "bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]"}`} key={i} onClick={() => handleClick(b)}>{b}</button>
)
});

  return (
    <>
    <div className='min-h-[calc(100vh-15vh)]'>
    <button className={`${darkMode?"text-[hsl(0,100%,100%)] bg-[hsl(209,23%,22%)]" :"text-[hsl(200,15%,8%)] bg-[hsl(0,100%,100%)]"} shadow-xl py-1 px-6 mx-5 md:mx-16 rounded-md mt-6 flex gap-2`}  onClick={() => navigate(-1)}><img className={`${darkMode?"invert":""} w-5`} src={leftArrow} alt="leftArrow" />Back</button>
  {/* Is sa Neechy jo div ha us ko remaining full height kasy du k scroll bar na ay  */}
    <div className={`${darkMode?"text-[hsl(0,100%,100%)]":"text-[hsl(200,15%,8%)]"} flex flex-col md:flex-row mx-8 mt-10 mb-2 md:justify-center md:gap-10 xl:gap-18`}>
        <div className='shrink-0 w-[350px] h-[350px] max-[416px]:w-[270px] max-[416px]:h-[270px] max-[416px]:mx-auto relative'><img className='w-full h-full' src={flag} alt="Country-img" /></div>
        <div className='mt-8 md:mt-0 lg:flex lg:flex-col lg:justify-around'>
            <h3 className='text-xl font-bold'>{country_name}</h3>
            <div className='mt-5 grid lg:grid-flow-col lg:grid-rows-5 lg:gap-x-20 lg:gap-y-1.5 gap-1.5 font-bold'>
                <p>Native Name:&nbsp;<span className='font-light'>{native_name}</span></p>
                <p>Population:&nbsp;<span className='font-light'>{population}</span></p>
                <p>Region:&nbsp;<span className='font-light'>{region}</span></p>
                <p>Sub Region:&nbsp;<span className='font-light'>{subRegion}</span></p>
                <p>Capital:&nbsp;<span className='font-light'>{capital}</span></p>
                <p className='mt-5 lg:mt-0'>Top Level Domain:&nbsp;<span className='font-light'>{
topLevelDomain
}</span></p>
                <p>Currencies:&nbsp;<span className='font-light'>{currencies}</span></p>
                <p>Languages:&nbsp;<span className='font-light'>{languages}</span></p>
            </div>
            <div>
{borders && (<div className='pb-3'>
<p className='flex flex flex-wrap gap-2'><b>Border Countries:</b>&nbsp;&nbsp;{borders}</p></div>)}            
  
            </div>
        </div>
    </div>  
    </div>
    {/* <h2 className='text-white'>jkjsds</h2> */}
      </> 
    )
}

export default CountryDetail