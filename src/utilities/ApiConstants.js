import axios from "axios"
import { AuthContext } from "../context"
import { useContext } from "react"
import { BASE_URL, ORDER_CHAT_URL, WORKER_URL } from "./constants"
import { useAuthContext } from "../context/auth"
import { getToken } from "firebase/messaging"
import { messaging, vapidKey } from "../firebase"
// import messaging from '@react-native-firebase/messaging'


// export const BASE_URL = "https://00a1-49-204-197-52.ngrok-free.app/"
 
const useApiClient = () => {

    const {  userData, logout, login } = useAuthContext()
    // const { saveInfoAndLogin } = useLogin()
  function saveInfoAndLogin(data) {
    login(data?.restaurantLogin.token, data?.restaurantLogin.restaurantId, data)
  }

    let authToken = userData?.restaurantLogin?.token
    // if(!authToken) {
    //     console.log('token')
    //     logout()
    // }
    
    const getInstance = (url = BASE_URL) => {
        const instance = axios.create({
            baseURL: url,
            timeout: 15 * 1000, // Adjust timeout as needed
            headers: {
              Authorization: userData?.authToken
          }
          });
        instance.interceptors.request.use(function (config) {
          // Log the route being called
          console.log('Calling API route:', config.url);
          return config;
        }, function (error) {
          return Promise.reject(error);
        });

        instance.interceptors.response.use(
          response => response,
          async error => {
              const { config, response } = error;
            if (response && response.status === 403 && !config.__isRetryRequest) {
                let fcmToken = await getToken(messaging,{vapidKey:vapidKey})
              try {
                const tokenResponse = await instance.post('/businessAuth/business/token', {
                    refreshToken: userData?.refreshToken,
                    fcmToken: fcmToken
                  // Include any necessary payload for token request
                });
                // Retry the original request with the new token
                config.headers.Authorization = `${tokenResponse.data.authToken}`;
                let tempUser = {...userData}
                tempUser['authToken'] = tokenResponse.data.authToken
                
                saveInfoAndLogin(tempUser)
                config.__isRetryRequest = true;
                return instance(config);
              } catch (tokenError) {
                // Handle error fetching token or any other failure
                return Promise.reject(tokenError);
              }
            }
            return Promise.reject(error);
          }
        );
    
        return instance;
    }

  // const ApiClient = axios.create({
  //       baseURL: BASE_URL,
  //       timeout: 15 * 1000,
  //       headers: {
  //           // Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im93bmVyMiIsImlhdCI6MTY5MzI0MjM5MSwiZXhwIjoxNjkzMjQ3NzkxfQ.DqSkOIptfNLdnlavpTGFlHoL4FeH82OTszXeOQwDZLw"
  //           Authorization: userData?.authToken
  //       }
  //   })

  const ApiClient = getInstance()
  const WorkerClient = getInstance(WORKER_URL)
  const orderClient = getInstance(ORDER_CHAT_URL)
    return{
        ApiClient,
        WorkerClient,
        orderClient
    }
}


export default useApiClient

export const multiPartHeader = {
    headers: {
        "Content-Type": "multipart/form-data",
    }
}


export const BAD_REQUEST =  'ERR_BAD_REQUEST'