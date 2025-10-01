import React,{useState} from 'react';
import { Dropdown, Modal } from 'react-bootstrap';
import {Link} from 'react-router-dom';
import PerfectScrollbar from "react-perfect-scrollbar";

import pic1 from './../../../images/chat-img/pic-1.jpg';
import pic2 from './../../../images/chat-img/pic-2.jpg';
import pic3 from './../../../images/chat-img/pic-3.jpg';
import pic4 from './../../../images/chat-img/pic-4.jpg';
import pic5 from './../../../images/chat-img/pic-5.jpg';
import { useAuthContext } from '../../../context/auth';
import { useRestaurantContext } from '../../../context/restaurant';
import useOrders from '../../../api/useOrders';
import { getOrderChatList } from '../../../utilities/commonUtilities';
import { colors } from '../../../utilities/colors';
import MessageRoom from './MessageRoom';

function MessageBox1({order}){
    return(
        <div className='border-top' style={{borderColor: colors.primary, borderWidth: '1rem'}}>
            <li className="chat-bx border-3" >
                <div className="chat-img">
                    {/* <img src={image} alt="" /> */}
                </div>
                <div className="mid-info">
                    <div className="name" style={{display: 'flex'}}>
                    <h4 className="name mb-2">{order?.name?.slice(0, -4)}</h4>
                    <h4 style={{
                        backgroundColor: "#6FCF97",
                        color: 'white',
                        marginLeft: '0.2rem',
                        marginTop: '-0.2rem',
                        padding: '0.2rem',
                        paddingLeft: '0.5rem',
                        paddingRight: '0.5rem',
                        borderRadius: '0.5rem'
                    }}>{order?.name ? `${order?.name}`?.slice(-4) : `No order ID`}</h4>
                    </div>
                    {/* <span>Lorem ipsum dolor sit amet...</span> */}
                </div>
                <div className="right-info">
                    <p className="mb-2" style={{color: 'white'}}>12:45 PM</p>
                    <span className="badge " style={{color: 'white'}}>2</span>
                </div>                                    
            </li>
        </div>
    )
}

function MessageBox2({order}){   
    return(
        <>
            <li className="chat-bx">
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <h4 className="font-w500">Order #{order?.orderId ? `${order?.orderId}`?.slice(0, -4) : ''}</h4>
                    <h4 style={{
                        backgroundColor: "#6FCF97",
                        color: 'white',
                        marginLeft: '0.1rem',
                        padding: '0.2rem',
                        paddingLeft: '0.5rem',
                        paddingRight: '0.5rem',
                        borderRadius: '0.5rem'
                    }}>{order?.orderId ? `${order?.orderId}`?.slice(-4) : `No order ID`}</h4>

                </div>
            </li>
        </>
    )
}

function Message(){
    const [addContact,setAddContact] = useState(false);
    const { logout, userData, setUserData, fcmToken } = useAuthContext()
    const {loading: restLoading, getChats } = useRestaurantContext()

    const {
        data,
      } = useOrders()

    const [search, setSearch] = useState('');

    let allChats = getOrderChatList(data?.restaurantOrders, userData?.restaurantLogin?.chats) 
    const [chats, setChats] = useState(allChats);

    const [selectedChat, setSelectedChat] = useState({id: allChats?.[0]?.id, orderNumber: allChats?.[0]?.orderNumber})

    
    const handleChatBoxClick = (id, orderNumber) => {
        setSelectedChat({id, orderNumber})
    }

    const updateSearch = (e) => {
        let search = e.target.value;
        setSearch(search);
        if(!search){
            setChats(allChats);
            return;
        }
        setChats(allChats.filter(chat => chat.name.toLowerCase().includes(search.toLowerCase())));
        
    }

    return(
        <>
            <div className="row">
                <div className="col-xl-4">
                    <div className="card chat-box h-auto">
                        <div className="card-header border-0 px-4">
                            <div className="input-group search-area2">
                                <span className="input-group-text">
                                    <Link to={"#"}>
                                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M27.414 24.586L22.337 19.509C23.386 17.928 24 16.035 24 14C24 8.486 19.514 4 14 4C8.486 4 4 8.486 4 14C4 19.514 8.486 24 14 24C16.035 24 17.928 23.386 19.509 22.337L24.586 27.414C25.366 28.195 26.634 28.195 27.414 27.414C28.195 26.633 28.195 25.367 27.414 24.586ZM7 14C7 10.14 10.14 7 14 7C17.86 7 21 10.14 21 14C21 17.86 17.86 21 14 21C10.14 21 7 17.86 7 14Z" fill="#6FCF97"/>
                                        </svg>
                                    </Link>
                                </span>
                                <input type="text" className="form-control" value={search} onChange={updateSearch} placeholder="Search here" />
                            </div>
                            {/* <button className="text-white btn btn-primary ms-2" onClick={()=>setAddContact(true)}><i className="fa-solid fa-plus"></i></button> */}
                        </div>
                        <PerfectScrollbar className="dlab-scroll">
                            <div className="card-body  pt-0" id="chat-sidebar">
                                <span className="font-w600 fs-18">Your Chat</span>
                                <ul>
                                    {
                                        chats?.map((chat, idx) => {
                                            return (
                                                <div onClick={() => setSelectedChat(chat)}>
                                                    <MessageBox1 order={chat} image={pic1} />
                                                </div>
                                            )
                                        })
                                    }
                                    
                                </ul>
                            </div>
                        </PerfectScrollbar>
                        {/* <div className="card-footer border-0">
                            <Link to={"#"} className="btn btn-outline-primary light btn-block">View More</Link>
                        </div> */}
                    </div>
                </div>
                <MessageRoom selectedChat={selectedChat}/>
            </div>
            <Modal className="modal fade" id="exampleModal" show={addContact}  onHide={setAddContact} centered>               
                <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                    <button type="button" className="btn-close" onClick={()=>setAddContact(false)}></button>
                </div>
                <div className="modal-body">
                    <div className="row">
                        <div className="col-xl-12 mb-3">
                            <form>
                                <label className="form-label">Driver Name</label>
                                <input type="text" className="form-control" placeholder="Jack" />
                            </form>
                        </div>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={()=>setAddContact(false)}>Close</button>
                    <button type="button" className="btn btn-primary">Save changes</button>
                </div>                    
            </Modal>
        </>
    )
}
export default Message;