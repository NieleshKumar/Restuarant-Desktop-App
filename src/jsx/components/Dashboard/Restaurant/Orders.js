import React, { useEffect, useState } from 'react';
import { Link, useNavigation } from "react-router-dom";
import { Tab, Nav, ListGroup, Spinner } from 'react-bootstrap';
import { Row, Card, Col, Button, Modal, Container, Badge } from "react-bootstrap";

import pic1 from './../../../../images/chat-img/orders-img/pic-1.jpg';
import review1 from './../../../../images/popular-img/review-img/pic-1.jpg';
import review2 from './../../../../images/popular-img/review-img/pic-2.jpg';
import pop1 from './../../../../images/popular-img/pic-1.jpg';
import useOrders from '../../../../api/useOrders';
import { useRestaurantContext } from '../../../../context/restaurant';
import { useAuthContext } from '../../../../context/auth';
import { fuseOrderOptions, orderTabs, refundOptions, rejectReasons, rupeeSymbol } from '../../../../utilities/constants';
import useAcceptOrder from '../../../../api/useAcceptOrder';
import useCancelOrder from '../../../../api/useCancelOrder';
import useOrderPrepared from '../../../../api/useOrderPrepared';
import useRefundOrder from '../../../../api/useRefundOrder';
import swal from 'sweetalert';
import Fuse from 'fuse.js';
import { intialiseOrderSearchData, roundNumber, spaces } from '../../../../utilities/commonUtilities';


const orderTab = [
    { order: '1', title: 'Prepared', title2: 'Delivered' },
    { order: '2', title: 'Prepared', title2: 'Delivered' },
    { order: '3', title: 'Prepared', title2: 'Delivered' },
    { order: '4', title: 'Prepared', title2: 'Delivered' },
    { order: '5', title: 'Prepared', title2: 'Delivered' },
    { order: '6', title: 'Prepared', title2: 'Delivered' },
];



const Orders = () => {

    const {
        loading,
        error,
        data,
        activeOrders,
        processingOrders,
        deliveredOrders,
        active,
        refetch,
        setActive,
        deliveredOrdersData,
        processingOrdersData,
        activeOrdersData
    } = useOrders()

    const {
        online,
        updateOnline,
        rushHour,
        setRushHour,
        backgroundColor,
        updateRuhsHour
    }
        = useRestaurantContext()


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

    const { orderPrepared, loading: loadingPrepared } = useOrderPrepared()
    const { refundOrder, loading: refundLoading } = useRefundOrder()

    const { logout, userData, setUserData } = useAuthContext()
    const [orders, setOrders] = useState([])
    const [searchText, setSearchText] = useState('')

    const [activeTab, setActiveTab] = useState(1)
    const [overlayVisible, setOverlayVisible] = useState(false)
    const [showRejectModal, setShowRejectModal] = useState(false)
    const [showRefundModal, setShowRefundModal] = useState(false)
    const [cookingIndex, setCookingIndex] = useState(null)
    const [rejectIndex, setRejectIndex] = useState(null)
    const [refundIndex, setRefundIndex] = useState(null)
    const [refundAmount, setRefundAmount] = useState(null)

    const todayRevenue = userData?.restaurantLogin?.todayRevenue ?? 0

    const [selectedOrder, setSelectedOrder] = useState(null)

    const [allOrders, setAllOrders] = useState([
        activeOrdersData,
        processingOrdersData,
        deliveredOrdersData,
    ])


    const billBreakDown = [
        { "Sub-Total": selectedOrder?.billBreakDown?.foodTotal ?? 0 },
        { "CGST": selectedOrder?.billBreakDown?.gst?.CGST ?? 0 },
        { "SGST": selectedOrder?.billBreakDown?.gst?.SGST ?? 0 }
    ]

    const fuse =  new Fuse(
        intialiseOrderSearchData(data?.restaurantOrders ?? []),
        fuseOrderOptions) 

    

    const updateSearch = (e) => {
        const text = e?.target?.value ?? ""
        setSearchText(text)
        let fuseResults = fuse.search(text)
        if(text?.length){
            setOrders(fuseResults?.map(order => data?.restaurantOrders?.[order?.item?.index]))
        }
        else{
            setOrders(data?.restaurantOrders)
        }
    }

    const handleAcceptCallback = (res) => {
        setOverlayVisible(false)
        setCookingIndex(null)
        if (res) {
        }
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

    const handleAccept = async (time) => {
        await acceptOrder(selectedOrder, time, handleAcceptCallback)
        
    }

    const handleReject = () => {
        cancelOrder(selectedOrder, rejectReasons[rejectIndex])
        setRejectIndex(null)
        setShowRejectModal(false)
        // muteRing(order.orderId)

    }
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

    const toggleOverlay = () => {
        setPrint(false)
        setOverlayVisible(!overlayVisible)
    }

    useEffect(() => {
        setAllOrders([
            activeOrdersData,
            processingOrdersData,
            deliveredOrdersData,
        ])
    }, [data])

    return (
        <>
            <div className="row">
                <div className="col-xl-4">
                    <div className="card" >
                    <div className="col-xl-10 align-self-center mt-4">
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                        <div className="input-group search-area2">
                            <span className="input-group-text p-0">
                                <Link to={"#"}><svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M27.414 24.586L22.337 19.509C23.386 17.928 24 16.035 24 14C24 8.486 19.514 4 14 4C8.486 4 4 8.486 4 14C4 19.514 8.486 24 14 24C16.035 24 17.928 23.386 19.509 22.337L24.586 27.414C25.366 28.195 26.634 28.195 27.414 27.414C28.195 26.633 28.195 25.367 27.414 24.586ZM7 14C7 10.14 10.14 7 14 7C17.86 7 21 10.14 21 14C21 17.86 17.86 21 14 21C10.14 21 7 17.86 7 14Z" fill="#FC8019" />
                                </svg>
                                </Link>
                            </span>
                            <input type="text" className="form-control p-0" value={searchText} onChange={updateSearch} placeholder="Search order" />
                        </div>
                            {/* <span>Search with orderID, customer (name, phone) ,rider(name, phone)</span> */}
                    </div>
                </div>
                        <Tab.Container defaultActiveKey={orderTabs[activeTab]}>
                            <div className="card-body">
                                <nav className="order-tab">
                                    <Nav className="nav-tabs" >
                                        {
                                            orderTabs?.map((tab, tabIndex) => {
                                                return (
                                                    <Nav.Link style={{
                                                        fontSize: '0.75rem',
                                                        display: 'flex'
                                                    }} onClick={() => setActiveTab(tabIndex)} eventKey={tab} key={tab} id={`nav-${tabIndex}-tab`}>
                                                        {tab}
                                                        <Badge
                                                            style={{
                                                                position: 'absolute',
                                                                top: '5.5rem',
                                                                marginLeft: '4.5rem',
                                                                // right: '1rem',
                                                                fontSize: '0.8rem',
                                                                zIndex: 100
                                                            }}
                                                            variant="primary" pill>
                                                            {allOrders?.[tabIndex]?.length}
                                                        </Badge>
                                                    </Nav.Link>

                                                )
                                            })
                                        }

                                    </Nav>
                                </nav>
                                {data ?
                                    <Tab.Content style={{maxHeight: '120vh', overflow: 'scroll'}}>
                                        {
                                            orderTabs?.map((tab, tabIndex) => {
                                                return (
                                                    <Tab.Pane eventKey={tab} key={tabIndex} style={{ cursor: 'pointer' }}>
                                                        {allOrders?.[tabIndex]?.map((item, ind) => (
                                                            <div
                                                                className={
                                                                    selectedOrder?.orderId === item?.orderId ?
                                                                        "orderin-selected d-flex align-items-center justify-content-between" :
                                                                        "orderin-bx d-flex align-items-center justify-content-between"
                                                                }
                                                                key={`orders${ind}`}
                                                                onClick={() => {
                                                                    setSelectedOrder(item)
                                                                }}
                                                            >

                                                                <div>
                                                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                                                                        <h4>Order #</h4>
                                                                        <h4 style={{
                                                                            backgroundColor: "#FC8019",
                                                                            color: 'white',
                                                                            marginLeft: '0.1rem',
                                                                            padding: '0.2rem',
                                                                            paddingLeft: '0.5rem',
                                                                            paddingRight: '0.5rem',
                                                                            borderRadius: '0.5rem'
                                                                        }}>{item?.orderId ? `${item?.orderId}`?.slice(-4) : `No order ID`}</h4>

                                                                    </div>
                                                                    <span>June 1, 2020, 08:22 AM</span>
                                                                </div>
                                                                <div className="d-flex align-items-center">
                                                                    <h4 className="text-primary mb-0">{rupeeSymbol}{' '}{item?.billBreakDown?.orderAmount}</h4>
                                                                    <Link to={"#"} className="icon-bx"><i className="fa-solid fa-angle-right"></i></Link>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </Tab.Pane>

                                                )
                                            })
                                        }

                                    </Tab.Content> :
                                    null}
                            </div>
                        </Tab.Container>
                    </div>
                </div>
                {selectedOrder ?
                    <div className="col-xl-8">
                        <div className="card border-0">
                            <h4 className="cate-title mb-sm-3 mb-2 mt-xl-0 mt-3">Order Details</h4>
                            <div className="card h-auto">
                                <div className="card-body">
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
                                                    <div className="d-flex align-items-center mb-4">

                                                        <div>
                                                            <p className="font-w600 text-nowrap mb-0"><Link to={"#"}>{Object.keys(billObject)?.[0]}</Link></p>
                                                            {/* <p className="mb-0">x{item?.qty ?? 1}</p> */}
                                                        </div>
                                                        <h5 className="text-primary mb-0 ms-auto">{`${rupeeSymbol} ${Object.values(billObject)?.[0]}`}</h5>
                                                    </div>
                                                )
                                            })
                                        }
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
                                </div>
                            </div>
                            <div className="text-end">
                                {activeTab !== 2 ?
                                    <Link to={"#"} onClick={() => setShowRejectModal(true)} className="btn btn-outline-danger me-sm-4 me-2">Reject Order</Link> :
                                    selectedOrder?.orderStatus !== "REFUNDED" ?
                                        <Link to={"#"} onClick={() => setShowRefundModal(true)} className="btn btn-outline-danger me-sm-4 me-2">Refund</Link> : null
                                }


                                {selectedOrder?.orderStatus === "PENDING"? <Link to={"#"} onClick={() => setOverlayVisible(true)} className="btn btn-primary">Accept Order</Link> : null}
                                {selectedOrder?.orderStatus === "ACCEPTED"  ? <Link to={"#"} onClick={() => orderPrepared(selectedOrder)} className="btn btn-primary">
                                { loadingPrepared ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Order Prepared" }
                                    </Link> : null}
                            </div>
                        </div>
                    </div> :
                    null}
                <Modal className="fade" show={overlayVisible} centered>
                    <Modal.Header>
                        <Modal.Title>Select cooking time</Modal.Title>
                        <Button
                            variant=""
                            className="btn-close"
                            onClick={() => setOverlayVisible(false)}
                        >

                        </Button>
                    </Modal.Header>
                    <Modal.Body>
                        <Container>
                            <Row>
                                {
                                    Array(12).fill(0).map((_, idx) => {
                                        return (
                                            <Col md="4" key={idx}>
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
                      onClick={() => setOverlayVisible(false)}
                    >
                      Close
                    </Button>
                    <Button variant="primary" onClick={}>Save changes</Button>
                  </Modal.Footer> */}
                </Modal>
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
                        <Button variant= "primary" disabled={()  => disableRefund()} onClick={handleRefund}>
                        { refundLoading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Refund" }
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </>
    )
}
export default Orders;