import { getToken } from "firebase/messaging"
import React, { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import secureLocalStorage from "react-secure-storage"
import { messaging, vapidKey } from "../firebase"
import { notificationFailed } from "../utilities/commonUtilities"

const Context = React.createContext({})
const Provider = props => {

    const [isAppReady, setIsAppReady] = useState(false)
    const [token, setToken] = useState(null)
    const [isTokenFound, setTokenFound] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false)
    const [userData, setUserData] = useState(null)
    const [isConnected, setConnected] = useState(true);
    const navigate = useNavigate();
    const [fcmToken, setFcmToken] = useState(null)


    const initialiseApp = async () => {
        const token = await secureLocalStorage.getItem('token')
        const data = await secureLocalStorage.getItem('userData')
        let deviceToken = null
        try {
            
            deviceToken =  await getToken(messaging,{vapidKey: vapidKey})
        } catch (error) {
            notificationFailed("Notification permission needed!")
        }
        setFcmToken(deviceToken)
        try {
            if (data) setUserData(JSON.parse(data))
            if (token) setToken(token)
        } catch (error) {
            console.log(error)
        }
        setIsAppReady(true)
    }

    const login = async (token, restaurantId, data) => {
        await secureLocalStorage.setItem('token', token)
        await secureLocalStorage.setItem('userData', JSON.stringify(data))
        await secureLocalStorage.setItem('loginTime', JSON.stringify({ loginTime: new Date().valueOf() }))
        await secureLocalStorage.setItem('restaurantId', restaurantId)
        setToken(token)
        setUserData(data)
    
        // se
    }

    const updateUser = async (userData) => {
        await secureLocalStorage.setItem('userData', JSON.stringify(userData))
        setUserData(userData)
    }


    const logout = async () => {
        console.log('lohgging out')
        await secureLocalStorage.removeItem('token')
        await secureLocalStorage.removeItem('userData')
        await secureLocalStorage.removeItem('loginTime')
        await secureLocalStorage.removeItem('restaurantId')
        setToken(null)
        setUserData(null)
        setIsAppReady(true)
        navigate('/login')
    }

    useEffect(() => {
        initialiseApp()
    },[])


    return (
        <Context.Provider
            value={{
                isLoggedIn: token,
                login,
                logout,
                userData: userData,
                isAppReady,
                setUserData: setUserData,
                updateUser,
                fcmToken,
                setFcmToken
            }}>
            {props.children}
        </Context.Provider>
    )
}

export const useAuthContext = () => useContext(Context)
export default { Context, Provider }