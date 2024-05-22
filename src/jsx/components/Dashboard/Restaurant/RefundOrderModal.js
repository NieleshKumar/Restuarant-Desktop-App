import React, { useContext } from 'react'
import { Restaurant } from '../../../../context'
import { Button, Container, ListGroup, Modal } from 'react-bootstrap'
import { refundOptions, rupeeSymbol } from '../../../../utilities/constants'
import swal from 'sweetalert'
import useRefundOrder from '../../../../api/useRefundOrder'

export default function RefundOrderModal() {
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
        showAcceptOrderModal,
        setShowAcceptOrderModal
    } = useContext(Restaurant.Context)

    const { refundOrder, loading: refundLoading } = useRefundOrder()
    const handleRefund = () => {
       
        refundOrder(selectedOrder, refundIndex, refundOptions[refundIndex]).then(res => {
            setShowRefundModal(false)
            setRefundIndex(null)
            setRefundAmount(null)
            res ?
            swal("Refund Initiated", "User will be refunded soon", "success"):
            swal("Refund failed", "Please try again later", "error")

        })
        
}


const disableRefund = () => {
    if(refundIndex !== null && refundIndex !== refundOptions?.length -1){
        return false
    } 
    if(refundIndex === refundOptions?.length -1 && refundAmount > 0 && refundAmount < selectedOrder?.billBreakDown?.orderAmount){
        return false
    }
    return true
}

    return (
        <Modal className="fade" show={showRefundModal} centered>
            <Modal.Header>
                <Modal.Title>Select Refund amount</Modal.Title>
                <Button
                    variant=""
                    className="btn-close"
                    onClick={() => setShowRefundModal(false)}
                >

                </Button>
            </Modal.Header>
            <Modal.Body>
                <Container>
                    <div className="basic-list-group">
                        <ListGroup className="mb-4" id="list-tab">
                            {
                                refundOptions?.map((reason, rIdx) => {
                                    return (

                                        <ListGroup.Item
                                            onClick={() => setRefundIndex(rIdx)}
                                            className={
                                                rIdx === refundIndex ?
                                                    "order-options-selected" :
                                                    "order-options"
                                            }
                                            key={`${rIdx}refund`} >
                                            {reason}
                                        </ListGroup.Item>
                                    )
                                })
                            }
                            <div style={{
                                marginTop: '1rem'
                            }}>
                                {refundIndex === refundOptions?.length - 1 ?
                                    <div>
                                        <div className="input-group mb-3  input-info">

                                            <span className="input-group-text">{rupeeSymbol}</span>

                                            <input type="text" className="form-control" value={refundAmount} onChange={(e) => setRefundAmount(e.target.value)} />

                                        </div>
                                        {refundAmount > selectedOrder?.billBreakDown?.orderAmount ?
                                            <div className="text-danger fs-12">Refund cannot be more than order amount of {rupeeSymbol}. {selectedOrder?.billBreakDown?.orderAmount}</div> :
                                            null
                                        }
                                    </div>
                                    : null}
                            </div>
                        </ListGroup>
                    </div>
                </Container>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="danger light"
                    onClick={() => setShowRefundModal(false)}
                >
                    Close
                </Button>
                <Button variant="primary" disabled={false} onClick={handleRefund}>
                    {refundLoading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Refund"}
                </Button>
            </Modal.Footer>
        </Modal>
    )
}
