import React, { useEffect } from 'react'
import { requestNotifPermission } from './firebase'

export default function Test() {

    useEffect(() => {
        requestNotifPermission()
    },[])


  return (
    <div>Test</div>
  )
}
