import React, { useContext, useEffect, useRef, useState } from 'react'
import { Button, Container, Modal } from 'react-bootstrap'
import { Restaurant } from '../../../../context'
import { AUTO_ACCEPT_INTERVAL, rupeeSymbol } from '../../../../utilities/constants'
import { Link } from 'react-router-dom'
import useAcceptOrder from '../../../../api/useAcceptOrder'
import { spaces } from '../../../../utilities/commonUtilities'

export default function IncomingOrderModal() {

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
        setShowAcceptOrderModal,
        autoAccept,
        autoAcceptTime,
        successAudio
    } = useContext(Restaurant.Context)


    const {
        acceptOrder,
        error: acceptError,
        loading: acceptLoading
    } = useAcceptOrder()

    
    const intervalRef = useRef(null); // store interval ID
    const [timeLeft, setTimeLeft] = useState(autoAcceptTime ? AUTO_ACCEPT_INTERVAL : 0)
    const percent = ((AUTO_ACCEPT_INTERVAL - timeLeft) / AUTO_ACCEPT_INTERVAL) * 100;
    


    const startSound = () => {
        successAudio.loop = true; // 🔁 repeat indefinitely
        successAudio.volume = 0.9;

        // Play the sound
        successAudio.play().catch((err) => {
            console.warn("Autoplay blocked:", err);
        });
    };

      const stopSound = () => {
        successAudio.pause();
        successAudio.currentTime = 0;
      };


    const handleAcceptOrder = () => {
        acceptOrder(selectedOrder, autoAcceptTime, ()=> {})
        setShowIncomingOrderModal(false)
        clearInterval(intervalRef.current);
    }

    

    useEffect(() => {
        if (showIncomingOrderModal) {
          startSound();
        } else {
          stopSound();
        }
    },[showIncomingOrderModal])

    

    useEffect(() => {
        if(!autoAccept) return
        if (timeLeft <= 0) {
            if (showIncomingOrderModal) {
              handleAcceptOrder();
            }
            clearInterval(intervalRef.current); // stop when finished
            return;
          }
      
          intervalRef.current = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
          }, 1000);
      
          return () => clearInterval(intervalRef.current);
      }, [timeLeft]);

    useEffect(() => {
        if(!autoAccept) return
        if(selectedOrder && autoAccept){
            setTimeLeft(AUTO_ACCEPT_INTERVAL)
        }
        if(!selectedOrder){
            clearInterval(intervalRef.current);
        }
    }, [selectedOrder])

    return (
        <Modal className="fade" show={showIncomingOrderModal} centered>
            <Modal.Header>
                <Modal.Title>New Incoming Order</Modal.Title>
                <Button
                    variant=""
                    className="btn-close"
                    onClick={() => setShowIncomingOrderModal(false)}
                >

                </Button>
            </Modal.Header>
            <Modal.Body>
                <Container>
                    <div className="row">
                        <div className="col-xl-12 col-xxl-12">
                            <div className="row">
                                <div className="col-xl-12 col-sm-6 sp15" key={"incominhOrder"}>
                                    <div className="card h-auto b-hover">
                                        <div className="card-body px-3">
                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                <h4 className="font-w500">Order #{selectedOrder?.orderId ? `${selectedOrder?.orderId}`?.slice(0, -4) : ''}</h4>
                                                <h4 style={{
                                                    backgroundColor: "#FC8019",
                                                    color: 'white',
                                                    marginLeft: '0.1rem',
                                                    padding: '0.2rem',
                                                    paddingLeft: '0.5rem',
                                                    paddingRight: '0.5rem',
                                                    borderRadius: '0.5rem'
                                                }}>{selectedOrder?.orderId ? `${selectedOrder?.orderId}`?.slice(-4) : `No order ID`}</h4>

                                            </div>
                                            <hr />

                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span>Customer name </span>
                                                <h6 className="mb-0">{selectedOrder?.user?.name  ?? "N/A"}</h6>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span>Contact number</span>
                                                <h6 className="mb-0">{selectedOrder?.user?.contactNumber ?? "N/A"}</h6>
                                            </div>
                                            <hr />
                                            <div className=" align-items-center justify-content-between">
                                                <h6>Cooking Instructions:</h6>
                                                <span className="mb-0">{selectedOrder?.cookingInstructions}</span>
                                            </div>
                                            <hr />
                                            <div className="order-menu">
                                                <h6 className="font-w600">Order Menu</h6>
                                                {
                                                    selectedOrder?.items?.map((item, idx) => {
                                                        return (
                                                            <div key={`selelorder${idx}`} className="d-flex align-items-center mb-2">
                                                                {/* <img className="me-2" src={selectedOrder?.image1} alt="" /> */}
                                                                <div className="order-items">
                                                                    <h6 className="font-w500 text-nowrap mb-0"><Link to={"#"}>{item?.itemData?.name}{spaces(5)}</Link></h6>
                                                                </div>
                                                                    <h6 className="mb-0">x{item?.qty}</h6>
                                                                <h6 className="text-primary mb-0 ms-auto">{rupeeSymbol}{item?.price} </h6>
                                                            </div>
                                                        )
                                                    })
                                                }

                                                <hr />
                                                <div className="d-flex align-items-center justify-content-between mb-4">
                                                    <h4 className="mb-0">Total</h4>
                                                    <h4 className="mb-0 text-primary">{rupeeSymbol}{selectedOrder?.billBreakDown?.restaurantShare}</h4>
                                                </div>
                                                <Link to={"#"} className={`btn btn-block btn-outline-${selectedOrder?.btnTheme}`}>{selectedOrder?.btnstatus}</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="danger light"
                    onClick={(e) => {
                        e.preventDefault()
                        stopSound()
                        setShowRejectModal(true)}
                    }
                >
                    Reject order
                </Button>
                <Button variant="primary" onClick={(e) => {
                    e.preventDefault()
                    stopSound()
                    setTimeLeft(0)
                    setShowAcceptOrderModal(true)
                    }}>
                    {acceptLoading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> :  autoAccept ? 
                    `Accepting in ${timeLeft} sec.` :
                     "Accept"}
                </Button>
                
            </Modal.Footer>
        </Modal>
    )
}
