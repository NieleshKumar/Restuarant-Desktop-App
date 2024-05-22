import React, { useContext } from 'react'
import { Button, Col, Container, Modal, Row, Spinner } from 'react-bootstrap'
import { Restaurant } from '../../../../context'
import useAcceptOrder from '../../../../api/useAcceptOrder'
import swal from 'sweetalert'

export default function AcceptOrderModal() {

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


    const {
        acceptOrder,
        error: acceptError,
        loading: acceptLoading
    } = useAcceptOrder()

    const handleAcceptCallback = (res) => {
        setShowAcceptOrderModal(false)
        setCookingIndex(null)
        res ?
            swal("Order accepted", "Order has been accepted successfully", "success") :
            swal("Failed to accept", "Please try again later", "error")
        // if(res){
        //     setActiveTab(1)
        // }
    }

    const handleAccept = async (time) => {
        await acceptOrder(selectedOrder, time, handleAcceptCallback)
        
    }


  return (
    <Modal className="fade" show={showAcceptOrderModal} centered>
                    <Modal.Header>
                        <Modal.Title>Select cooking time</Modal.Title>
                        <Button 
                            variant=""
                            className="btn-close"
                            onClick={() => setShowAcceptOrderModal(false)}
                        >

                        </Button>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Row>
                                {
                                    Array(12).fill(0).map((_, idx) => {
                                        return (
                                            <Col key={`calarray${idx}`} md="4">
                                                <Button
                                                    variant="primary"
                                                    className="mb-2 me-2"
                                                    onClick={() => {
                                                        setCookingIndex(idx)
                                                        handleAccept(idx * 5 + 5)
                                                    }}
                                                >
                                                    {cookingIndex === idx ? <Spinner style={{position : 'absolute'}} /> : null} 
                                                    {idx * 5 + 5} min.
                                                </Button>
                                            </Col>

                                        )
                                    })
                                }
                            </Row>


                        </Container>
                    </Modal.Body>
                    {/* <Modal.Footer>
                    <Button
                      variant="danger light"
                      onClick={() => setShowAcceptOrderModal(false)}
                    >
                      Close
                    </Button>
                    <Button variant="primary" onClick={}>Save changes</Button>
                  </Modal.Footer> */}
                </Modal>
  )
}
