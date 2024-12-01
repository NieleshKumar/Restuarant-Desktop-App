import { initializeApp } from 'firebase/app';
import { getMessaging, getToken} from 'firebase/messaging';

// Replace this firebaseConfig object with the congurations for the project you created on your firebase console. 
const firebaseConfig = {
  apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
  authDomain: "fudeaze-restaurant-web.firebaseapp.com",
  projectId: "fudeaze-restaurant-web",
  storageBucket: "fudeaze-restaurant-web.appspot.com",
  messagingSenderId: "823253299876",
  appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
};

initializeApp(firebaseConfig);

const messaging = getMessaging();

const vapidKey = "BPNUbYV44pKm1_vJKiCWEh1Sn29sCtBQRMZmLtTj2lfGC_mhuurebZmUWT-vx_bJl1ye3gkQ-ULx2bCSy2dqyHw"
export function reequestToken() {
  
  getToken(messaging, { vapidKey }).then((currentToken) => {
    if (currentToken) {
      console.log({currentToken})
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


