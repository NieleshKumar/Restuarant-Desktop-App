
import { useContext, useState } from 'react'
import { Restaurant } from '../context'
// import messaging from '@react-native-firebase/messaging'
import useApiClient from './ApiClient'
import { messaging, vapidKey } from '../firebase'
import { getToken } from 'firebase/messaging'


export default function useAcceptOrder() {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const { data,setData, refetch, networkStatus,showIncomingOrderModal, setShowIncomingOrderModal } = useContext(
    Restaurant.Context
  )

  const { ApiClient } = useApiClient()


  const acceptOrderFunc = async (order, preparationTime, callback = () => {}) => {
    setLoading(true)
    let acceptedAt= new Date()

    let payload = {
      orderId: order?._id,
      acceptedAt,
      preparationTime,
      restFcm: await getToken(messaging,{vapidKey:vapidKey})
    }

    ApiClient.post('orders/acceptOrder',payload).then(res => {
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
        setShowIncomingOrderModal(false)
      }
    } ).catch(err => {
      console.log('err',err)
      setError(err?.error)
      callback(false)
      setShowIncomingOrderModal(false)
    }).finally(() => setLoading(false))
  }

  return { loading, error, acceptOrder: acceptOrderFunc }
}
