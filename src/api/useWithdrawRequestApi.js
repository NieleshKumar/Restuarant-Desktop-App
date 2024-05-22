import { useContext, useEffect, useState } from "react"
import { Dimensions } from "react-native"
import useApiClient from "../utilities/ApiConstants"
import { AuthContext } from "../context"
import secureLocalStorage from "react-secure-storage"
import { useAuthContext } from "../context/auth"

export const useWithdrawRequestApi = () => {
    const { logout, userData, setUserData } = useAuthContext()
    const [error, setError] = useState(false)
    const [amount, setAmount] = useState(0)
    const [requestSent, setRequestSent] = useState(false)
    const { height } = Dimensions.get('window')
    // const { dataProfile, setDataProfile } = useContext(useRestaurantContext)
    const [loadingWithdraw, setLoadingWithdraw] = useState(false)
    const [withdrawRequestError, setWithdrawRequestError] = useState(false)
    const { ApiClient } = useApiClient()
  
  
  
    const withdrawMoney = async () => {

        try {
            
            let payload = {
              id : userData?._id,
              amount
            }
            setLoadingWithdraw(true)
            return new Promise((resolve, reject) => { 
                ApiClient.post('/business/withdrawMoneyRequest',payload)
                .then(res => {
                    if(res.status === 200 ){
                        setWithdrawRequestError(null)
                        setLoadingWithdraw(false)
                        // console.log('success')
                        onCompleted()
                        resolve(true)
                    }else{
                        setLoadingWithdraw(false)
                        setWithdrawRequestError(res.data)
                        setError(res?.data?.message ??"Something went wrong. please try later")
                        resolve(false)
                    }
                }).catch(err => {
                  setLoadingWithdraw(false)
                  setError(err?.response?.data?.message ?? "Something went wrong. please try later")
                  reject(err)
                })
             })
        } catch (error) {
            console.log(error)
        }
  
    }
  
  
    useEffect(() => {
      if (withdrawRequestError) {
        setError(withdrawRequestError.message)
      }
    }, [withdrawRequestError])
    function validateForm() {
      let result = true
      setError('')
  
      if (!amount) {
        setError('Amount is required!')
        result = false
      } else if (amount < MIN_WITHDRAW_AMOUNT) {
        setError(`Amount must be grater than ${MIN_WITHDRAW_AMOUNT}!`)
        result = false
      } else if (amount > userData?.balance) {
        setError('Withdraw amount must be less than or equal to wallet amount!')
        result = false
      }
      return result
    }
  
    async function onCompleted() {
      try {
        
        let newBalance = (userData?.restaurantLogin?.balance ?? 0) - amount
        // setDataProfile( {...dataProfile, balance : newBalance})
        let tempData ={...userData}
        tempData.restaurantLogin.balance = newBalance
        setUserData({...tempData})
        await secureLocalStorage.setItem('userData', JSON.stringify(tempData))
      } catch (error) {
        console.log(error)
      }
    }
  
    function onError(error) {
      console.log('error onError', error)
     
      swal("Failed to process", "Please try again later", "error")
    }
  
    function onSubmit() {
        try {
            
            if (validateForm()) {
                withdrawMoney().then(res => setLoadingWithdraw(false)).catch(err => console.log(err))
            
            }
        } catch (error) {
            console.log(error)
        }
    }
    return {
      error,
      amount,
      setAmount,
      requestSent,
      height,
      loading: loadingWithdraw,
      onSubmit,
      setError,
      withdrawMoney
    }
  }