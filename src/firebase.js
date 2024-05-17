import { initializeApp } from '@firebase/app';
import { getMessaging, getToken, onMessage } from '@firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
  authDomain: "fudeaze-restaurant-web.firebaseapp.com",
  projectId: "fudeaze-restaurant-web",
  storageBucket: "fudeaze-restaurant-web.appspot.com",
  messagingSenderId: "823253299876",
  appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
};
const firebaseApp = initializeApp(firebaseConfig);
const messaging = getMessaging(firebaseApp);
const setupNotifications = async () => {
  try {
    // Request permission for notifications
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      console.log('Notification permission granted.');
      // Get the FCM token
      const token = await getToken(messaging);
      console.log('FCM Token:', token);
    } else {
      console.log('Notification permission denied.');
    }
    // Handle foreground notifications
    onMessage(messaging, (payload) => {
      console.log('Foreground Message:', payload);
      // Handle the notification or update your UI
    });
  } catch (error) {
    console.error('Error setting up notifications:', error);
  }
};
export { messaging, setupNotifications };
