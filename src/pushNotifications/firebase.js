import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
  authDomain: "fudeaze-restaurant-web.firebaseapp.com",
  projectId: "fudeaze-restaurant-web",
  storageBucket: "fudeaze-restaurant-web.appspot.com",
  messagingSenderId: "823253299876",
  appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
};


// Your web app's Firebase configuration

const vapidKey = "BPNUbYV44pKm1_vJKiCWEh1Sn29sCtBQRMZmLtTj2lfGC_mhuurebZmUWT-vx_bJl1ye3gkQ-ULx2bCSy2dqyHw"
// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Cloud Messaging and get a reference to the service
export const messaging = getMessaging(app);

export const generateToken = async () => {
  console.log('Requesting permission...');
  Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
      console.log('Notification permission granted.');
      getToken(messaging, { vapidKey}).then((currentToken) => {
        if (currentToken) {
          // Send the token to your server and update the UI if necessary
          console.log(currentToken)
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
 } })
}