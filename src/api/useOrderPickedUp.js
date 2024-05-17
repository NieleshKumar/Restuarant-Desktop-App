
import useApiClient from '../utilities/ApiConstants'
import { useContext, useState } from 'react'
import { Restaurant } from '../context'

export default function useOrderPickedUp() {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const { ApiClient }  = useApiClient()
  const { data,setData, refetch, networkStatus } = useContext(
    Restaurant.Context
  )

  const mutatePickedUp = ({ variables: { _id, order } }) => {
    setLoading(true)
    const pickedAt = new Date()
    ApiClient.put('/orders/orderPickedUp',{
      orderId : _id
    }).then(res => {
      if(res.status !== 200){
        setError(res?.data?.error)
      }else{
        let tempData = {...data}
        let orderIndex = -1
        tempData?.restaurantOrders?.forEach((element,idx) => {
          if(element?._id === _id){
            orderIndex = idx
            tempData.restaurantOrders[idx].orderStatus = "PICKED"
          }
        });
        if(orderIndex === -1){
          tempData?.restaurantOrders?.push({
            ...order,
            pickedAt,
            orderStatus : "PICKED",
          })
        }
        setData(tempData)
      }
    } ).catch(err => {
      setError(err?.error)
    }).finally(() => setLoading(false))
  }

  const pickedUpOrderFunc = (order)=> {
    mutatePickedUp({ variables: { _id: order?._id, order } })
  }

  return { loading, error, pickedUp: pickedUpOrderFunc }
}
