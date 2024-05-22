import React from 'react'
import AcceptOrderModal from './AcceptOrderModal'
import RefundOrderModal from './RefundOrderModal'
import RejectOrderModal from './RejectOrderModal'
import IncomingOrderModal from './IncomingOrderModal'

export default function OrderModals() {
  return (
    <div>
        <IncomingOrderModal />
        <AcceptOrderModal />
        <RefundOrderModal/>
        <RejectOrderModal/>
        <IncomingOrderModal/>
    </div>
  )
}
