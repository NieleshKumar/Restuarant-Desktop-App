import useApiClient from '../utilities/ApiConstants'
import { useContext, useState } from 'react'
import { Restaurant } from '../context'
import swal from 'sweetalert'

export default function useCancelOrder() {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const { ApiClient } = useApiClient()
  const { data,setData, refetch, networkStatus, showIncomingOrderModal, setShowIncomingOrderModal  } = useContext(
    Restaurant.Context
  )

  // const [mutateCancel, { loading, error }] = useMutation(
  //   gql`
  //     ${cancelOrder}
  //   `
  // )

  const mutateCancel = ({ variables: { _id, reason, order } }) => {
    setLoading(true)
    const cancelledAt = new Date()
    ApiClient.put('/orders/cancelOrder',{
      orderId:_id,
      reason
    }).then(res => {
      if(res.status !== 200){
        setError(res?.data?.error)
        swal("Cancellation failed", "Please try again later", "error")
      }else{
        let tempData = {...data}
        let orderIndex = -1
        tempData?.restaurantOrders?.forEach((element,idx) => {
          if(element?._id === _id){
            orderIndex = idx
            tempData.restaurantOrders[idx].orderStatus = "CANCELLED"
          }
        });
        if(orderIndex === -1){
          tempData?.restaurantOrders?.push({
            ...order,
            cancelledAt,
            orderStatus : "CANCELLED",
            preparationTime
          })
        }
        setData(tempData)
        setShowIncomingOrderModal(false)
        swal("Order cancelled", "Order has been successfully cancelled", "success")
      }
    } ).catch(err => {
      console.log({err})
      swal("Cancellation failed", "Please try again later", "error")
      setShowIncomingOrderModal(false)
      setError(err?.error)
    }).finally(() => setLoading(false))
  }

  const cancelOrderFunc = (order, reason) => {
    mutateCancel({ variables: { _id: order._id, reason, order } })
  }
  return { loading, error, cancelOrder: cancelOrderFunc }
}