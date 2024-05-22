import React, { useEffect, useState } from 'react'
import { generateToken } from './pushNotifications/firebase'
import { messaging, requestPermission } from './firebase'
import { onMessage } from 'firebase/messaging'
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

export default function Test() {

  const [notification, setNotification] = useState({title: "", body: ""})
  const [count,setCount] = useState(0)

  const notify = (text) => toast(text);


  useEffect(() => {
    requestPermission().then(res => {
      if(res){
        generateToken()
        onMessage(messaging, (payload) => {
          console.log('Message received. ', payload);
          notify("toast 1")
          // ...
        });
      }
    })
    
  },[])

const handleFocus = () => {
  console.log('Tab or window is in focus');
  
  // Your logic here
};

const handleBlur = () => {
  console.log('Tab or window is out of focus');
  // Your logic here
};

useEffect(() => {
  window.addEventListener('focus', handleFocus);
  window.addEventListener('blur', handleBlur);

  // Cleanup event listeners on component unmount
  return () => {
    window.removeEventListener('focus', handleFocus);
    window.removeEventListener('blur', handleBlur);
  };
}, []);


  return (
    <div>
    <button onClick={() => generateToken()} >allow notif</button>
    {count}
    <ToastContainer />
    </div>
  )
}
