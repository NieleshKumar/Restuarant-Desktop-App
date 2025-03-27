import React, { useContext, useEffect, useState } from 'react';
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
import { formatTimestamp, intialiseOrderSearchData } from '../../../../utilities/commonUtilities';
import OrderDetails from './OrderDetails';
import { Restaurant } from '../../../../context';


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
        activeOrdersData,
        
    } = useOrders()

    const { orderPrepared, loading: loadingPrepared } = useOrderPrepared()
    const { refundOrder, loading: refundLoading } = useRefundOrder()

    const { logout, userData, setUserData } = useAuthContext()
    const [orders, setOrders] = useState([])
    const [searchText, setSearchText] = useState('')

    
    
    const todayRevenue = userData?.restaurantLogin?.todayRevenue ?? 0
    
    // const [selectedOrder, setSelectedOrder] = useState(require("../../../../dummyData/fakeOrder.json"))
    
    const [allOrders, setAllOrders] = useState([
        activeOrdersData,
        processingOrdersData,
        deliveredOrdersData,
    ])
    
    const [activeTab, setActiveTab] = useState(processingOrdersData?.length ? 1 : activeOrdersData?.length ? 0 : 2 ) 
    // useEffect(() => {
    //     generateToken()
    // },[])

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
        // let fuseResults = fuse.search(text)
        if(text?.length){
            // setOrders(fuseResults?.map(order => data?.restaurantOrders?.[order?.item?.index]))
            setAllOrders([
                activeOrdersData?.filter(order => `${order?.orderId}`?.includes(text)),
                processingOrdersData?.filter(order => `${order?.orderId}`?.includes(text)),
                deliveredOrdersData?.filter(order => `${order?.orderId}`?.includes(text)),

            ])
        }
        else{
            // setOrders(data?.restaurantOrders)
            setAllOrders([
                activeOrdersData,
                processingOrdersData,
                deliveredOrdersData,
            ])
        }
    }

    const toggleOverlay = () => {
        setPrint(false)
        setShowAcceptOrderModal(!showAcceptOrderModal)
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
                        <Tab.Container defaultActiveKey={orderTabs[activeTab]} activeKey={orderTabs[activeTab]}>
                            <div className="card-body">
                                <nav className="order-tab">
                                    <Nav className="nav-tabs" activeKey={orderTabs[activeTab]}>
                                        {
                                            orderTabs?.map((tab, tabIndex) => {
                                                return (
                                                    <Nav.Link
                                                        key={`orderTab${tabIndex}`}
                                                        active={activeTab === tabIndex}
                                                    style={{
                                                        fontSize: '0.75rem',
                                                        display: 'flex'
                                                    }} onClick={() => setActiveTab(tabIndex)} eventKey={tab} id={`nav-${tabIndex}-tab`}>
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
                                    <Tab.Content style={{}}>
                                        {
                                            orderTabs?.map((tab, tabIndex) => {
                                                return (
                                                    <Tab.Pane key={`tabpane${tabIndex}`} eventKey={tab} style={{ cursor: 'pointer', minHeight: '80vh', maxHeight: '120vh', overflow: 'scroll' }}>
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
                                                                            borderRadius: '0.5rem',
                                                                            textAlign: 'center  '
                                                                        }}>{item?.orderId ? `${item?.orderId}`?.slice(-4) : `No order ID`}</h4>

                                                                    </div>
                                                                    <span>{formatTimestamp(item?.orderId)}
                                                                    <h6 style={{
                                                                            backgroundColor: "#FC8019",
                                                                            color: 'white',
                                                                            marginLeft: '0.1rem',
                                                                            padding: '0.2rem',
                                                                            paddingLeft: '0.5rem',
                                                                            paddingRight: '0.5rem',
                                                                            borderRadius: '0.5rem'
                                                                        }}>
                                                                        {item?.orderStatus}
                                                                        </h6>
                                                                        </span>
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
                    <OrderDetails 
                        orderPrepared={orderPrepared}
                        selectedOrder={selectedOrder}
                        key={'order detaial'}
                        setActiveTab={setActiveTab}
                        setShowAcceptOrderModal={setShowAcceptOrderModal}
                        setShowRefundModal={setShowRefundModal}
                        setShowRejectModal={setShowRejectModal}
                        activeTab={activeTab}
                    /> :
                    null}
                
                
                
                
            </div>
        </>
    )
}
export default Orders;