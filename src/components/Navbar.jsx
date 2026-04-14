import React, { useContext, useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import sid_icon from '../assets/arrow_icon.png'
import { CoinContext } from '../Context/CoinContext'
import { Link } from 'react-router-dom'
const Navbar = () => {

    const { setCurrency } = useContext(CoinContext)
    const [isSticky, setIsSticky] = useState(false)

    useEffect(() => {
      const onScroll = () => {
        setIsSticky(window.scrollY > 10)
      }
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const currencyHandler = (e) => {
       switch (e.target.value) {

           case 'usd': {
               setCurrency({ name: "USD", symbol: "$" });
               break;
        }
        case 'eur': {
            setCurrency({ name: "EUR", symbol: "\u20AC" });
            break;
        }
        case 'pkr': {
            setCurrency({ name: "PKR", symbol: "\u20A8" });
            break;
        }
        default: {
            setCurrency({ name: "USD", symbol: "$" });
            break;
     }
    }
    }


  return (
    <div className={`Navbar ${isSticky ? 'is-sticky' : ''} max-[768px]:py-5  max-[768px]:px-[5%] max-[900px]:py-5  max-[900px]:px-[8%] flex items-center justify-between  py-5 px-[10%] text-[#ddd] border-b-2 border-[#3c3c3c]`}>
      <Link to={'/'}>
       <img src={logo} alt="" className='max-w-[12vw]' />
      </Link> 
        <ul className='flex max-[768px]:hidden gap-10 [&_li]:cursor-pointer'>
           <Link to={'/'}>
            <li>Home</li>
           </Link>
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
        <div className='nav-right flex items-center gap-3'>
            <select onChange={currencyHandler} className='py-[5px] px-2 rounded-md border-white border-2 bg-transparent text-white [&_option]:text-white [&_option]:bg-[#09005c]' >
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
                <option value="pkr">PKR</option>
            </select>
                <button className=' max-[900px]:gap-2  max-[900px]:py-2 px-4.5 text-sm flex items-center gap-2.5 py-2.5 px-[25px] rounded-[20px] text-[15px] font-medium text-[#393939] cursor-pointer bg-white  border-none'>Sign Up <img className='w-[13px] max-[768px]:w-3' src={sid_icon} alt="" /></button>
        </div>
    </div>
  )
}

export default Navbar
