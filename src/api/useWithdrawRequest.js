import { useState } from "react"
import useApiClient from "../utilities/ApiConstants"

export default function useWithdrawRequest() {


    let requestSent
    let dataProfile
    let error
    let onSubmit


    const {ApiClient} = useApiClient()

    const [loading, setLoading] = useState(false)
    const [amount, setAmount] = useState(0)

    const withdrawMoney = (payload) => {
      setLoading(true)
      return new Promise(async(resolve, reject) => { 
          ApiClient.post('/business/withdrawMoneyRequest', payload)
          .then(res => {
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
      withdrawMoney,
        requestSent,
      dataProfile,
      error,
      loading,
      onSubmit,
      amount,
      setAmount
    }

}