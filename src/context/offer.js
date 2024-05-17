import React, { useContext, useEffect, useState } from "react"
// import { BASE_PROMO_INSIGHTS, INITIAL_OFFER } from "../../utilities/constants"
import { useMenuContext } from "./menu"
import { AuthContext } from "../context";
import { BASE_PROMO_INSIGHTS, INITIAL_OFFER } from "../utilities/constants";
import { useAuthContext } from "./auth";

const getLivePromos = (userData) => {
  // console.log(userData?.restaurantLogin?.promo)
  return userData?.restaurantLogin?.promo?.map(pro => pro?.data?.promoIndex)
}

const Context = React.createContext({})
const Provider = props => {
  const { userData, setUserData } = useAuthContext()
    const [offerData, setOfferData] = useState(INITIAL_OFFER)
    const [loading, setLoading] = useState(false)
    const { menu = [], setMenu, simpleMenu } = useMenuContext()
    const [offerMenu, setOfferMenu] = useState([])
    const [promosLive, setPromosLive] = useState(getLivePromos(userData)) 
    const [promoInsights, setPromoInsights] = useState([BASE_PROMO_INSIGHTS])
    

    const updateOfferMenu = () => {

      let tempOfferMenu = []
      menu?.forEach(category => {
        let tempCategory = {
          fullCategory: false,
          id: category?.id,
          items : category?.items?.map(item => {return {id: item?.id, offer : false}})
        }
        tempOfferMenu.push(tempCategory)
      });
      setOfferMenu(tempOfferMenu)
    }

    useEffect(() => {
      updateOfferMenu()
    },[menu])

    

    useEffect(() => {
      setPromosLive(getLivePromos(userData))
    },[userData])


    return (
        <Context.Provider
          value={{
            offerData,
            setOfferData,
            loading,
            setLoading,
            offerMenu,
            setOfferMenu,
            promosLive,
            setPromosLive,
            promoInsights,
            setPromoInsights,
            updateOfferMenu
          }}
          >
            {props.children}
          </Context.Provider>
    )
}

export const useOfferContext = () => useContext(Context)
export default { Context, Provider }