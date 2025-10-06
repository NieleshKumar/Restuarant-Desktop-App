import React, { useContext, useEffect, useRef } from "react";

/// React router dom
import {  Routes, Route, Outlet, useLocation  } from "react-router-dom";

/// Css
import "./index.css";
import "./chart.css";
import "./step.css";

/// Layout
import Nav from "./layouts/nav";
import Footer from "./layouts/Footer";
//import Main from './layouts/Main';

import ScrollToTop from "./layouts/ScrollToTop";
import Orders from './components/Dashboard/Restaurant/Orders';
/// Dashboard
// import Home from "./components/Dashboard/Home";
// import DashboardDark from "./components/Dashboard/DashboardDark";
// import FoodOrder from "./components/Dashboard/FoodOrder";
// import FavoriteMenu from "./components/Dashboard/FavoriteMenu";
// import Message from "./components/Dashboard/Message";
// import OrderHistory from "./components/Dashboard/OrderHistory";
// import Notification from "./components/Dashboard/Notification";
// import Bill from "./components/Dashboard/Bill";
// import HomeSetting from "./components/Dashboard/Setting";
// import CheckoutPage from "./components/Dashboard/CheckoutPage";

// //Restaurant
// import Restaurant from './components/Dashboard/Restaurant/Restaurant';
// import Withdrow from './components/Dashboard/Restaurant/Withdrow';
// import Menu from './components/Dashboard/Restaurant/Menu';
// import CustomerReviews from './components/Dashboard/Restaurant/CustomerReviews';

// //Drivers
// import DeliverMain from './components/Dashboard/Drivers/DeliverMain';
// import DeliverOrder from './components/Dashboard/Drivers/DeliverOrder';
// import Feedback from './components/Dashboard/Drivers/Feedback';

// /////Demo
// import Theme1 from "./components/Dashboard/Demo/Theme1";
// import Theme2 from "./components/Dashboard/Demo/Theme2";
// import Theme3 from "./components/Dashboard/Demo/Theme3";
// import Theme4 from "./components/Dashboard/Demo/Theme4";
// import Theme5 from "./components/Dashboard/Demo/Theme5";
// import Theme6 from "./components/Dashboard/Demo/Theme6";
// import Theme7 from "./components/Dashboard/Demo/Theme7";


// /// App
// import AppProfile from "./components/AppsMenu/AppProfile/AppProfile";
// import Compose from "./components/AppsMenu/Email/Compose/Compose";
// import Inbox from "./components/AppsMenu/Email/Inbox/Inbox";
// import Read from "./components/AppsMenu/Email/Read/Read";
// import Calendar from "./components/AppsMenu/Calendar/Calendar";
// import PostDetails from "./components/AppsMenu/AppProfile/PostDetails";

// /// Product List
// import ProductGrid from "./components/AppsMenu/Shop/ProductGrid/ProductGrid";
// import ProductList from "./components/AppsMenu/Shop/ProductList/ProductList";
// import ProductDetail from "./components/AppsMenu/Shop/ProductGrid/ProductDetail";
// import Checkout from "./components/AppsMenu/Shop/Checkout/Checkout";
// import Invoice from "./components/AppsMenu/Shop/Invoice/Invoice";
// import ProductOrder from "./components/AppsMenu/Shop/ProductOrder";
// import Customers from "./components/AppsMenu/Shop/Customers/Customers";

// /// Charts
// import SparklineChart from "./components/charts/Sparkline";
// import ChartJs from "./components/charts/Chartjs";
// import RechartJs from "./components/charts/rechart";
// import ApexChart from "./components/charts/apexcharts";

// /// Bootstrap
// import UiAlert from "./components/bootstrap/Alert";
// import UiAccordion from "./components/bootstrap/Accordion";
// import UiBadge from "./components/bootstrap/Badge";
// import UiButton from "./components/bootstrap/Button";
// import UiModal from "./components/bootstrap/Modal";
// import UiButtonGroup from "./components/bootstrap/ButtonGroup";
// import UiListGroup from "./components/bootstrap/ListGroup";
// import UiCards from "./components/bootstrap/Cards";
// import UiCarousel from "./components/bootstrap/Carousel";
// import UiDropDown from "./components/bootstrap/DropDown";
// import UiPopOver from "./components/bootstrap/PopOver";
// import UiProgressBar from "./components/bootstrap/ProgressBar";
// import UiTab from "./components/bootstrap/Tab";
// import UiPagination from "./components/bootstrap/Pagination";
// import UiGrid from "./components/bootstrap/Grid";
// import UiTypography from "./components/bootstrap/Typography";

// /// Plugins
// import Select2 from "./components/PluginsMenu/Select2/Select2";
// import MainSweetAlert from "./components/PluginsMenu/SweetAlert/SweetAlert";
// import Toastr from "./components/PluginsMenu/Toastr/Toastr";
// import JqvMap from "./components/PluginsMenu/JqvMap/JqvMap";
// import Lightgallery from "./components/PluginsMenu/Lightgallery/Lightgallery";


// // Widget
// import Widget from "./pages/Widget";

// /// Table
// import SortingTable from "./components/table/SortingTable/SortingTable";
// import FilteringTable from "./components/table/FilteringTable/FilteringTable";
// import BootstrapTable from "./components/table/BootstrapTable";

// /// Form
// import Element from "./components/Forms/Element/Element";
// import Wizard from "./components/Forms/Wizard/Wizard";
// import CkEditor from "./components/Forms/CkEditor/CkEditor";
// import Pickers from "./components/Forms/Pickers/Pickers";
// import FormValidation from "./components/Forms/FormValidation/FormValidation";

/// Pages

import LockScreen from "./pages/LockScreen";
import Error400 from "./pages/Error400";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
import Error503 from "./pages/Error503";
import { ThemeContext } from "../context/ThemeContext";
import EditMenu from "./components/Dashboard/Restaurant/EditMenu";
import { onMessage } from "firebase/messaging";
import { messaging } from "../firebase";
import { useRestaurantContext } from "../context/restaurant";
import { deleteMessage, displayNotification, getFirstMessage, parseFCMMessage, retrieveMessages } from "../utilities/commonUtilities";
import { DEVICE_UPDATE, INFO_MESSAGE, ORDER_ACCEPTED, ORDER_CHAT, ORDER_STATUS, orderConstants, orderInfoUrl } from "../utilities/constants";
import secureLocalStorage from "react-secure-storage";
import { useAuthContext } from "../context/auth";
import { useChatScreen } from "../api/useChatScreen";
import Message from "./components/Dashboard/Message";
import axios from "axios";
import swal from "sweetalert";
import useAcceptOrder from "../api/useAcceptOrder";



const Markup = () => {

  const allroutes = [

     // Restaurant
    //  { url: "restaurant", component: <Restaurant /> },
    //  { url: "withdrow", component: <Withdrow /> },
    //  { url: "menu", component: <Menu /> },
     { url: "menu", component: <EditMenu /> },
     { url: "orders", component: <Orders /> },
     { url: "chat", component: <Message /> },
    //  { url: "customer-reviews", component: <CustomerReviews /> },


//     /// Dashboard
//     { url: "", component: <Home /> },
//     { url: "dashboard", component: <Home /> },
//     { url: "dashboard-dark", component: <DashboardDark /> },
//     { url: "food-order", component: <FoodOrder /> },
//     { url: "favorite-menu", component: <FavoriteMenu /> },
//     { url: "message", component: <Message /> },
//     { url: "order-history", component: <OrderHistory /> },
//     { url: "notification", component: <Notification /> },
//     { url: "bill", component: <Bill /> },
//     { url: "setting", component: <HomeSetting /> },
//     { url: "checkout", component: <CheckoutPage /> },
    
   
    

//     //Drivers
//     {url:"deliver-main", component:<DeliverMain />},
//     {url:"deliver-order", component:<DeliverOrder />},
//     {url:"feedback", component:<Feedback />},

// 	/////Demo
//     { url: "container-wide", component: <Theme1 /> },
//     { url: "horizontal-sidebar", component: <Theme2 /> },
//     { url: "nav-header", component: <Theme3 /> },
//     { url: "secondary-sidebar", component: <Theme4 /> },
//     { url: "mini-sidebar", component: <Theme5/> },
//     { url: "sidebar-theme", component: <Theme6/> },
//     { url: "header-theme", component: <Theme7/> },
	
// 	/// Apps
//     { url: "app-profile", component: <AppProfile /> },
//     { url: "email-compose", component: <Compose /> },
//     { url: "email-inbox", component: <Inbox /> },
//     { url: "email-read", component: <Read /> },
//     { url: "app-calender", component: <Calendar /> },
//     { url: "post-details", component: <PostDetails /> },

//   /// Shop
//     { url: "ecom-product-grid", component: <ProductGrid /> },
//     { url: "ecom-product-list", component: <ProductList /> },
//     { url: "ecom-product-detail", component: <ProductDetail /> },
//     { url: "ecom-product-order", component: <ProductOrder /> },
//     { url: "ecom-checkout", component: <Checkout /> },
//     { url: "ecom-invoice", component: <Invoice /> },
//     { url: "ecom-customers", component: <Customers /> },
// //
//     ///// Chart
//     { url: "chart-sparkline", component: <SparklineChart /> },
//     { url: "chart-chartjs", component: <ChartJs /> },    
//     { url: "chart-apexchart", component: <ApexChart /> },
//     { url: "chart-rechart", component: <RechartJs /> },
// //
//     ///// Bootstrap
//     { url: "ui-alert", component: <UiAlert /> },
//     { url: "ui-badge", component: <UiBadge /> },
//     { url: "ui-button", component: <UiButton /> },
//     { url: "ui-modal", component: <UiModal /> },
//     { url: "ui-button-group", component: <UiButtonGroup /> },
//     { url: "ui-accordion", component: <UiAccordion /> },
//     { url: "ui-list-group", component: <UiListGroup /> },
//     { url: "ui-card", component: <UiCards />},
//     { url: "ui-carousel", component: <UiCarousel /> },
//     { url: "ui-dropdown", component: <UiDropDown /> },
//     { url: "ui-popover", component: <UiPopOver /> },
//     { url: "ui-progressbar", component: <UiProgressBar /> },
//     { url: "ui-tab", component: <UiTab /> },
//     { url: "ui-pagination", component: <UiPagination /> },
//     { url: "ui-typography", component: <UiTypography /> },
//     { url: "ui-grid", component: <UiGrid /> },
//     ///// Plugin
//     { url: "uc-select2", component: <Select2 /> },
//     { url: "uc-sweetalert", component: <MainSweetAlert /> },
//     { url: "uc-toastr", component: <Toastr /> },
//     { url: "map-jqvmap", component: <JqvMap /> },
//     { url: "uc-lightgallery", component: <Lightgallery /> },
	
	
//     ///// Widget
//     { url: "widget-basic", component: <Widget /> },

//     ///// Form
//     { url: "form-element", component: <Element /> },
//     { url: "form-wizard", component: <Wizard /> },
//     { url: "form-ckeditor", component: <CkEditor /> },
//     { url: "form-pickers", component: <Pickers /> },
//     { url: "form-validation", component: <FormValidation /> },
// //
//     ///// table
// 	  { url: 'table-filtering', component: <FilteringTable /> },
//     { url: 'table-sorting', component: <SortingTable /> },
//     { url: "table-bootstrap-basic", component: <BootstrapTable /> },

  ];
 let routePaths = allroutes?.map(route => `/${route.url}`)
  const location = useLocation()
  useEffect(() => {
    if(routePaths?.includes(location.pathname)){
      secureLocalStorage.setItem('prevRoute', location.pathname)
    }
  },[location.pathname])

  return (
    <>
        <Routes>
            <Route path='page-lock-screen' element= {<LockScreen />} />
            <Route path='page-error-400' element={<Error400/>} />
            <Route path='page-error-403' element={<Error403/>} />
            <Route path='page-error-404' element={<Error404/>} />
            <Route path='page-error-500' element={<Error500/>} />
            <Route path='page-error-503' element={<Error503/>} />
            <Route  element={<MainLayout />} > 
                {allroutes.map((data, i) => (
                  <Route
                    key={i}
                    exact
                    path={`${data.url}`}
                    element={data.component}
                  />
                ))}
            </Route>
        </Routes>
        <ScrollToTop />
        
    </>
  );
};


function MainLayout(){
  const { menuToggle } = useContext(ThemeContext);
  const {
    data,
    setData,
    selectedOrder,
    setSelectedOrder,
    showIncomingOrderModal,
    setShowIncomingOrderModal,
    fetchOrderInfo,
    setChatMessages,
    setPendingOrders,
    pendingOrders,
    autoAccept
} = useRestaurantContext()
const {userData, setUserData} = useAuthContext()
const {
  acceptOrder,
  error: acceptError,
  loading: acceptLoading
} = useAcceptOrder()
const {
  getChatImage
} = useChatScreen()
  const audioRef = useRef(new Audio('./IncomingOrder.mp3'));
  const channelRef = useRef(null);

const updateChat = async({messages = [], orderId}) => {
if (!orderId || !messages?.length) return;
setChatMessages(prevMessages => ({
  ...prevMessages,
  [orderId]: messages
}));
}

let notification = null

const handleOrderAccepted = async (incomingData) => {
  try {
    let data = secureLocalStorage.getItem('restOrders')
    data = data?.length ? JSON.parse(data) : {}
    
    let orderId = incomingData?.orderId
    let tempData = {...data}
    let order = tempData?.restaurantOrders?.find(order => order?._id === orderId)
    
    if(!order) return
    let acceptedAt= incomingData?.data?.acceptedAt
    let preparationTime = incomingData?.data?.preparationTime
          let orderIndex = -1
          tempData?.restaurantOrders?.forEach((element,idx) => {
            if(element?._id === order?._id){
              orderIndex = idx
              tempData.restaurantOrders[idx] = {
                ...tempData.restaurantOrders[idx],
                orderStatus : "ACCEPTED",
                isPending: false,
                isAccepted: true,
                acceptedAt,
                preparationTime
              }
            }
          });
          if(orderIndex === -1){
            tempData?.restaurantOrders?.push({
              ...order,
              acceptedAt,
              orderStatus: "ACCEPTED",
              isPending: false,
              isAccepted: true,
              preparationTime
            })
          }
        
          secureLocalStorage.setItem('orderData', JSON.stringify(pendingOrders?.filter(order => order?._id !== orderId)))
          setPendingOrders(pendingOrders?.filter(order => order?._id !== orderId))
          setData(tempData)
  } catch (error) {
    // console.log('error',error)
  }
}

const handleOrderStatus = async (remoteMessage) => {
 let incomingData = JSON.parse(remoteMessage?.data?.data ?? "{}")
 const orderId = incomingData?.orderId;
 if(incomingData?.status === ORDER_ACCEPTED){
   // get notifee and cancel notification
   handleOrderAccepted(incomingData)
   notification?.close(); // Close the notification manually
   return
 }
 if (!orderId) return;
 const orderIndex = data?.restaurantOrders?.findIndex(order => order?._id === orderId);
 if (orderIndex < 0) return;
 let newOrderData = await fetchOrderInfo(orderId)
 if(!newOrderData){ return }
 let tempRestaurantOrders = [...data?.restaurantOrders]
 tempRestaurantOrders[orderIndex] = newOrderData?.order
 let tempOrderData = { ...data }
 tempOrderData.restaurantOrders = tempRestaurantOrders
 setData(tempOrderData)

 let tempUser = { ...userData }
 tempUser['restaurantLogin']['chats'] = tempUser?.restaurantLogin?.chats?.map(order =>
   order?._id === incomingData?.orderId ? { ...order, status: incomingData?.status } : order
 );
 setUserData(tempUser)
  secureLocalStorage.setItem('userData', JSON.stringify(data))
  displayNotification(remoteMessage)

}


const handleOrderChat =  async (remoteMessage)  => {
  
    displayNotification(remoteMessage)
    let data = JSON.parse(remoteMessage?.data?.data ?? "{}")
    let newMessage = data?.data?.messageData?.chatData
    let orderId = data?.data?._id
    let messageCount = newMessage?.messageCount

    let savedChat = secureLocalStorage.getItem(`chat-${orderId}`)
    let messages = savedChat?.length ? JSON.parse(savedChat) : []
    // Insert the newMessage in the correct position

    for (let i = 0; i < messages?.length; i++) {
      if (newMessage?.messageCount < messages?.[i]?.messageCount) {
        messages.splice(i, 0, newMessage);
        break;
      }
    }

    if(newMessage?.imageId?.length && !newMessage?.image?.length){
      let image = await getChatImage({imageId: newMessage?.imageId})
      newMessage.image = image
      messages.push(newMessage)
    }else{
      messages.push(newMessage)
    }

    // If the newMessage has the highest messageCount, add it at the end
    if (!messages?.includes(newMessage)) {
      messages?.push(newMessage);
    }
    secureLocalStorage.setItem(`chat-${orderId}`, JSON.stringify(messages ?? []))
    updateChat({orderId, messages})

  }

  const handleDeviceChange = (messageData={}) => {
    let tempUser = { ...userData }
    tempUser['restaurantLogin']['fcmToken'] = messageData?.data?.newToken
    setUserData(tempUser)
    secureLocalStorage.setItem('userData', JSON.stringify(tempUser))
  }


const handleIncomingMessage = async (remoteMessage) => {
  const messageData = parseFCMMessage(remoteMessage)
      if(messageData?.notificationType === orderConstants.INCOMINGORDER){
        let tempData = secureLocalStorage.getItem('allOrders')
        let token = messageData?.incomingData?.data?.token
        let orderId = messageData?.incomingData?.data?.id
        let resp = null
        try {
          
          resp = await axios.get(`${orderInfoUrl}/${orderId}`,{headers: {Authorization: token}})
        } catch (error) {
          deleteMessage(remoteMessage?.id)
          return
        }
        if(resp?.status !== 200){return}
        tempData = JSON.parse(tempData)
        if(tempData?.restaurantOrders?.length){'infoMessage',
          tempData?.restaurantOrders?.push(resp?.data?.order)
        }else{
          tempData = {...tempData, restaurantOrders: [resp?.data?.order]}
        }
        setData(tempData)
        setSelectedOrder(resp?.data?.order)
        setShowIncomingOrderModal(true)
      }else if(messageData?.notificationType === ORDER_STATUS){
        handleOrderStatus(messageData)
      }else if (messageData?.notificationType === INFO_MESSAGE) {
        let data = JSON.parse(remoteMessage?.data?.data ?? "{}")
         secureLocalStorage.setItem('infoMessage', JSON.stringify(data?.data))
      }else if(messageData?.notificationType === ORDER_CHAT){
        handleOrderChat(remoteMessage)
      }else if(messageData?.notificationType === DEVICE_UPDATE){
        handleDeviceChange(messageData)
        displayNotification(remoteMessage)
      }
    deleteMessage(remoteMessage?.id)
}


const showNotification = async (message) => {
  // Check if browser supports notifications
  if (!("Notification" in window)) {
    swal("This browser does not support notifications", 'error');
    return;
  }

  

  // Check notification permission
  if (Notification.permission === "granted") {
    notification = new Notification(`New Order${autoAccept ? ' (Auto Accepted)' : ''}`, {
      body: message,
      icon: "/mainLogo.png", // Add your icon path,
      // requireInteraction: true
      requireInteraction: true
    });
  } else if (Notification.permission !== "denied") {
    // Request permission
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      notification = new Notification(`New Order${autoAccept ? ' (Auto Accepted)' : ''}`, {
        body: message,
        icon: "/mainLogo.png", // Add your icon path
        requireInteraction: true
      });
    }
  }

  if(autoAccept){
    getFirstMessage().then(message => {
      if(message){
        handleIncomingMessage(message)
      }
    })
  }

  // When user clicks on the notification
  notification.onclick = (event) => {
    // console.log('close')
    event.preventDefault(); // Prevent the browser from focusing the Notification's default action
    window.focus(); // Focus the current tab
    notification.close(); // Close the notification manually
  };
}  

useEffect(() => {
  // Setup BroadcastChannel
  const channel = new BroadcastChannel('order-updates');
  channelRef.current = channel;
  channel.onmessage = async (event) => {
    console.log('Received message from BroadcastChannel:', event.data);
    showNotification()

    if (event.data && event.data.type === 'NEW_ORDER') {
      try {
        audioRef.current.loop = true
        await audioRef.current.play();
      } catch (err) {
        console.error('Audio playback failed:', err);
      }
    }
  };

  return () => {
    channel.close(); // Always close when unmounting
  };
}, []);


  useEffect(() => {
    const unSubscribe = onMessage(messaging, (remoteMessage) => {
      handleIncomingMessage(remoteMessage)
      // ...
    });
    return unSubscribe
  },[])


  useEffect(() => {
    secureLocalStorage.setItem('allOrders',JSON.stringify(data))
  },[data])
  

  const handleFocus =async () => {
    await audioRef.current.pause()
    getFirstMessage().then(message => {
      if(message){
        handleIncomingMessage(message)
      }
    })
  }

  useEffect(() => {
    if(!showIncomingOrderModal){
      handleFocus()
    }
  },[showIncomingOrderModal])
  useEffect(() => {
    window.addEventListener('focus', handleFocus);
    // window.addEventListener('blur', handleBlur);
  
    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('focus', handleFocus);
      // window.removeEventListener('blur', handleBlur);
    };
  }, []);
  return (
    <div id="main-wrapper" className={`show ${ menuToggle ? "menu-toggle" : ""}`}>  
      <Nav />
      <div className="content-body" style={{ minHeight: window.screen.height - 45 }}>
          <div className="container">
            <Outlet />                
          </div>
      </div>
      <Footer />
    </div>
  )

};

export default Markup;
