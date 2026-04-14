import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext()

const CoinContextProvider = (props) => {

    const [allcoins, setAllcoins] = useState([])
    const [currency, setCurrency] = useState({
        name: 'USD',
        symbol: '$'
    })
    const fetchAllCoin = async () => {
        const options = { method: 'GET' };

        fetch(`/api/api/v3/coins/markets?vs_currency=${currency.name.toLowerCase()}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h`, options)
            .then(res => res.json())
            .then(res => {
                if (Array.isArray(res)) {
                    setAllcoins(res)
                } else {
                    console.error('CoinGecko error:', res)
                    setAllcoins([])
                }
            })
            .catch(err => {
                console.error(err)
                setAllcoins([])
            });

    }

    useEffect(() => {

        fetchAllCoin()

    }, [currency])
    

    const contextValue = {
        allcoins, currency, setCurrency
    }


    return (
        <CoinContext.Provider value={contextValue}>

            {props.children}

        </CoinContext.Provider>
    )

}

export default CoinContextProvider
