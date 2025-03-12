// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCMhLU8f94mOnldIWB73OkLHCI59-4DRZM",
  authDomain: "fudeaze-4f3ec.firebaseapp.com",
  projectId: "fudeaze-4f3ec",
  storageBucket: "fudeaze-4f3ec.firebasestorage.app",
  messagingSenderId: "95471683918",
  appId: "1:95471683918:web:99f3ba85e26676e4fef61f",
  measurementId: "G-ZN4H094PEW"
};


// const vapidKey = "BL6ZTJSY14N4qwP5FCH_tzZSO1jMs-J6SPzwNAmPCcNYQxKFD7L1KWdaZ3X4N1TM3pKIuoO19kzjcE0EJbYLHcc"
export const vapidKey = "BLn0bqrXlh2vve9-e1wy5vfr-o-bkBmW_8hDmuA6Iwl24x2EQEWodIW6w20kC-Znd_RM1Cr_PGeUf-xkxoGK0H8"

// Initialize Firebase
const firebaseapp = initializeApp(firebaseConfig, 'fudeaze');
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
      // console.log(currentToken)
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


  