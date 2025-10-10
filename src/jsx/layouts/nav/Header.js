import React, { useState, useEffect, useRef } from "react";
import { Dropdown } from "react-bootstrap";
import PerfectScrollbar from "react-perfect-scrollbar";
import { Link } from "react-router-dom";
import JSPM, { ClientPrintJob, DefaultPrinter, FileSourceType, JSPrintManager, PrintFile, PrintFileTXT, WSStatus } from "jsprintmanager";
/// Scroll
//import PerfectScrollbar from "react-perfect-scrollbar";

/// Image
//import profile from "../../../images/profile/pic1.jpg";
//import avatar from "../../../images/avatar/1.jpg";
//import { Dropdown } from "react-bootstrap";
import LogoutPage from './Logout';

import HeaderSlider from './HeaderSlider';


//import avatar from "../../../images/avatar/1.jpg";
import profile from "../../../images/banner-img/pic-1.png";
import { useAuthContext } from "../../../context/auth";
import { useRestaurantContext } from "../../../context/restaurant";
import { setNextTimer } from "../../../utilities/commonUtilities";
import swal from "sweetalert";
import { AUTO_ACCEPT_INTERVAL } from "../../../utilities/constants";

const LocationIcon = <i className="fa-solid fa-location-dot mx-2 " />;


//return BoxTab.classList.toggle("active"),SearchBlog.classList.toggle("active");


function AddSearchSlider() {
	//alert(111);
	let SearchBlog = document.getElementById("Search-Blog");
	let BoxTab = document.getElementById("close-searchbox");
	setTimeout(() => {
		if (BoxTab.classList.contains("active")) {
			return BoxTab.classList.remove("active"), SearchBlog.classList.remove("active");
		} else {
			return BoxTab.classList.add("active"), SearchBlog.classList.add("active");
		}
	}, 100);
}

const Header = ({ onNote }) => {
	//const [rightSelect, setRightSelect] = useState('Eng');
	const { userData, fcmToken } = useAuthContext()
	const {
		online,
		updateOnline,
		changeViewOnlyMode,
		data,
		setData,
		autoAccept,
        setAutoAccept,
		showAutoAcceptModal,
        setShowAutoAcceptModal,
		printerConnected,
        setPrinterConnected
	}
		= useRestaurantContext()

	const timeRef = useRef(null)
	const [selectCountry, setSelectCountry] = useState([LocationIcon, 'India']);
	//For fix header
	const [headerFix, setheaderFix] = useState(false);
	const [timerId, setTimerId] = useState(null);
	const [currentOrders, setCurrentOrders] = useState(data?.restaurantOrders)

	let liveMode = userData?.restaurantLogin?.fcmToken?.includes(fcmToken)

	

	const handleViewOnly = () => {
		if (!online) {
			swal({
				title: "You are currently OFFLINE !",
				text: "Please make restaurnat ONLINE to receive orders",
				icon: "warning",
				buttons: true,
				dangerMode: true,
			})
		}
		if (!liveMode) {
			swal({
				title: "You are in View Only Mode?",
				text:
					"Do you want to receive orders on this device?",
				icon: "warning",
				buttons: true,
				dangerMode: true,
			}).then((res) => {
				if (res) {
					changeViewOnlyMode('liveMode')
				} else {
				}
			})
		} else {
			swal({
				title: "You are in Live Mode?",
				text:
					"Do you want to stop receiving orders on this device?",
				icon: "warning",
				buttons: true,
				dangerMode: true,
			}).then((res) => {
				if (res) {
					changeViewOnlyMode('silentMode')
				} else {
				}
			})
		}
	}
	

	const handleAutoaccept = () => {
		// setAutoAccept(!autoAccept)
		// show a prompt message to tell the user that if he turns on, it will automatically accept after 15 seconds ofreceiving order 
		 // if he turns off , tell him that that the user has to manually accept the order

		 if(autoAccept){
			swal({
				title: "Turn Off Auto Accept?",
				text:
					"Orders should be manually accepted!!",
				buttons: true,
				dangerMode: true,
			}).then((res) => {
				if (res) {
					setAutoAccept(false)
				} else {
				}
			})
		}else{
			swal({
				title: "Turn On Auto Accept?",
				text:
					`Orders will be automatically accepted after ${AUTO_ACCEPT_INTERVAL} secs.`,
				buttons: true,
				dangerMode: true,
			}).then((res) => {
				if (res) {
					setShowAutoAcceptModal(true)
				} else {
				}
			})
		}
		
			
	}

	useEffect(() => {
		if(!liveMode){
			setAutoAccept(false)
		}else{
			// handleAutoaccept()
		}

	},[userData?.restaurantLogin?.fcmToken])


    useEffect(() => {
        if(userData){
                if(!liveMode){
                    handleViewOnly()
				}

            
        }
    },[])

	// const handleSetData = (newOrders) => {
	// 	setData({restaurantOrders: newOrders})
	// }

	// useEffect(() => {

	// 	if(data?.restaurantOrders?.length){
	// 		if (timerId) {
	// 			clearTimeout(timerId);
	// 		  }
	// 		  setNextTimer(currentOrders,setCurrentOrders,timerId,setTimerId);
	// 	}

	// },[data])

	// useEffect(() => {

	// },[])

	const handleStatusChange = (value) => {
		if (value) {
			updateOnline(value)
		} else {
			swal({
				title: "Are you sure?",
				text:
					"You will be offline and users cannot see your restaurant until you come back online",
				icon: "warning",
				buttons: true,
				dangerMode: true,
			}).then((res) => {
				if (res) {
					updateOnline(value)
					
				} else {
				}
			})
		}
	}


	useEffect(() => {
		try {
			
			// Initialize JSPrintManager
			JSPrintManager.auto_reconnect = false;
			JSPrintManager.start();
		
			JSPrintManager.WS.onStatusChanged = () => {
			  if (JSPrintManager.websocket_status === WSStatus.Open) {
				setPrinterConnected(true);
				console.log("JSPM connected.");
			  } else {
				setPrinterConnected(false);
				console.warn("JSPM not connected.");
			  }
			};
		} catch (error) {
			console.log(error)
		}
	},[])

	//const [searchBut, setSearchBut] = useState(false);	
	//var path = window.location.pathname.split("/");
	//var name = path[path.length - 1].split("-");
	//var filterName = name.length >= 3 ? name.filter((n, i) => i > 0) : name;
	//var finalName = filterName.includes("app")
	//  ? filterName.filter((f) => f !== "app")
	//  : filterName.includes("ui")
	//  ? filterName.filter((f) => f !== "ui")
	//  : filterName.includes("uc")
	//  ? filterName.filter((f) => f !== "uc")
	//  : filterName.includes("basic")
	//  ? filterName.filter((f) => f !== "basic")
	//  : filterName.includes("table")
	//  ? filterName.filter((f) => f !== "table")
	//  : filterName.includes("page")
	//  ? filterName.filter((f) => f !== "page")
	//  : filterName.includes("email")
	//  ? filterName.filter((f) => f !== "email")
	//  : filterName.includes("ecom")
	//  ? filterName.filter((f) => f !== "ecom")
	//  : filterName.includes("chart")
	//  ? filterName.filter((f) => f !== "chart")
	//  : filterName.includes("editor")
	//  ? filterName.filter((f) => f !== "editor")
	//  : filterName;
	return (
		<div className={`header ${headerFix ? "is-fixed" : ""}`}>
			<div className="header-content">
				<nav className="navbar navbar-expand">
					<div className="container d-block my-0">
						<div className="d-flex align-items-center justify-content-sm-between justify-content-end">
							<div className="header-left">
								<div className="nav-item d-flex align-items-center justify-content-center" style={{width: '35rem'}}>
									<div style={{
										alignItems: "center",
										justifyContent: 'center',
										paddingTop: '1rem'
									}}>
									<div className="d-flex justify-content-center">
										{/* <symbol id="location-pin" viewBox="0 0 384 512">
											<path d="M384 192C384 279.4 267 435 215.7 499.2C203.4 514.5 180.6 514.5 168.3 499.2C116.1 435 0 279.4 0 192C0 85.96 85.96 0 192 0C298 0 384 85.96 384 192H384z" />
										</symbol> */}
										<h3 style={
											{
												color: 'white',
												marginLeft: '0.1rem',
												padding: '0.2rem',
												paddingLeft: '0.5rem',
												paddingRight: '0.5rem',
												borderRadius: '0.5rem',
												alignSelf: 'center',
											}}>
											{userData?.restaurantLogin?.restaurantName}
										</h3>
									</div>
									
									</div>	
								</div>
							</div>
							<div style={{
								backgroundColor: 'white',
								padding: '0.5rem',
								paddingLeft: '1rem',
								paddingRight: '1rem',
								borderRadius: '1rem',
							}}>
								<div className="form-check form-switch" >
									<input className="form-check-input"
										type="checkbox"
										role="switch"
										checked={online}
										onChange={(e) => handleStatusChange(e.target.checked)}
										color="red" style={{
											// backgroundColor:'#20203c'
										}} id="flexSwitchCheckDefault" />
									<label className="form-check-label" >{online ? "Online" : "Offline"}</label>
								</div>
							</div>
							<div style={{
								backgroundColor: 'white',
								padding: '0.5rem',
								paddingLeft: '1rem',
								paddingRight: '1rem',
								borderRadius: '1rem',
							}}>
								<div className="form-check form-switch" >
									<input className="form-check-input"
										type="checkbox"
										role="switch"
										checked={liveMode}
										onChange={(e) => handleViewOnly(e.target.checked)}
										color="red" style={{
											// backgroundColor:'#20203c'
										}} id="flexSwitchCheckDefault" />
									<label className="form-check-label" >{
										liveMode ? 
										"Live Mode":
										"Silent Mode"
									}</label>
								</div>
							</div> 
							{liveMode && false? <div style={{
								backgroundColor: 'white',
								padding: '0.5rem',
								paddingLeft: '1rem',
								paddingRight: '1rem',
								borderRadius: '1rem',
							}}>
								<div className="form-check form-switch" >
									<input className="form-check-input"
										type="checkbox"
										role="switch"
										checked={autoAccept}
										onChange={handleAutoaccept}
										color="red" style={{
											// backgroundColor:'#20203c'
										}} id="flexSwitchCheckDefault" />
									<label className="form-check-label" >
										
										Auto Accept
										
									</label>
								</div>
							</div> : null	}
							
							<ul className="navbar-nav header-right">
								<li>
									<div className=" header-profile2 " style={{backgroundColor: 'white'}}>
										<div as="a" className={`nav-link i-false cursor-pointer `} id="droptoggle1"
										//onClick={DropBtnblog()}
										>
											<div className="header-info2 d-flex align-items-center" style={{backgroundColor: 'white'}}>
												{/* <img src={profile} alt="" /> */}
												<div className="d-flex align-items-center sidebar-info">
													<div>
														<h6 className="font-w500 mb-0 ms-2"><LogoutPage /></h6>
														
													</div>
													{/* <i className="fas fa-chevron-down"></i> */}
												</div>

											</div>
										</div>
										{/* <Dropdown.Menu className="dropdown-menu-end">
											<Link to="./app-profile" className="dropdown-item ai-icon ">
												<svg xmlns="http://www.w3.org/2000/svg" className="text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"></circle></svg>
												<span className="ms-2">Profile</span>
											</Link>
											<Link to="./email-inbox" className="dropdown-item ai-icon">
												<svg xmlns="http://www.w3.org/2000/svg" className="text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"></polyline></svg>
												<span className="ms-2">Inbox</span>
											</Link>
											<Link to="./edit-profile" className="dropdown-item ai-icon">
												<svg xmlns="http://www.w3.org/2000/svg" className="text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
												<span className="ms-2">Edit Profile</span>
											</Link>
											<Link to="./message" className="dropdown-item ai-icon ">
												<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" className="svg-main-icon">
													<g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
														<rect x="0" y="0" width="24" height="24" />
														<path d="M21.9999843,15.009808 L22.0249378,15 L22.0249378,19.5857864 C22.0249378,20.1380712 21.5772226,20.5857864 21.0249378,20.5857864 C20.7597213,20.5857864 20.5053674,20.4804296 20.317831,20.2928932 L18.0249378,18 L5,18 C3.34314575,18 2,16.6568542 2,15 L2,6 C2,4.34314575 3.34314575,3 5,3 L19,3 C20.6568542,3 22,4.34314575 22,6 L22,15 C22,15.0032706 21.9999948,15.0065399 21.9999843,15.009808 Z M6.16794971,10.5547002 C7.67758127,12.8191475 9.64566871,14 12,14 C14.3543313,14 16.3224187,12.8191475 17.8320503,10.5547002 C18.1384028,10.0951715 18.0142289,9.47430216 17.5547002,9.16794971 C17.0951715,8.86159725 16.4743022,8.98577112 16.1679497,9.4452998 C15.0109146,11.1808525 13.6456687,12 12,12 C10.3543313,12 8.9890854,11.1808525 7.83205029,9.4452998 C7.52569784,8.98577112 6.90482849,8.86159725 6.4452998,9.16794971 C5.98577112,9.47430216 5.86159725,10.0951715 6.16794971,10.5547002 Z" fill="var(--primary)" />
													</g>
												</svg>
												<span className="ms-2">Message</span>
											</Link>
											<Link to="./notification" className="dropdown-item ai-icon ">
												<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" className="svg-main-icon">
													<g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
														<rect x="0" y="0" width="24" height="24" />
														<path d="M21,12.0829584 C20.6747915,12.0283988 20.3407122,12 20,12 C16.6862915,12 14,14.6862915 14,18 C14,18.3407122 14.0283988,18.6747915 14.0829584,19 L5,19 C3.8954305,19 3,18.1045695 3,17 L3,8 C3,6.8954305 3.8954305,6 5,6 L19,6 C20.1045695,6 21,6.8954305 21,8 L21,12.0829584 Z M18.1444251,7.83964668 L12,11.1481833 L5.85557487,7.83964668 C5.4908718,7.6432681 5.03602525,7.77972206 4.83964668,8.14442513 C4.6432681,8.5091282 4.77972206,8.96397475 5.14442513,9.16035332 L11.6444251,12.6603533 C11.8664074,12.7798822 12.1335926,12.7798822 12.3555749,12.6603533 L18.8555749,9.16035332 C19.2202779,8.96397475 19.3567319,8.5091282 19.1603533,8.14442513 C18.9639747,7.77972206 18.5091282,7.6432681 18.1444251,7.83964668 Z" fill="var(--primary)" />
														<circle fill="var(--primary)" opacity="0.3" cx="19.5" cy="17.5" r="2.5" />
													</g>
												</svg>
												<span className="ms-2">Notification </span>
											</Link>
											<Link to="./setting" className="dropdown-item ai-icon ">
												<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24" version="1.1" className="svg-main-icon">
													<g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
														<rect x="0" y="0" width="24" height="24" />
														
														<path d="M12,15 C13.6568542,15 15,13.6568542 15,12 C15,10.3431458 13.6568542,9 12,9 C10.3431458,9 9,10.3431458 9,12 C9,13.6568542 10.3431458,15 12,15 Z" fill="var(--primary)" />
													</g>
												</svg>
												<span className="ms-2">Settings </span>
											</Link>
											<LogoutPage />
										</Dropdown.Menu> */}
									</div>
								</li>
							</ul>

						</div>
					</div>
				</nav>
			</div>
		</div>
	);
};

export default Header;
