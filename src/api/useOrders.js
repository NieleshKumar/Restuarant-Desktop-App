import { useState, useContext } from 'react'
import { Restaurant } from '../context'

export default function useOrders() {
  const [active, setActive] = useState(1)

  const { loading, error, data, refetch, networkStatus } = useContext(
    Restaurant.Context
  )

  // const jsonPlace = axios.get('https://jsonplaceholder.typicode.com/posts/1').then(
  //   res => console.log('res',res)
  // )

  // const data = fakeData.data


  const activeOrdersData =   data && data?.restaurantOrders
    ?.filter(order => order.orderStatus === 'PENDING')

  const processingOrdersData = data &&
    data?.restaurantOrders
      ?.filter(order =>
        ['ACCEPTED', 'ASSIGNED'].includes(
          order.orderStatus
        )
      )

  const deliveredOrdersData =
  data &&
    data?.restaurantOrders
      ?.filter(order => ['PICKED', 'DELIVERED', 'PREPARED', 'CANCELLED', "REFUNDED"].includes(order.orderStatus))

  const activeOrders =
    data &&
    activeOrdersData?.length
  const processingOrders =
    processingOrdersData?.length
  const deliveredOrders =
    deliveredOrdersData?.length




  return {
    loading,
    error,
    data,
    refetch,
    networkStatus,
    activeOrders,
    processingOrders,
    deliveredOrders,
    active,
    setActive,
    deliveredOrdersData,
    processingOrdersData,
    activeOrdersData
  }
}
