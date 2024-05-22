// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
  authDomain: "fudeaze-restaurant-web.firebaseapp.com",
  projectId: "fudeaze-restaurant-web",
  storageBucket: "fudeaze-restaurant-web.appspot.com",
  messagingSenderId: "823253299876",
  appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
};


// const vapidKey = "BL6ZTJSY14N4qwP5FCH_tzZSO1jMs-J6SPzwNAmPCcNYQxKFD7L1KWdaZ3X4N1TM3pKIuoO19kzjcE0EJbYLHcc"
export const vapidKey = "BPNUbYV44pKm1_vJKiCWEh1Sn29sCtBQRMZmLtTj2lfGC_mhuurebZmUWT-vx_bJl1ye3gkQ-ULx2bCSy2dqyHw"

// Initialize Firebase
const firebaseapp = initializeApp(firebaseConfig);
export const messaging = getMessaging(firebaseapp);
// const analytics = getAnalytics(messaging);

export function requestPermission() {
    return new Promise((resolve, reject) => { 
        
        // console.log('Requesting permission...');
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            // console.log('Notification permission granted.');
            resolve(true)
          }else{
            // console.log('Notification permission denied.')
            resolve(false)
          }
     })
    }
)
}

export function generateToken() {
    
    getToken(messaging, { vapidKey }).then((currentToken) => {
        if (currentToken) {
          // Send the token to your server and update the UI if necessary
          // ...
          // console.log({currentToken})
          return currentToken
        } else {
          // Show permission request UI
          return null
          console.log('No registration token available. Request permission to generate one.');
          // ...
        }
      }).catch((err) => {
        console.log('An error occurred while retrieving token. ', err);
        // ...
      });
}


  