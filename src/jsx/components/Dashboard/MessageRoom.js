import React, { useEffect, useRef, useState } from 'react'
import { Dropdown, Modal, Spinner } from 'react-bootstrap';
import { Link, useNavigation, useRoutes } from 'react-router-dom';
import PerfectScrollbar from "react-perfect-scrollbar";
import pic1 from './../../../images/chat-img/pic-1.jpg';
import { formatTimestamp, getBase64Image } from '../../../utilities/commonUtilities';
import { useChatScreen } from '../../../api/useChatScreen';
import ImageCropModal from './Restaurant/ImageCropModal';
import { useAuthContext } from '../../../context/auth';
import { ToastContainer, toast } from "react-toastify";
import { Row, Card, Col, Button, Nav } from "react-bootstrap";
import { colors } from '../../../utilities/colors';

export default function MessageRoom({selectedChat}) {

    

    const {
        messages = [],
        setMessages = () => { },
        onSend = () => { },
        image = null,
        setImage = () => { },
        inputMessage = null,
        setInputMessage = () => { },
        profile = null,
        orderChats = {},
        getChats,
        getChatImage,
        chatLoading
    } = useChatScreen()
    
    const { id, orderNumber } = selectedChat
    
    // console.log({ id, orderNumber } )
    const orderId = id
    const { isLoggedIn, userData, isAppReady } = useAuthContext()

    const [showImagePreview, setShowImagePreview] = useState(false)
    const [selectedImage, setSelectedImage] = useState(null)
    const [showImageSelector, setShowImageSelector] = useState(false)
    const scrollRef = useRef(null)

    useEffect(() => {
        // if (!Object.keys(orderChats)?.includes(orderId)) {
            getChats({ orderId })
            setInputMessage(null)
        // }
    }, [id])

    useEffect(() => {
        if (!Object.keys(orderChats)?.includes(orderId)) {
            getChats({ orderId })
        }
    }, [])



    const updateMessages = async () => {
        if (Object.keys(orderChats)?.includes(orderId)) {
            let tempChatMessages = []
            for (let i = 0; i < orderChats?.[orderId]?.length; i++) {
                let message = orderChats?.[orderId]?.[i]
                if (message?.imageId?.length && !message?.image?.length) {
                    let image = await getChatImage({ imageId: message?.imageId })
                    message.image = image
                    tempChatMessages.push(message)
                } else {
                    tempChatMessages.push(message)
                }
            }
            setMessages(tempChatMessages)
        }
    }

    useEffect(() => {
        updateMessages()
    }, [orderChats])



    const pickImage = async (image) => {

        // console.log(image)
        if(image?.length){

            const message = {
                _id: Math.random().toString(36).substring(7),
                image: `${image}`?.replace(/'/g, ''),
                text: '',
                createdAt: new Date().valueOf(),
                user: {
                    _id: userData?.restaurantLogin?.restaurantId,
                    name: userData?.restaurantLogin?.restaurantName,
                    type: "restaurant"
                },
            };
            onSend({ message, orderId })
        }else{
            toast.warn("No Image selected!", {
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
        }

        setShowImageSelector(false)
    
    };


const handleSendMessage = () => {
    setInputMessage("")
    onSend({orderId: id})
    setShowImageSelector(false)
   
    
}


    // useEffect(() => {
    //     if (scrollRef.current) {
    //       scrollRef.current.scrollToBottom()
    //     }
    //   }, [messages]);  // This is your data. Pass it as dependency to tell the scroll



    const filteredMessages = messages?.filter(message => message)?.map(message => {

        let newMsg = message
        newMsg['_id'] = Math.random().toString(36).substring(7)
        return newMsg
      })?.sort((a,b) =>  a?.createdAt- b?.createdAt )


      let orderIdText = `#${orderNumber}`
    return (
        <div className="col-xl-8 chat-mid-area">
            <ImageCropModal visible={showImageSelector} setVisible={setShowImageSelector} callback={pickImage}/>
            <div className="card h-auto">
                <div className="card-header d-block">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center chat-media" style={{transform: 'scale(1.2)'}}>
                            {/* <img src={pic1} alt="" /> */}
                            <div className="chat-media-content">
                                <div className="mid-info">
                                    <div className="name" style={{ display: 'flex' , marginLeft: '1rem'}}>
                                        <h4 className="name mb-2">Order {orderIdText?.slice(0, -4)}</h4>
                                        <h4 style={{
                                            backgroundColor: "#6FCF97",
                                            color: 'white',
                                            marginLeft: '0.2rem',
                                            marginTop: '-0.2rem',
                                            padding: '0.2rem',
                                            paddingLeft: '0.5rem',
                                            paddingRight: '0.5rem',
                                            borderRadius: '0.5rem'
                                        }}>{orderIdText ? `${orderIdText}`?.slice(-4) : `No order ID`}</h4>
                                    </div>
                                    {/* <span>Lorem ipsum dolor sit amet...</span> */}
                                </div>

                            </div>
                        </div>
                        <div className="d-flex align-items-center" >
                            <Link onClick={() => getChats({orderId, api: true})}  style={{transform: 'scale(1.2)'}}> 
                            <i className="fa fa-refresh font-30 align-middle me-2"></i>   
                            </Link>
                            {/* <Dropdown className="dropdown">
                                <Dropdown.Toggle as="div" className="btn-link i-false">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11 12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12Z" stroke="#262626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M18 12C18 12.5523 18.4477 13 19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12Z" stroke="#262626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M4 12C4 12.5523 4.44772 13 5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12Z" stroke="#262626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Dropdown.Toggle>
                                <Dropdown.Menu align="end">
                                    <Dropdown.Item >Edit</Dropdown.Item>
                                    <Dropdown.Item >Delete</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown> */}
                        </div>
                    </div>
                </div>
                <div className="card-body">

                    <PerfectScrollbar className="chat-box-area dlab-scroll" id="chartBox" containerRef={(el) => { scrollRef.current = el; }}>
                        {chatLoading ?
                            <div style={{ height: '100%', width: '100%', alignItems: 'center', paddingTop:'30%', paddingLeft: '45%' }}>
                                <Spinner color={colors.primary} style={{ margin: 'auto', color: colors.primary, height: '3rem', width: '3rem',}}/>
                            </div>



                            : <>

                                {!filteredMessages?.length ? <Card style={{ height: '10rem', width: '32rem', alignSelf: 'center', margin: 'auto' }}>

                                    <Card.Body>
                                        <Card.Text>
                                            <h4 style={{ textAlign: 'center' }}>No messages here yet!!</h4>
                                            <p style={{ fontSize: '1.1rem', textAlign: 'center' }}>You can chat with <strong>Customer </strong>and <strong>Rider</strong> in this chat.<br />
                                                Use <strong>@support</strong> in case of any issues.</p>

                                        </Card.Text>
                                    </Card.Body>

                                </Card> : null}
                                {
                                    filteredMessages?.map((chat, index) => {
                                        return chat?.user?.type === 'restaurant' ? (
                                            <>
                                                <div className="media mb-2 justify-content-end align-items-end">
                                                    <h6>{chat?.name}</h6>
                                                </div>
                                                <div className="media mb-4 justify-content-end align-items-end">
                                                    <div className="message-sent d-flex justify-content-end">
                                                        <div className='justify-content-end align-items-end'>
                                                            {chat?.image?.length ?
                                                                <img src={getBase64Image(chat?.image)} alt="" style={{ height: '12.5rem', width: '12.5rem' }} />
                                                                :
                                                                <h6 className="d-chat">{chat?.text}</h6>}
                                                            <span className="mb-0 me-auto message-span">{formatTimestamp(chat?.createdAt, false, true)}</span>
                                                        </div>

                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="media mb-2 justify-content-start align-items-start" key={index}>
                                                <div className="message-received w-auto mb-2 d-chat">
                                                    <h6 className="mb-3">{chat?.user?.name}</h6>
                                                    {chat?.image?.length ?
                                                        <img src={getBase64Image(chat?.image)} alt="" style={{ height: '12.5rem', width: '12.5rem' }} />
                                                        :
                                                        <h6 className="d-chat">{chat?.text}</h6>}
                                                    <span className=" media style-1">{formatTimestamp(chat?.createdAt, false, true)}</span>
                                                </div>
                                            </div>

                                        )
                                    })
                                }
                            </>
                        }
                    </PerfectScrollbar>
                    {/* <PerfectScrollbar className="chat-box-area dlab-scroll" id="chartBox">
                        <div className="media mt-0 mb-10 d-block justify-content-start align-items-start">
                            <div className="message-received w-auto mb-2 d-chat">
                                <h6 className="mb-3">Driver</h6>
                                <span className=" media style-1">12:45 PM</span>
                                <h6 className="d-chat font-w400">Hello !</h6>
                            </div>
                        </div>
                        <div className="media mt-10 d-block justify-content-start align-items-start">
                            <div className="message-received d-flex justify-content-start">
                                <h6 className="d-chat font-w400">Your order according to application yes?</h6>
                            </div>
                            <span className=" media style-1">12:45 PM</span>
                        </div>


                        <div className="media mb-4 justify-content-end align-items-end">
                            <div className="message-sent d-flex justify-content-end">
                                <div>
                                    <h6 className="d-chat">Yes, my order according to
                                        application. Thank you</h6>
                                    <span className="mb-0 me-auto message-span">12:45 PM</span>
                                </div>

                            </div>
                        </div>
                    </PerfectScrollbar> */}
                    <div className="type-massage">
                        <div className="input-group">
                            <input className="form-control"  placeholder="Message..." value={inputMessage} onChange={(e) => setInputMessage(e.target.value) }/>
                            <div className="input-group-append d-flex align-items-center">
                                <div className="btn share-btn" style={{cursor: 'pointer'}} onClick={() => setShowImageSelector(true)}>
                                    {/* <input type="file" id="file-input" accept="image/*" onChange={pickImage} /> */}
                                    <label for="file-input">
                                        <i className="fa fa-paperclip fa-2x" style={{cursor: 'pointer'}}></i>
                                        <span></span>
                                    </label>

                                </div>
                                <button type="button" className="btn btn-primary text-white" onClick={handleSendMessage}><span>Send</span>
                                    <svg className="ms-sm-2 ms-0" width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M4.5 6.46222V8.88889C4.5 9.44111 4.052 9.88911 3.5 9.88911C2.948 9.88911 2.5 9.44111 2.5 8.88889V5C2.5 4.67022 2.663 4.36066 2.935 4.17478C3.208 3.98811 3.555 3.94844 3.862 4.06822L21.862 11.0682C22.247 11.2176 22.5 11.5878 22.5 12C22.5 12.4122 22.247 12.7824 21.862 12.9318L3.862 19.9318C3.555 20.0516 3.208 20.0119 2.935 19.8252C2.663 19.6393 2.5 19.3298 2.5 19C2.5 19 2.5 16.0686 2.5 13.9997C2.5 12.343 3.843 10.9998 5.5 10.9998H10.5C11.052 10.9998 11.5 11.4478 11.5 12C11.5 12.5522 11.052 13.0002 10.5 13.0002C10.5 13.0002 7.569 13.0002 5.5 13.0002C4.948 13.0002 4.5 13.4474 4.5 13.9997V17.5378L18.741 12L4.5 6.46222Z" fill="white" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
