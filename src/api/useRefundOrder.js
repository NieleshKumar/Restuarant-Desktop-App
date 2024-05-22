
import { useContext, useState } from 'react'
import useApiClient from '../utilities/ApiConstants'
import { Restaurant } from '../context'
import { getToken } from 'firebase/messaging'
import { messaging, vapidKey } from '../firebase'


export default function useRefundOrder() {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const { data,setData, refetch, networkStatus } = useContext(
    Restaurant.Context
  )

  const { ApiClient } = useApiClient()


  const refundOrderFunc = async (order, value, type) => {
    setLoading(true)
    return new Promise(async(resolve, reject) => { 
        
        let refundedAt = new Date()
    
        ApiClient.put('orders/refundOrder',{
          orderId: order?._id,
          refundedAt,
          type,
          value,
          restFcm: await getToken(messaging,{vapidKey:vapidKey})
        }).then(res => {
          if(res.status !== 200){
            setError(res?.data?.error)
            resolve(false)
          }else{
            let tempData = {...data}
            let orderIndex = -1
            tempData?.restaurantOrders?.forEach((element,idx) => {
              if(element?._id === order?._id){
                orderIndex = idx
                tempData.restaurantOrders[idx].orderStatus = "REFUNDED"
              }
            });
            if(orderIndex === -1){
              tempData?.restaurantOrders?.push({
                ...order,
                refundedAt,
                orderStatus : "REFUNDED",
                preparationTime
              })
            }
            setData(tempData)
            resolve(true)
          }
        } ).catch(err => {
          console.log('err',err)
          resolve(false)
          setError(err?.error)
        }).finally(() => setLoading(false))
     })
  }

  return { loading, error, refundOrder: refundOrderFunc }
}
