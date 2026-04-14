import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../Context/CoinContext'
import LineChart from '../components/LineChart'


const Coin = () => {
  const {coinId} = useParams()
  const { currency } = useContext(CoinContext)
  const [coinsData, setCoinsData] = useState()
  const [historicalData, setHistoricalData] = useState()

  const fetchHistoricalData = async () => {
      const options = {method: 'GET', headers: {'x-cg-demo-api-key': 'CG-TaVLqVt57adiP4kuaWvLkahW'}};

fetch(`/api/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name.toLowerCase()}&days=10&interval=daily`, options)
  .then(res => res.json())
  .then(res => setHistoricalData(res))
  .catch(err => console.error(err));
  }



  const fetchCoinData = async () => {
    
    const options = {method: 'GET', headers: {'x-cg-demo-api-key': 'CG-TaVLqVt57adiP4kuaWvLkahW'}};

fetch(`/api/api/v3/coins/${coinId}`, options)
  .then(res => res.json())
  .then(res => setCoinsData(res))
  .catch(err => console.error(err));


  }

  useEffect(() => {

    fetchCoinData()
    fetchHistoricalData()
  }, [currency, coinId])
  


if (coinsData && historicalData) {
  const currencyKey = currency.name.toLowerCase()
  
  return (
    <div className='coin px-5'>
      <div className="Coin-name flex flex-col items-center gap-5 mx-auto my-25 mb-[50px]">
        <img className='max-w-25' src={coinsData.image.large} alt="" />
        <p><b className='text-5xl font-medium'>{coinsData.name}({coinsData.symbol.toUpperCase()})</b></p>


      </div>

      <div className="coinChart max-w-[600px] h-[250px] m-auto">
        <LineChart historicalData={historicalData}/>
      </div>

      <div className="CoinInfo max-w-[600px] my-12.5 mx-auto flex flex-col [&_ul]:flex [&_ul]:justify-between [&_ul]:py-2.5 [&_ul]:border-b-1 [&_ul]:border-b-[#5f5d5f]  ">
        <ul>
          <li>Crypto Market Rank</li>
          <li>{coinsData.market_cap_rank}</li>
        </ul>
        <ul>
          <li>Current Price</li>
          <li>{currency.symbol}{coinsData.market_data.current_price[currencyKey].toLocaleString()}</li>
        </ul>
        <ul>
          <li>Market cap</li>
          <li>{currency.symbol}{coinsData.market_data.market_cap[currencyKey].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour high</li>
          <li>{currency.symbol}{coinsData.market_data.high_24h[currencyKey].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24 Hour low</li>
          <li>{currency.symbol}{coinsData.market_data.low_24h[currencyKey].toLocaleString()}</li>
        </ul>
      </div>


    </div>
  )
}else{
  return (
    <div className='spinner grid place-self-center min-h-[80vh]'>    
    <div className='spin w-[65px] shadow-[0_0_80px_0] shadow-white h-[65px] place-self-center border-5  border-[#bdbdbd] border-t-[#4500c6] rounded-full animate-spin' ></div>
    </div>
  )

}
}

export default Coin
