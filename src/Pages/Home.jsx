import React, { useEffect, useState, useContext } from 'react'
import { CoinContext } from '../Context/CoinContext'
import { Link } from 'react-router-dom'

const Home = () => {

   const { allcoins, currency } = useContext(CoinContext)
   const [displayCoin, setDisplayCoin] = useState([])
    const [input, setinput] = useState('')
    const phrases = [
      'Crypto Marketplace',
      'Crypto Trading Hub',
      'Digital Asset Bazaar',
      'Blockchain Exchange'
    ]
    const [typedText, setTypedText] = useState('')
    const [phraseIndex, setPhraseIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)
    useEffect(() => {
        setDisplayCoin(allcoins)

    }, [allcoins])
    

    const searchHandler = async (e)=>{
      console.log("sdadasd")
      e.preventDefault()
      const coins =   await allcoins.filter((item)=>{
      return  item.name.toLowerCase().includes(input.toLowerCase())
        })
        setDisplayCoin(coins)
    }

    const inputHandler = (event) => { 
        setinput(event.target.value)
        if (event.target.value === '') {
            setDisplayCoin(allcoins)
        }
    }

    useEffect(() => {
      const current = phrases[phraseIndex]
      const speed = isDeleting ? 50 : 110
      const pauseAfterType = 2000
      const pauseAfterDelete = 200

      const timer = setTimeout(() => {
        if (!isDeleting) {
          const next = current.slice(0, typedText.length + 1)
          setTypedText(next)
          if (next === current) {
            setTimeout(() => setIsDeleting(true), pauseAfterType)
          }
        } else {
          const next = current.slice(0, typedText.length - 1)
          setTypedText(next)
          if (next.length === 0) {
            setIsDeleting(false)
            setPhraseIndex((prev) => (prev + 1) % phrases.length)
          }
        }
      }, isDeleting && typedText.length === 0 ? pauseAfterDelete : speed)

      return () => clearTimeout(timer)
    }, [typedText, isDeleting, phraseIndex])
    




  return (
    <div  className='Home px-2.5 pb-25 '>
    
        <div className='hero max-w-[600px] my-20 mx-auto flex flex-col items-center text-center gap-7.5'>
            <h1 className='font-bold text-[max(4vw,36px)]'>
              Largest <br />
              <span className='typing-text'>{typedText}</span>
              <span className='typing-cursor' />
            </h1>
            <p className='w-3/4 text-[#e3e3e3] leading-[1.5]'>Welcome to the world's largest cryptocurrency Marketplace. Sign Up to explore more about Cryptos. </p>
            <form  onSubmit={searchHandler} className='p-2 w-[80%]  bg-white rounded-[5px] text-xl flex justify-between items-center gap-2.5'>
             
             
                <input onChange={inputHandler} list='coinlist' required value={input} type="text" className='flex-1 max-[500px]:w-25 text-black outline-none border-none pl-2.5'  placeholder='Search Crypto'/>

                <datalist id='coinlist'>
                  {Array.isArray(allcoins) ? allcoins.map((item, index)=>(<option key={index} value={item.name}/>)) : null}
                </datalist>

                <button className='bg-[#7927ff] text-[16px] py-2.5 px-7.5 cursor-pointer rounded-[5px]' type='submit'>Search</button>
            </form>
        </div>
    <div className="crypto-table max-w-[800px] m-auto ">
      <div className="table-layout max-[500px]:text-[13px]  grid ">
        <p>#</p>
        <p>Coins</p>
        <p>Price</p>
        <p className='text-center'>24H change</p>
        <p className='market-cap max-[768px]:hidden text-right '>Market Cap</p>
      </div>

      {
        displayCoin.slice(0, 10).map((item, index) => (
          <Link to={`/coin/${item.id}`}  className='table-layout max-[500px]:text-[13px] grid' key={index}>
            <p>{item.market_cap_rank}</p>
            <div className='flex items-center gap-2.5' >
              <img src={item.image} className='w-[35px] max-[500px]:w-[25px]' alt="" />
              <p>{item.name + '-' + item.symbol}</p>
            </div>
            <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
            <p className={item.price_change_percentage_24h>0? 'items-center text-[#00D515]':'items-center text-[#ff4646]'}>
              {Math.floor(item.price_change_percentage_24h*100)/100}</p>
            <p className='market-cap max-[768px]:hidden'>{currency.symbol}{item.market_cap.toLocaleString()}</p>
          </Link>
        ))
      }
    </div>

    </div>
  )
}

export default Home
