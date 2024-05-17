import { useContext, useState } from "react"
import useApiClient from "../utilities/ApiConstants"
import { AuthContext, Business } from "../context"
import { useAuthContext } from "../context/auth"

export default function useBusinessInsightApi() {


    const {
        businessInsights,
        setBusinessInsights,
        businessDataLoading : loading,
        setBusinessDataLoading : setLoading
    } = useContext( Business.Context )
    const { logout, userData, setUserData } = useAuthContext()

    const {ApiClient} = useApiClient()

  

    const getBusinessData = () => {
        let restaurantId = userData?.restaurantLogin?.restaurantId
      setLoading(true)
      return new Promise(async(resolve, reject) => { 
          ApiClient.get(`/business/insights/${restaurantId}`)
          .then(res => {
            setBusinessInsights(res?.data)
            setLoading(false)
            if(res?.status === 200){
              resolve(true)
            }else {
              reject(false)
            }
          }).catch(err =>{
            console.log((err))
            setLoading(false)
            reject(false)

          })
       })
    }

    return{
        getBusinessData
    }

}