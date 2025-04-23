import axios from "axios"
// import { AuthContext } from "../ui/context"
import { useContext } from "react"
// import { BASE_URL, ORDER_CHAT_URL, WORKER_URL } from "./constants"
import AuthContext, { useAuthContext } from "../context/auth"
import { BASE_URL, ORDER_CHAT_URL, WORKER_URL } from "../utilities/constants"
import { generateToken, messaging, vapidKey } from "../firebase"
import { getToken } from "firebase/messaging"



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
    
    const getInstance = (url = BASE_URL, allowCors = false) => {
        const instance = axios.create({
            baseURL: url,
            timeout: 15 * 1000, // Adjust timeout as needed
            headers: allowCors ? {
              // "Access-Control-Allow-Origin": "*",
              Authorization: userData?.authToken,
              // 'Cache-Control': 'no-cache',
              // 'Pragma': 'no-cache'
          } : {
            Authorization: userData?.authToken,
            // 'Cache-Control': 'no-cache',
            //   'Pragma': 'no-cache'
        }      
          });
          
        instance.interceptors.request.use(function (config) {
          // Log the route being called
          // console.log('Calling API route:', config.url);
          return config;
        }, function (error) {
          return Promise.reject(error);
        });

        instance.interceptors.response.use(
          response => response,
          async error => {
              const { config, response } = error;
              if (response && response.status === 401 ) {
                logout()
              }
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
                tempUser['restaurantLogin']['fcmToken'] = tokenResponse?.data?.fcmToken
                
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


  const postWorkerClient = async (url,data) => {
    let response = await fetch(`${WORKER_URL}${url}`, {
        method: 'PUT',
        headers: {
        "Access-Control-Allow-Origin": "*",
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
          Authorization: userData?.authToken,
      },
        body: JSON.stringify(data),
      });
    response = await response.json()
    return response
    
  } 

  const ApiClient = getInstance()
  const WorkerClient = getInstance(WORKER_URL, true)
  const orderClient = getInstance(ORDER_CHAT_URL, true)
    return{
        ApiClient,
        WorkerClient,
        orderClient,
        postWorkerClient
    }
}


export default useApiClient

export const multiPartHeader = {
    headers: {
        "Content-Type": "multipart/form-data",
    }
}


export const BAD_REQUEST =  'ERR_BAD_REQUEST'