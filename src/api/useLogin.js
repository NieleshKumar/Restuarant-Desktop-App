import { useState, useRef, useContext } from 'react'
import { validateLogin } from '../validate'
import { AuthContext } from '../context'
// import { ApiClient } from '../../utilities/ApiConstants'
import axios from 'axios'
import useApiClient from '../utilities/ApiConstants'
import secureLocalStorage from "react-secure-storage"
import { DEFAULT_SIGNUP } from '../utilities/constants'
import { useAuthContext } from '../context/auth'
import { getToken } from 'firebase/messaging'
import { generateToken, messaging, vapidKey } from '../firebase'
import { notificationFailed } from '../utilities/commonUtilities'
// import messaging from '@react-native-firebase/messaging'

export default function useLogin() {
  const [errors, setErrors] = useState({ username: '', password: '' })
  const { login, userData, setUserData } = useAuthContext()
  const [username, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const usernameRef = useRef()
  const passwordRef = useRef()
  const [loading, setLoading] = useState(false)

  const [signUpData, setSignUpData] = useState(DEFAULT_SIGNUP)

  const {ApiClient}  = useApiClient()

  // const [userData, setUserData] = useState(null)
  // const [mutate, { loading, error }] = useMutation(
  //   gql`
  //     ${loginQuery}
  //   `,
  //   { onCompleted, onError }
  // )
  

 

  async function onCompleted(data) {
    try {
      
      const stoto = await secureLocalStorage.setItem('creds',JSON.stringify({username, password}))
      // console.log('stoto',stoto)
    } catch (error) {
     console.log(error) 
    }


    login(data?.restaurantLogin.token, data?.restaurantLogin.restaurantId, data)
  }

  function onError(error) {
    console.log(error)
    swal("Login failed", "Please try again later", "error")
  }

  const isValid = async () => {
    // const username = await usernameRef.current
    // const password = await passwordRef.current
    const errors = validateLogin({ username, password })
    setErrors(errors)
    if (errors) return false
    return true
  }

  const onLogin = async () => {
    if (isValid()) {
      setLoading(true)
      // const username = await usernameRef.current.value
      // const password = await passwordRef.current.value
      // mutate({ variables: { username, password } })
      const deviceId = await getToken(messaging,{vapidKey: vapidKey})
      if(!deviceId){
        notificationFailed("Login failed")
        setLoading(false)
        return
      }
      // const deviceId = null
      setLoading(true)
      ApiClient.post('/businessAuth/business/login',{
        username,
        password,
        deviceId
      }).then(
        res => {
          setUserData(res?.data)
          onCompleted(res?.data)
        }
      ).catch(onError)
      .finally(() => setLoading(false))
    }
  }
  return {
    onLogin,
    isValid,
    loading,
    errors,
    setErrors,
    // error,
    usernameRef,
    passwordRef,
    setPassword,
    setUserName,
    username,
    password,
    signUpData,
    setSignUpData,
    loading
  }
}
