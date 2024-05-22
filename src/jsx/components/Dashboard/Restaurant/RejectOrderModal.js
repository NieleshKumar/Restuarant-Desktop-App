import React, { useContext } from 'react'
import { Button, Container, ListGroup, Modal } from 'react-bootstrap'
import { rejectReasons } from '../../../../utilities/constants'
import useCancelOrder from '../../../../api/useCancelOrder'
import { Restaurant } from '../../../../context'

export default function RejectOrderModal() {

    const {
        selectedOrder,
        setSelectedOrder,
        showIncomingOrderModal,
        setShowIncomingOrderModal,
        showRejectModal,
        setShowRejectModal,
        showRefundModal,
        setShowRefundModal,
        cookingIndex,
        setCookingIndex,
        rejectIndex,
        setRejectIndex,
        refundIndex,
        setRefundIndex,
        refundAmount,
        setRefundAmount,
    } = useContext(Restaurant.Context)

    const {
        cancelOrder,
        error: cancelError,
        loading: cancelLoading
    } = useCancelOrder()

    const handleReject = () => {
        cancelOrder(selectedOrder, rejectReasons[rejectIndex])
        setRejectIndex(null)
        setShowRejectModal(false)
        // muteRing(order.orderId)

    }

  return (
    <Modal className="fade" show={showRejectModal} centered>
                    <Modal.Header>
                        <Modal.Title>Select Reject reason</Modal.Title>
                        <Button
                            variant=""
                            className="btn-close"
                            onClick={() => setShowRejectModal(false)}
                        >

                        </Button>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <div className="basic-list-group">
                                <ListGroup className="mb-4" id="list-tab">
                                    {
                                        rejectReasons?.map((reason, rIdx) => {
                                            return (

                                                <ListGroup.Item
                                                    onClick={() => setRejectIndex(rIdx)}
                                                    className={
                                                        rIdx === rejectIndex ?
                                                            "order-options-selected" :
                                                            "order-options"
                                                    }
                                                    key={`${rIdx}reject`} >
                                                    {reason}
                                                </ListGroup.Item>
                                            )
                                        })
                                    }
                                </ListGroup>
                            </div>
                        </Container>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button
                            variant="danger light"
                            onClick={() => setShowRejectModal(false)}
                        >
                            Close
                        </Button>
                        <Button variant="primary" disabled={rejectIndex === null} onClick={handleReject} >{
                            cancelLoading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Reject Order" }
                        
                        </Button>
                    </Modal.Footer>
                </Modal>
  )
}
