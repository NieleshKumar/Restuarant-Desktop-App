import React, { useContext, useRef, useState } from 'react'

import { Link, useNavigation } from "react-router-dom";
import { Tab, Nav, ListGroup, Spinner } from 'react-bootstrap';
import { Row, Card, Col, Button, Modal, Container, Badge } from "react-bootstrap";

import pic1 from './../../../../images/chat-img/orders-img/pic-1.jpg';
import review1 from './../../../../images/popular-img/review-img/pic-1.jpg';
import review2 from './../../../../images/popular-img/review-img/pic-2.jpg';
import pop1 from './../../../../images/popular-img/pic-1.jpg';
import { rupeeSymbol } from '../../../../utilities/constants';
import useAcceptOrder from '../../../../api/useAcceptOrder';
import useCancelOrder from '../../../../api/useCancelOrder';
import useOrderPrepared from '../../../../api/useOrderPrepared';
import useRefundOrder from '../../../../api/useRefundOrder';
import { Restaurant } from '../../../../context';
import swal from 'sweetalert';
import { roundNumber, spaces } from '../../../../utilities/commonUtilities';
import { toast } from 'react-toastify';
import { generatePrintCommands } from '../../../../utilities/printUtilities';

import * as JSPM from "jsprintmanager";
export default function OrderDetails({
    orderPrepared = () => null,
    setActiveTab = () => null,
    activeTab = 1

}) {

    const {
        loading,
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
        getOrderInfo,
        data, 
        setData,
        printerConnected,
        setPrinterConnected
    } = useContext(Restaurant.Context)

    const refreshing = loading
    const {
        acceptOrder,
        error: acceptError,
        loading: acceptLoading
    } = useAcceptOrder()

    const {
        cancelOrder,
        error: cancelError,
        loading: cancelLoading
    } = useCancelOrder()

    const divRef = useRef();

    const [print, setPrint] = useState(false)
    const [printLoading, setPrintLoading] = useState(false)
    const [printError, setPrintError] = useState(false)
    const [printSuccess, setPrintSuccess] = useState(false)

    const { loading: loadingPrepared } = useOrderPrepared()
    const { refundOrder, loading: refundLoading } = useRefundOrder()
    let orderData = selectedOrder

    const orderInvalid = orderData?.isCancelled || orderData?.isRefunded || orderData?.isRejected

    const billBreakDown = [
        { "Sub-Total": selectedOrder?.billBreakDown?.foodTotal ?? 0 },
        { "CGST": selectedOrder?.billBreakDown?.gst?.CGST ?? 0 },
        { "SGST": selectedOrder?.billBreakDown?.gst?.SGST ?? 0 }
    ]

    const refreshOrder = () => {
        getOrderInfo(orderData?._id ?? _id).then(res => {
          let tempRestOrders = data?.restaurantOrders
          let orderIndex = tempRestOrders.findIndex(o => o._id === orderData?._id)
          if(orderIndex !== -1){
            tempRestOrders[orderIndex] = res
          }else{
            tempRestOrders.push(res)
          }
          setData({ ...data, restaurantOrders: tempRestOrders })
          setSelectedOrder(res)
          toast("Order data updated",{type: "success", autoClose: true})
        })
      }

    const handlePrint = async () => {
        if (JSPM.JSPrintManager.websocket_status !== JSPM.WSStatus.Open) {
            alert("JSPM is not connected. Please ensure JSPrintManager is running.");
            return;
        }

        try {
            // get all connected printers and run a foreach lopp
            const printers = await JSPM.JSPrintManager.getPrinters();
            for(const printer of printers){
                
                const cpj = new JSPM.ClientPrintJob();
                cpj.clientPrinter = new JSPM.InstalledPrinter(printer);
                let text = generatePrintCommands({
                    order: selectedOrder,
                    orderData
                })
                // Send as raw printer commands
                cpj.binaryPrinterCommands = text;
    
                await cpj.sendToClient();
                // console.log("Receipt print job sent successfully!");
            }
        }
        catch (e) {
            console.error(e);
            return;
        }

    }    

    return (
        <div className="col-xl-8">
                        <div className="card border-0">
                            <h4 className="cate-title mb-sm-3 mb-2 mt-xl-0 mt-3">Order Details</h4>
                            <div className="card h-auto">
                                <div className="card-body">
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">

                                    <Button className="me-2 mb-2 align-self-end" variant="info" disabled={refreshing} onClick={refreshOrder}>
                                        <span className="btn-icon-start text-info">
                                            {refreshing ? <i className="fa fa-save color-save" /> : <i className="fa fa-refresh color-info" />}
                                        </span>
                                        {refreshing ? "Refreshing" : "Refresh Order" }
                                    </Button>
                            {printerConnected ? <Button className="me-2 mb-2 align-self-end" variant="info" disabled={printLoading} onClick={handlePrint}>
                                <span className="btn-icon-start text-info">
                                    {printLoading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : <i className="fa fa-print color-info" />}
                                </span>
                                {printLoading ? "Printing..." : "Print"}
                            </Button> : null}
                                    </div>
                                {orderData?.riderUnavailable ?
                                    <div className="mb-4 align-items-center justify-content-center" style={{textAlign: 'center'}}>
                                        <span className="font-w600 fs-5 text-red" style={{alignSelf: 'center'}}> &#9888; Rider unavailable. Please do not cook until rider is found</span>
                                    </div>
                                    : null}
                                    <div className="d-flex align-items-center justify-content-between border-bottom flex-wrap">
                                        
                                        <div className="mb-4">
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
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <h4 className="font-w500">Status: </h4>
                                                <h4 style={{
                                                    backgroundColor: "#FC8019",
                                                    color: 'white',
                                                    marginLeft: '0.1rem',
                                                    padding: '0.2rem',
                                                    paddingLeft: '0.5rem',
                                                    paddingRight: '0.5rem',
                                                    borderRadius: '0.5rem'
                                                }}>{selectedOrder?.orderStatus}</h4>

                                            </div>
                                            <span>{new Date(selectedOrder?.createdAt).toDateString()}</span>
                                        </div>
                           
                            <div className="orders-img d-flex mb-4">
                                {/* <img src={pic1} alt="" /> */}
                                                <h6 className="font-w500 ms-4">{"Customer :"}{spaces(5)}</h6>
                                            <div>
                                                <h6 className="font-w500">{selectedOrder?.user?.name ?? selectedOrder?.user?.name ?? selectedOrder?.user?.email}</h6>
                                                <span>{selectedOrder?.user?.contactNumber} </span>
                                            </div>
                                        </div>
                                    </div>
                                
                                    <div className="row border-bottom pb-2">
                                        <div className="col-xl-6">
                                            <div className="address-bx mt-3">
                                                <h4>Cooking Instructions</h4>
                                                <div className="col-xl-2"></div>
                                                <p>{selectedOrder?.cookingInstructions} </p>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="order-menu style-1 mt-3 ">
                                        <div className='border-bottom pb-2 mb-4'>
                                        <h4>Order Menu</h4>
                                        {
                                            selectedOrder?.items?.map((item, idx) => {
                                                return (
                                                    <div key={`item-${idx}`} className="d-flex align-items-center mb-4">
                                                        {/* <img className="me-3" src={review1} alt="" /> */}
                                                        {/* <div> */}
                                                            <h4 className="font-w600 text-nowrap mb-0 d-flex">{item?.itemData?.name}<h4 className="text-primary mb-0 ms-10">{Array(10).fill("\u00A0").join("")}x{item?.qty ?? 1}</h4></h4>
                                                            
                                                        {/* </div> */}
                                                        <h4 className="text-primary mb-0 ms-auto">{`${rupeeSymbol} ${item?.price}`}</h4>
                                                    </div>
                                                )
                                            })
                                        }
                                        </div>
                                        {
                                            billBreakDown?.map((billObject, idx) => {
                                                return (
                                                    <div key={`billBreakDown-${idx}`} className="d-flex align-items-center mb-4">

                                                        <div>
                                                            <p className="font-w600 text-nowrap mb-0"><Link to={"#"}>{Object.keys(billObject)?.[0]}</Link></p>
                                                            {/* <p className="mb-0">x{item?.qty ?? 1}</p> */}
                                                        </div>
                                                        <h5 className="text-primary mb-0 ms-auto">{`${rupeeSymbol} ${Object.values(billObject)?.[0]}`}</h5>
                                                    </div>
                                                )
                                            })
                                        }
                                        {selectedOrder?.billBreakDown?.restOrderManagementCharges ?
                                        <div className="d-flex align-items-center mb-4">

                                        <div>
                                            <p className="font-w600 text-nowrap mb-0"><Link to={"#"}>Order management Charges</Link></p>
                                            {/* <p className="mb-0">x{item?.qty ?? 1}</p> */}
                                        </div>
                                        <h5 className="text-primary mb-0 ms-auto">{`${rupeeSymbol} ${selectedOrder?.billBreakDown?.restOrderManagementCharges ?? 0}`}</h5>
                                    </div>: null}
                                        <div className="d-flex align-items-center justify-content-between">
                                            <h4 className="font-w500 mb-0">Discount</h4>
                                            <h4 className="cate-title text-primary">
                                                {rupeeSymbol} {' '}
                                                {
                                                   selectedOrder?.billBreakDown?.discountPromo ?  roundNumber(selectedOrder?.billBreakDown?.discountPromo) : 0
                                                }
                                            </h4>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <h4 className="font-w500 mb-0">Restaurant Total</h4>
                                            <h4 className="cate-title text-primary">
                                                {rupeeSymbol} {' '}
                                                {
                                                    roundNumber(selectedOrder?.billBreakDown?.restaurantShare)
                                                }
                                            </h4>
                                        </div>
                                        {/* <div className="d-flex align-items-center justify-content-between">
                                            <h4 className="font-w500 mb-0">Other charges</h4>
                                            <h4 className="cate-title text-primary">
                                                {rupeeSymbol} {' '}
                                                {
                                                    selectedOrder?.billBreakDown?.orderAmount -
                                                    selectedOrder?.billBreakDown?.foodTotal

                                                }
                                            </h4>
                                        </div> */}

                                    </div>
                                    <hr style={{ opacity: "0.7" }} />
                                    {/* <div className="d-flex align-items-center justify-content-between border-bottom pb-2">
                                        <h4 className="font-w500 mb-0"> Total</h4>
                                        <h4 className="cate-title text-primary">
                                            {rupeeSymbol} {' '}{selectedOrder?.billBreakDown?.orderAmount}
                                        </h4>
                                    </div> */}
                            <div className="row border-bottom pb-2">
                                        {/* <div className="col-xl-6">
                                            <div className="address-bx mt-3">
                                                <span className="d-block mb-2">Delivery Details</span>
                                                <div className="d-flex align-items-center mb-2">
                                                    <svg className="me-2" width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M17.4599 8.63006C17.3195 7.16898 16.8031 5.76915 15.9611 4.56688C15.119 3.36462 13.98 2.4009 12.6549 1.76956C11.3298 1.13822 9.86376 0.860785 8.3996 0.964268C6.93543 1.06775 5.52301 1.54863 4.29988 2.36006C3.24908 3.06271 2.36693 3.98936 1.71682 5.07346C1.06672 6.15755 0.664776 7.37217 0.539881 8.63006C0.417363 9.87972 0.574555 11.141 1.00005 12.3223C1.42555 13.5037 2.10868 14.5755 2.99988 15.4601L8.29988 20.7701C8.39284 20.8638 8.50344 20.9382 8.6253 20.989C8.74716 21.0397 8.87787 21.0659 9.00988 21.0659C9.14189 21.0659 9.2726 21.0397 9.39446 20.989C9.51632 20.9382 9.62692 20.8638 9.71988 20.7701L14.9999 15.4601C15.8911 14.5755 16.5742 13.5037 16.9997 12.3223C17.4252 11.141 17.5824 9.87972 17.4599 8.63006ZM13.5999 14.0501L8.99988 18.6501L4.39988 14.0501C3.72197 13.3721 3.20268 12.5524 2.87935 11.6498C2.55601 10.7473 2.43667 9.78426 2.52988 8.83006C2.6237 7.86117 2.93164 6.92522 3.43145 6.08991C3.93126 5.25459 4.61044 4.54077 5.41988 4.00006C6.48083 3.2953 7.72619 2.91936 8.99988 2.91936C10.2736 2.91936 11.5189 3.2953 12.5799 4.00006C13.3869 4.53868 14.0646 5.24935 14.5642 6.081C15.0639 6.91266 15.3732 7.84467 15.4699 8.81007C15.5661 9.76749 15.4483 10.7343 15.1249 11.6406C14.8014 12.5469 14.2805 13.3699 13.5999 14.0501ZM8.99988 5.00006C8.10986 5.00006 7.23984 5.26399 6.49982 5.75845C5.75979 6.25292 5.18302 6.95572 4.84242 7.77799C4.50183 8.60026 4.41271 9.50506 4.58635 10.378C4.75998 11.2509 5.18856 12.0527 5.8179 12.682C6.44724 13.3114 7.24906 13.74 8.12197 13.9136C8.99489 14.0872 9.89969 13.9981 10.722 13.6575C11.5442 13.3169 12.247 12.7402 12.7415 12.0001C13.236 11.2601 13.4999 10.3901 13.4999 9.50006C13.4972 8.3074 13.0223 7.16434 12.1789 6.321C11.3356 5.47766 10.1925 5.00271 8.99988 5.00006ZM8.99988 12.0001C8.50543 12.0001 8.02208 11.8534 7.61096 11.5787C7.19983 11.304 6.8794 10.9136 6.69018 10.4568C6.50096 9.99996 6.45145 9.49729 6.54792 9.01234C6.64438 8.52739 6.88248 8.08193 7.23211 7.7323C7.58175 7.38267 8.0272 7.14456 8.51215 7.0481C8.99711 6.95164 9.49977 7.00115 9.95659 7.19037C10.4134 7.37958 10.8039 7.70002 11.0786 8.11114C11.3533 8.52226 11.4999 9.00561 11.4999 9.50006C11.4999 10.1631 11.2365 10.799 10.7676 11.2678C10.2988 11.7367 9.66292 12.0001 8.99988 12.0001Z" fill="var(--primary)" />
                                                    </svg>
                                                    <h4 className="mb-0 font-w700">{selectedOrder?.deliveryAddress?.label}</h4>
                                                </div>
                                                <p>{selectedOrder?.deliveryAddress?.deliveryAddress} </p>
                                            </div>
                                        </div> */}
                                        <div className="col-xl-5">
                                            <div className="d-flex align-items-center justify-content-between mt-3">
                                                <span>Customer name </span>
                                                <span>Contact number</span>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-between mb-3">
                                                <h6 className="mb-0">{selectedOrder?.user?.name ?? "N/A"}</h6>
                                                <h6 className="mb-0">{selectedOrder?.user?.contactNumber ?? "N/A"} </h6>
                                            </div>
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span>Rider name </span>
                                                <span>Rider contact</span>
                                            </div> 
                                            <div className="d-flex align-items-center justify-content-between">
                                            <h6 className="mb-0">{selectedOrder?.rider?.name?.length ?  selectedOrder?.rider?.name : "N/A"}</h6>
                                                <h6 className="mb-0">{selectedOrder?.rider?.phoneNumber ?? "N/A"} </h6>
                                            </div>
                                        </div> 
                                        
                                        <div className="col-xl-2"></div>
                                    </div>
                                        {orderData?.riderUnavailable ?
                                    <div className="mb-4 align-items-center justify-content-center  " style={{textAlign: 'center'}}>
                                        <span className="font-w600 fs-5 text-red" style={{alignSelf: 'center'}}> &#9888; Rider unavailable. Please do not cook until rider is found</span>
                                    </div>
                                    : null}
                                </div>
                            </div>
                            <div className="text-end">
                                {activeTab !== 2 ?  
                                    <Link to={"#"} onClick={() => setShowRejectModal(true)} className="btn btn-outline-danger me-sm-4 me-2">Reject Order</Link> :
                                    selectedOrder?.orderStatus !== "REFUNDED" ?
                                        <Link to={"#"} onClick={() => setShowRefundModal(true)} className="btn btn-outline-danger me-sm-4 me-2">Refund</Link> : null
                                }


                                {selectedOrder?.orderStatus === "PENDING"? <Link to={"#"} onClick={() => setShowAcceptOrderModal(true)} className="btn btn-primary">Accept Order</Link> : null}
                                {orderData?.isAccepted && !orderData?.isPrepared && !orderInvalid  ? <Link to={"#"} onClick={() => orderPrepared(selectedOrder)} 
                                className={`btn ${(orderData?.isAccepted && !orderData?.isPrepared && !orderInvalid && !orderData?.riderUnavailable) ? "btn-primary": "btn-disabled"}`}>
                                { loadingPrepared ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Order Prepared" }
                                    </Link> : null}
                            </div>
                        </div>
                    </div> 
    )
}
