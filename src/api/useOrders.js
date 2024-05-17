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

  const activeOrders =
    data &&
    data?.restaurantOrders
    ?.filter(order => order.orderStatus === 'PENDING').length
  const processingOrders =
    data &&
    data?.restaurantOrders
    ?.filter(order =>
      ['ACCEPTED', 'ASSIGNED'].includes(
        order.orderStatus
      )
    )?.length
  const deliveredOrders =
    data &&
    data?.restaurantOrders
    ?.filter(order => ['PICKED', 'DELIVERED', 'PREPARED'].includes(order.orderStatus)).length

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
    setActive
  }
}
