import React, { useContext } from 'react'
import { Button, Col, Container, Modal, Row, Spinner } from 'react-bootstrap'
import { Restaurant } from '../../../../context'
import useAcceptOrder from '../../../../api/useAcceptOrder'
import swal from 'sweetalert'

export default function AutoAcceptOrderModal() {

    const {
        autoAccept,
        setAutoAccept,
        autoAcceptTime,
        setAutoAcceptTime,
        showAutoAcceptModal,
        setShowAutoAcceptModal
    } = useContext(Restaurant.Context)


   
    const handleAcceptCallback = (time) => {
        setShowAutoAcceptModal(false)
        
        time ?
            swal("Auto Accept enabled", `Order will be accepted automatically with ${time} minutes prep time `, "success") :
            swal("Failed to accept", "Please try again later", "error")
        // if(res){
        //     setActiveTab(1)
        // }
        setAutoAccept(true)
        setAutoAcceptTime(time)
    }

    const handleAccept = async (time) => {
        handleAcceptCallback(time)
        
    }


  return (
    <Modal className="fade" show={showAutoAcceptModal} centered>
                    <Modal.Header>
                        <Modal.Title>Select avg. cooking time</Modal.Title>
                        <Button 
                            variant=""
                            className="btn-close"
                            onClick={() => setShowAutoAcceptModal(false)}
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
                                                        // setCookingIndex(idx)
                                                        handleAccept(idx * 5 + 5)
                                                    }}
                                                >
                                                    {/* {autoAcceptTime === (idx * 5 + 5) ? <Spinner style={{position : 'absolute'}} /> : null}  */}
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
