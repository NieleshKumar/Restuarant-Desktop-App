import { getApps, initializeApp } from 'firebase/app';
import { getMessaging, getToken} from 'firebase/messaging';

// Replace this firebaseConfig object with the congurations for the project you created on your firebase console. 
// const firebaseConfig = {
//   apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
//   authDomain: "fudeaze-restaurant-web.firebaseapp.com",
//   projectId: "fudeaze-restaurant-web",
//   storageBucket: "fudeaze-restaurant-web.appspot.com",
//   messagingSenderId: "823253299876",
//   appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
// };

// // initializeApp(firebaseConfig);

const firebaseConfig2 = {
  apiKey: "AIzaSyCMhLU8f94mOnldIWB73OkLHCI59-4DRZM",
  authDomain: "fudeaze-4f3ec.firebaseapp.com",
  projectId: "fudeaze-4f3ec",
  storageBucket: "fudeaze-4f3ec.firebasestorage.app",
  messagingSenderId: "95471683918",
  appId: "1:95471683918:web:99f3ba85e26676e4fef61f",
  measurementId: "G-ZN4H094PEW"
};

const app = initializeApp(firebaseConfig2,{name: 'fudeaze'});
export const messaging = getMessaging(app);
// navigator.serviceWorker.register('./firebase-message-sw.js')
//           .then(function (registration) {
//             // Registration was successful
//             console.log('firebase-message-sw :ServiceWorker registration successful with scope: ', registration.scope);
//             messaging.useServiceWorker(registration);
//           }, function (err) {
//             // registration failed :(
//             console.log('firebase-message-sw: ServiceWorker registration failed: ', err);
//           });

// const vapidKey = "BPNUbYV44pKm1_vJKiCWEh1Sn29sCtBQRMZmLtTj2lfGC_mhuurebZmUWT-vx_bJl1ye3gkQ-ULx2bCSy2dqyHw"
const vapidKey = "BLn0bqrXlh2vve9-e1wy5vfr-o-bkBmW_8hDmuA6Iwl24x2EQEWodIW6w20kC-Znd_RM1Cr_PGeUf-xkxoGK0H8"
export function reequestToken() {
  // return
  getToken(messaging, { vapidKey }).then((currentToken) => {
    if (currentToken) {
      // console.log({currentToken})
      // Send the token to your server and update the UI if necessary
      // ...
    } else {
      // Show permission request UI
      console.log('No registration token available. Request permission to generate one.');
      // ...
    }
  }).catch((err) => {
    console.log('An error occurred while retrieving token. ', err);
    // ...
  });
}

export function requestNotifPermission() {
  Notification.requestPermission().then(permission => {
    if(permission === 'granted'){
      console.log("permission granted")
      return getToken(messaging, {
        vapidKey
      }).then(currentToken => {
        if(currentToken){
          console.log({currentToken})
        }else{
          console.log('no token')
        }
      }).catch(err => {
        console.log('token error :',err)
      })
    }else{
      console.log('Permission not granted')
    }
  })
  
}


