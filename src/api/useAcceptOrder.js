
import { useContext, useState } from 'react'
import { Restaurant } from '../context'
// import messaging from '@react-native-firebase/messaging'
import useApiClient from './ApiClient'

// to do firebase
const messaging = null

export default function useAcceptOrder() {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const { data,setData, refetch, networkStatus } = useContext(
    Restaurant.Context
  )

  const { ApiClient } = useApiClient()


  const acceptOrderFunc = async (order, preparationTime, callback = () => {}) => {
    setLoading(true)
    let acceptedAt= new Date()

    ApiClient.put('orders/acceptOrder',{
      orderId: order?._id,
      acceptedAt,
      preparationTime,
      // restFcm: await messaging().getToken()
      restFcm: null
    }).then(res => {
      if(res.status !== 200){
        setError(res?.data?.error)
        callback(false)
      }else{
        let tempData = {...data}
        let orderIndex = -1
        tempData?.restaurantOrders?.forEach((element,idx) => {
          if(element?._id === order?._id){
            orderIndex = idx
            tempData.restaurantOrders[idx].orderStatus = "ACCEPTED"
          }
        });
        if(orderIndex === -1){
          tempData?.restaurantOrders?.push({
            ...order,
            acceptedAt,
            orderStatus : "ACCEPTED",
            preparationTime
          })
        }
        setData(tempData)
        callback(true)
      }
    } ).catch(err => {
      console.log('err',err)
      setError(err?.error)
      callback(false)
    }).finally(() => setLoading(false))
  }

  return { loading, error, acceptOrder: acceptOrderFunc }
}
