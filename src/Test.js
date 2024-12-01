import React, { useEffect } from 'react'
import { generateToken } from './pushNotifications/firebase'

export default function Test() {


  // useEffect(() => {
  //   generateToken()
  // },[])

  return (
    <div>
    <button onClick={() => generateToken()} >allow notif</button>
    Test</div>
  )
}
