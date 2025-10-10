import React, { useContext, useEffect, useState } from 'react'
import secureLocalStorage from "react-secure-storage"

// import { ApiClient } from '../../utilities/ApiConstants'
import AuthContext, { useAuthContext } from './auth'
import { isEqual } from 'lodash'
import { BASE_USER_DATA } from '../utilities/constants'
import useApiClient, { BAD_REQUEST } from '../api/ApiClient'
import swal from 'sweetalert'
import { generateFakeOrders } from '../utilities/commonUtilities'

const Context = React.createContext({})
const Provider = props => {
  const { logout, userData, setUserData, updateUser, fcmToken, isAppReady } = useAuthContext()
  const {ApiClient}  = useApiClient()
  const intialUserData = {...BASE_USER_DATA, ...userData?.restaurantLogin}
  const [editedUserData, setEditedUserData] = useState({...BASE_USER_DATA, ...userData?.restaurantLogin})
  const [userEdited, setUserEdited] = useState(false)
  const [savingUser, setSavingUser] = useState(false)
 
  const [printer, setPrinter] = useState()
  const [notificationToken, setNotificationToken] = useState()
  const [selectedRestaurant, setSelectedRestaurant] = useState(0)
  
  const online = userData?.restaurantLogin?.isAvailable
  const [autoAccept, setAutoAccept] = useState(false)
  const [autoAcceptTime, setAutoAcceptTime] = useState(20)
  const [rushHour, setRushHour] = useState(userData?.restaurantLogin?.rushHour)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pendingOrders, setPendingOrders] = useState([])
  const [bankInfoUpdated, setBankInfoUpdated] = useState(false)
  const [reportIssue, setReportIssue] = useState(null)
  let restaurantId = userData?.restaurantLogin?.restaurantId
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showIncomingOrderModal, setShowIncomingOrderModal] = useState(false)
  const [showAcceptOrderModal, setShowAcceptOrderModal] = useState(false)
  const [showAutoAcceptModal, setShowAutoAcceptModal] = useState(false)
    const [showRejectModal, setShowRejectModal] = useState(false)
    const [showRefundModal, setShowRefundModal] = useState(false)
    const [cookingIndex, setCookingIndex] = useState(null)
    const [rejectIndex, setRejectIndex] = useState(null)
    const [refundIndex, setRefundIndex] = useState(null)
    const [refundAmount, setRefundAmount] = useState(null)
    const [chatMessages, setChatMessages] = useState({})
    const [printerConnected, setPrinterConnected] = useState(false)
    const successAudio = new Audio("./IncomingOrder.mp3");

  useEffect(() => {
    setUserEdited(!isEqual(intialUserData,editedUserData))
      
  },[editedUserData])

  useEffect(() => {
    ;(async () => {
      const printerStr = await secureLocalStorage.getItem('printer')
      if (printerStr) setPrinter(JSON.parse(printerStr))
    })()
  }, [])
  const {
    // loading,
    // error,
    // data,
    subscribeToMore,
    // refetch,
    networkStatus
  } = {
    // loading: null,
    // error: null,
    // data: fakeData?.data,
    subscribeToMore: null,
    // refetch: null,
    networkStatus: null
  }
  // useQuery(
  //   gql`
  //     ${orders}
  //   `,
  //   { fetchPolicy: 'network-only', pollInterval: 15000, onError }
  // )

  const fetchOrders = async () => {
    if(!isAppReady){
      return
    }
    // setData({restaurantOrders : generateFakeOrders()})
    // let lastFetch = secureLocalStorage.getItem('lastFetchOrder')
    // console.log({lastFetch})
    // if(lastFetch && new Date().valueOf() - parseInt(lastFetch) < 5 * 1000){
    //   return
    // }
    // secureLocalStorage.setItem('lastFetchOrder',new Date().valueOf())
    setLoading(true)
    if(!restaurantId){
      try {
        restaurantId = await secureLocalStorage.getItem('restaurantId')
      } catch (error) {
      }
    }

    if(!restaurantId && userData){
      console.log(77)
      logout()
    } else{
      try{
        ApiClient.get(`orders/restaurantOrders/${restaurantId}`)
        .then(res =>{

           setData(res?.data)
          })
        .catch(err => {
          // Alert("Failed to get orders")
          // setError(err?.message)
          if(err?.code === BAD_REQUEST){
            logout()
          }
          console.log('err',err)
          // console.log(JSON.parse(JSON.stringify(err)))
        })
        .finally(() => {
          setLoading(false)
        })
      }catch(error){
        console.log(error)
      }
    }
  }

  const fetchOrderInfo = async (orderId) => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
      ApiClient.get(`/orders/orderInfo/${orderId}`)
      .then(res => {
        setLoading(false)
        resolve(res?.data)
      }).catch(err => {
        setLoading(false)
        reject(false)
      })
     })
  }

  const updateUserInfo = () => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
      ApiClient.post('/businessAuth/updateInfo', {
        restId: restaurantId,
        data: editedUserData
      }).then(async res => {
        let tempUser = {...userData}
        tempUser.restaurantLogin = editedUserData
        updateUser(tempUser)
        setLoading(false)
        resolve(res)
      }).catch(err => {
        setLoading(false)
        reject(false)
      })
     })
  }

  const saveReportedIssue = () => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
      ApiClient.post('/reportIssue', {
        userInfo: userData,
        appType: 'restaunrant',
        reportIssue,
        timeStamp: new Date().valueOf()
        
      }).then(res => {
        setLoading(false)
        resolve(res)
      }).catch(err => {
        setLoading(false)
        reject(false)
      })
     })
  }

  const getOrderInfo = async (orderId) => {
    setLoading(true)
    return new Promise((resolve, reject) => {
      ApiClient.get(`orders/orderInfo/${orderId}`)
      .then(res => {
        resolve(res?.data?.order)
        setLoading(false)
      }).catch(err => {
        reject(err)
        setLoading(false)
      })
    })
  }


  useEffect(() => {
    if(userData){
      fetchOrders()
    }
  },[userData])

  function onError(error) {
    console.log(JSON.stringify(error))
  }
  let unsubscribe = null
  useEffect(() => {
    return () => {
      unsubscribe && unsubscribe()
    }
  }, [])

  useEffect(() => {
    // subscribeToMoreOrders()
  }, [])

  useEffect(() => {
    async function GetToken() {
      const result = await secureLocalStorage.getItem('notification-token')
      if (result) {
        setNotificationToken(JSON.parse(result))
      } else {
        setNotificationToken(null)
      }
    }
    GetToken()
  }, [])


  const backgroundColor = () => {
    if (rushHour && online) {
      return null
    } else if (online) {
      return null
    } else {
      return 'black'
    }
    // const k = fakeData
  }

  const updateOnline = (value) => {
    if (!value) {
      setRushHour(false)
      
    }
    ApiClient.put(`business/availability`,{
      restId : restaurantId,
      isAvailable: value,
      rushHour: false
    }).then(res => { 
      let tempUser = {...userData}
      tempUser['restaurantLogin']['isAvailable'] = value
      setUserData(tempUser)
      secureLocalStorage.setItem('userData', JSON.stringify(tempUser))
      swal( `You are ${value ? "ONLINE" : "OFFLINE"} now`, {
        icon: "success",
        });
      // console.log('res',res.data)
    })
    .catch(err => console.log('err1',err?.message))

    // setOnline(value)
  }

  const changeViewOnlyMode = async (viewOnly) => {
    let route = viewOnly
    ApiClient.put(`business/${route}`,{
      restId : restaurantId,
      fcmToken: fcmToken,
      viewOnly
    }).then(res => {
      let tempUser = {...userData}
      let currentTokens = [...(tempUser?.restaurantLogin?.fcmToken ?? [])]
      let newTokens = route === 'silentMode' ? currentTokens?.filter(token => token !== fcmToken) : [...currentTokens, fcmToken]
      newTokens = Array.from(new Set(newTokens))
      tempUser['restaurantLogin']['fcmToken'] = newTokens
      setUserData(tempUser)
      secureLocalStorage.setItem('userData', JSON.stringify(tempUser))
      swal(`You are now in ${route === 'silentMode' ? 'Silent Mode' : 'Live Mode'}`,{icon: 'success'})
      return true
    }).catch(err => {
      console.log(err)
      return false
    })
  }

  const updateRuhsHour = async (value) => {
    // if(online){
      console.log({rushHour})
      ApiClient.put(`business/availability`,{
        restId: restaurantId,
        isAvailable: online,
        rushHour: value
      }).then(res => { setRushHour(value)})
      .catch(err => console.log('err2',err?.response  ))
    // }
  }

  const verifyAccountOTP = (otp) => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
      ApiClient.post('/business/verifyAccountOTP',{restaurantId, otp})
      .then(res => {
        setLoading(false)
        resolve(true)
      }).catch(err => {
        setLoading(false)
        reject(false)

      })
     })
  }
  return (
    <Context.Provider
      value={{
        loading,
        error,
        data,
        setData,
        refetch:  fetchOrders,
        networkStatus,
        printer,
        setPrinter,
        notificationToken,
        online,
        // setOnline,
        rushHour,
        setRushHour,
        backgroundColor,
        updateOnline,
        updateRuhsHour,
        pendingOrders,
        setPendingOrders,
        selectedRestaurant,
        setSelectedRestaurant,
        editedUserData,
        setEditedUserData,
        userEdited,
        setUserEdited,
        savingUser,
        setSavingUser,
        bankInfoUpdated,
        setBankInfoUpdated,
        updateUserInfo,
        verifyAccountOTP,
        reportIssue,
        setReportIssue,
        saveReportedIssue,
        selectedOrder,
        setSelectedOrder,
        showIncomingOrderModal,
        setShowIncomingOrderModal,
        showRejectModal,
        setShowRejectModal,
        showRefundModal,
        setShowRefundModal,
        cookingIndex,
        setCookingIndex,
        rejectIndex,
        setRejectIndex,
        refundIndex,
        setRefundIndex,
        refundAmount,
        setRefundAmount,
        showAcceptOrderModal,
        setShowAcceptOrderModal,
        changeViewOnlyMode,
        chatMessages,
        setChatMessages,
        fetchOrderInfo,
        getOrderInfo,
        autoAccept,
        setAutoAccept,
        autoAcceptTime,
        setAutoAcceptTime,
        showAutoAcceptModal,
        setShowAutoAcceptModal,
        printerConnected,
        setPrinterConnected,
        successAudio
      }}>
      {props.children}
    </Context.Provider>
  )
}
export const useRestaurantContext = () => useContext(Context)
export default { Context, Provider }
