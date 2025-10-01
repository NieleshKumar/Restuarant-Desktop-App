import moment, { duration } from 'moment'
import { MAX_TIME } from './enums'
import { BASE_URL, GET_CHAT_URL, IMAGES_URL_BASE, MENU_URL_BASE, availableDiscountOptions, availableDiscounts, availableMinimumPrice, baseItemData, discountDurations, offerError } from './constants'
// import messaging from '@react-native-firebase/messaging'
import axios from 'axios'
import swal from 'sweetalert'
import secureLocalStorage from 'react-secure-storage'
// import { Image as ImageCompressor} from 'react-native-compressor';
// import { BASE_URL } from './ApiConstants'
import { isEqual } from 'lodash';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const messaging = null

export const getRemainingTime = (createdAt) => {
    const timeNow = new Date()
    const createdTime = new Date(createdAt)
    return moment(createdTime).add(MAX_TIME, 'seconds').diff(timeNow, 'seconds')
}

export const getAcceptanceTime = (orderDate) => {
    const timeNow = new Date()
    const date = new Date(orderDate)
    const acceptanceTime = moment(date).diff(timeNow, 'seconds')
}

export const convertData = (data) => {

    let convertedData = {}

    Object.keys(data).forEach(key => {
      let value = null
      try {
        value = JSON.parse(data[key])
      } catch (error) {
        value = data[key]
      } 
      convertedData = {...convertedData, [key]: value}
    })
    return convertedData
}

export const getOfferText = (offerData) => {
  let offerText =  {
    ...offerData,
    "discount": availableDiscounts[offerData?.discount ?? 0], 
    "duration": discountDurations[offerData?.duration ?? 0], 
    "minimumPricing": availableMinimumPrice[offerData?.minimumPricing ?? 0], 
    "selectedIndex": availableDiscountOptions[offerData?.selectedIndex ?? 0]
    
  }
  return offerText
}

export const getToken = async (oldData,callback) => {
  const deviceId = await messaging().getToken()
  const ApiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 15 * 1000,
    // headers: {
    //     // Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im93bmVyMiIsImlhdCI6MTY5MzI0MjM5MSwiZXhwIjoxNjkzMjQ3NzkxfQ.DqSkOIptfNLdnlavpTGFlHoL4FeH82OTszXeOQwDZLw"
    //     Authorization: userData?.restaurantLogin?.token
    // }
})
    ApiClient.post('/business/business/token',{
      refreshToken : oldData?.refreshToken,
      deviceId
    }).then(
      res => {
        let authToken = res?.data?.authToken
        oldData['authToken'] = authToken
        callback(oldData)
      }
    ).catch(err => {})
    .finally(() => {

    }
    // setLoading(false)
    )
}

export const intialiseSearchData = (menu = []) => {
  let searchData = []
  menu?.forEach((category, cIndex) => {
    category?.items?.forEach((item,iIndex) => {
      searchData.push({
        name: item?.itemData?.name,
        cIndex: cIndex,
        iIndex: iIndex,
        type: 'item',
        id: item?.id
      })
    })
  })
  return searchData
}
export const intialiseOrderSearchData = (orders = []) => {
  let searchData = []
  orders?.forEach((order, index) => {
    
      searchData.push({
        orderId: order?.orderId,
        index,
        customer: order?.user?.name,
        userPhone: order?.user?.phone,
        rider: order?.rider?.name,
        riderPhone: order?.rider?.phoneNumber,
        items: order?.items?.map(item => {return {item: item?.name}})
    })
  })
  return searchData
}

export function generateRandomCode() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const codeLength = 6;
  let result = '';

  for (let i = 0; i < codeLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }

  return result;
}

export const getBase64Image = (data) => {
  return data?.slice(0,10) === "data:image" ?
   data : `data:image/*;base64,${data}`
}
// todo add ImageCompressor
// export const compressImage = async (path, quality) => {
//   try {

//     const compressedImage =await ImageCompressor.compress(path,{

//         quality: quality/100,
//         returnableOutputType: 'base64'
//     })
//     // await Compressor.compress(path, {
//     // });
//     // compressedImage

//     return compressedImage;
//   } catch (error) {
//     console.error('Error compressing image: ', error);
//   }
// };

export const getBase64ImageSize = (base64String) => {

  var stringLength = base64String?.length;
  
  var sizeInBytes = 4 * Math.ceil((stringLength / 3))*0.5624896334383812;
  var sizeInKb=sizeInBytes/1020;
  return sizeInKb
}

export const menuToImageMapper = (menu, imageData) => {
  let newMenu = [...menu]
  menu?.forEach((category, cIndex) => {
    category?.items?.forEach((item,iIndex) => {
      if(imageData?.[item?.id]?.length){
        try{
          // console.log("abc", newMenu[cIndex]['items'][iIndex])
          newMenu[cIndex]['items'][iIndex]['itemData']['image'] = "abc"
          newMenu[cIndex]['items'][iIndex]['itemData']['imageAsset'] = imageData?.[item?.id]
        }catch (error) {
          console.log(error)
          // console.log({cIndex, iIndex})
        }
      }
    })
  })
  return newMenu
}

export const getChatUrl  = (orderId) => {
  return `${GET_CHAT_URL}${orderId}/chat.json`
}

export const convertStatus = (value) => {
  return value?.slice(0,1) + value?.slice(1)?.toLowerCase()
}

export const isOfferDataInvalid = (offerData, promoIndex) => {
  if(offerData?.selectedIndex === null){
    return offerError.menuNotSelected
  }
  if(promoIndex === 0 && offerData?.discount === null){
    return offerError.discount
  }
  if(promoIndex === 1 && offerData?.fixedDiscount === null){
    return offerError.fixedDiscount
  } 

  if(promoIndex < 2 && offerData?.minimumPricing === null){
    return offerError.minimumPricing
  }
  if(promoIndex === 2 && offerData?.minimumBuy === null){
    return offerError.minimumBuy
  }
  if(promoIndex === 2 && offerData?.maximumGet === null){
    return offerError.maximumGet
  }
  if(offerData?.maximumDiscount === null){
    return offerError.maximumDiscount
  }

  if(offerData?.duration === null){
    return offerError.duration
  }
  return false
}

export const hasValue = (value) => {
  return value !== null && value !==  undefined
}

export function formatTimeString(timeStr) {
  // Split the input string into hours and minutes
  const [hours, minutes] = timeStr.split(':').map(Number);

  // Create a new Date object
  const date = new Date();

  // Set the hours and minutes on the date object
  date.setHours(hours);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);

  // Format hours and minutes into a string
  const formattedHours = String(date.getHours()).padStart(2, '0');
  const formattedMinutes = String(date.getMinutes()).padStart(2, '0');

  // Combine the formatted hours and minutes
  const formattedTimeString = `${formattedHours}:${formattedMinutes}`;

  return formattedTimeString;
}

export default function validateItemData(item) {

  // let valid = true
  if(!item?.name?.length) return {valid: false, error: 'name'}
  if(!item?.price) return {valid: false, error: 'price'}
  if(item?.foodType === undefined)return {valid: false, error: 'foodType'}
  if(item?.["Serving Info"] === undefined)return {valid: false, error: 'Serving Info'}
  if(item?.["Preparation time"] === undefined)return {valid: false, error: 'Preparation time'}
  if(item?.Category === undefined)return {valid: false, error: 'Category'}
  if(!(item?.availabeAllDay || item?.timeSlot?.length))return {valid: false, error: 'timeSlot'}

  return { valid: true,  error: ''}
}

export const parseFCMMessage = (remoteMessage) => {
  let incomingData = JSON.parse(remoteMessage?.data?.data ?? '{}')
  let notificationType = incomingData?.data?.type ?? incomingData?.type
  return {incomingData, notificationType}

}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("FCMDatabase", 1);

    request.onerror = event => reject(event.target.error);
    request.onsuccess = event => resolve(event.target.result);

    request.onupgradeneeded = event => {
      const db = event.target.result;
      db.createObjectStore("Messages", { keyPath: "id", autoIncrement: true });
    };
  });
}

// Retrieve messages from IndexedDB
export function retrieveMessages() {
  return openDatabase().then(db => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(["Messages"], "readonly");
      const objectStore = transaction.objectStore("Messages");
      const request = objectStore.getAll();

      request.onsuccess = event => resolve(event.target.result);
      request.onerror = event => reject(event.target.error);
    });
  });
}

export function getFirstMessage() {
  return openDatabase().then(db => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(["Messages"], "readonly");
    const objectStore = transaction.objectStore("Messages");
    const request = objectStore.openCursor();

    request.onsuccess = event => {
      const cursor = event.target.result;
      if (cursor) {
        resolve(cursor.value); // Retrieve the first message
      } else {
        resolve(null); // No messages in the store
      }
    };

    request.onerror = event => reject(event.target.error);
  });
});
}

// Delete a message from IndexedDB
export function deleteMessage( id) {
  return openDatabase().then(db => {
   
  return new Promise((resolve, reject) => {
    try {
      
      const transaction = db.transaction(["Messages"], "readwrite");
      const objectStore = transaction.objectStore("Messages");
      const request = objectStore.delete(id);
  
      request.onsuccess = () => resolve();
      request.onerror = event => reject(event.target.error);
    } catch (error) {
        resolve(false)
    }
  });
});
}

export function notificationFailed (msg = null) {
  swal(` ${msg ?? "Login failed"}`, `
  Notification permission not granted\n 
  1. Open your browser settings.\n
  2. Navigate to Privacy and Security settings.\n
  3. Find the Notifications section.\n
  4. Allow notifications for this site.\n`, "info")
}

export async function getNotificationPermission(callback = () => { }, failMsg = null) {
  if (Notification.permission === 'granted') {
    callback()
    return
  }
  swal({
    title: "Notifications need to be allowed to Login",
    text:
      `Please allow notifications to continue`,
    icon: "info",
    buttons: true,
    dangerMode: true,
  }).then((res) => {
    if (res) {
      requestPermission().then(res => {
        if (res && Notification.permission === 'granted') {
          callback()
        }
        else {
          notificationFailed(failMsg)
        }
      })
    } else {
    }
  })
}

const getRandomInt = (min, max, multiple = 1) => {
  const random = Math.floor(Math.random() * ((max - min + 1) / multiple)) * multiple + min;
  return random;
};

export function generateFakeOrders() {
  let fakeOrder = require("../../src/dummyData/fakeOrder2.json")
  let fakeOrders = []
  for(let i = 0; i < 10; i++){
    let newOrder = {...fakeOrder}
    const orderStatus = Math.random() < 0.5 ? 'PENDING' : 'ACCEPTED';
    const now = Date.now();
    if (orderStatus === 'PENDING') {
      newOrder = {
        ...newOrder,
        orderId: newOrder?.orderId + i,
        orderStatus,
        createdAt: now - getRandomInt(0, 30000), // within past 30 seconds
      };
    } else {
      newOrder = {
        ...newOrder,
        orderId: newOrder?.orderId + i,
        orderStatus,
        acceptedAt: now,
        preparationTime: getRandomInt(5, 60, 5), // multiples of 5 between 5 and 60
      };
    }
    fakeOrders.push(newOrder)
  }
  return fakeOrders
}

export const setNextTimer = (orders, setOrders = () => {}, timerId, setTimerId) => {
  if (timerId) {
    clearTimeout(timerId);
  }
  let sortedOrders = [...orders].sort((a, b) => {
    const now = Date.now();
    const timeA = a.orderStatus === 'PENDING'
      ? a.createdAt + 30000 - now
      : a.acceptedAt + a.preparationTime * 1000 - now;
    const timeB = b.orderStatus === 'PENDING'
      ? b.createdAt + 30000 - now
      : b.acceptedAt + b.preparationTime * 1000 - now;
    return timeA - timeB;
  });
  sortedOrders = sortedOrders?.filter(o =>  o.orderStatus !== "COMPLETED")
  if (sortedOrders.length === 0)  {console.log('All done'); return;}

  const nextOrder = sortedOrders[0];
  const now = Date.now();
  const nextTime = nextOrder.orderStatus === 'PENDING'
    ? nextOrder.createdAt + 30000 - now
    : nextOrder.acceptedAt + nextOrder.preparationTime * 1000 - now;

  console.log(`Setting timer for Order ${nextOrder.orderId} with status ${nextOrder.orderStatus} in ${nextTime/1000} secs`);

  const timer = setTimeout(() => {
    setOrders(prevOrders => {
      const updatedOrders = prevOrders.filter(o => o.orderId !== nextOrder.orderId && o.orderStatus !== "COMPLETED");
      const order = prevOrders.find(o => o.orderId === nextOrder.orderId);
      if (order && order.orderStatus === nextOrder.orderStatus && order.orderStatus !== "COMPLETED") {
        console.log(`Order ${order.orderId} with status ${order.orderStatus} is being logged.`);
      }
      return updatedOrders;
    });
  }, nextTime);

  setTimerId(timer);
};

export const intializeLocalStorage = () =>{
  secureLocalStorage.removeItem('lastFetchOrder')
}

export const isMenuEqual2 = (menu1, menu2) => {

  let valueUnchanged = true

  if (menu1?.length !== menu2?.length) { return false }

  menu1.forEach((category, cIndex) => {
    if (valueUnchanged) {
      if (category?.available !== menu2?.[cIndex]?.available) {
        valueUnchanged = false
      } else {
        category?.items?.forEach((item, iIndex) => {
          if (valueUnchanged) {

            if (item?.available !== menu2?.[cIndex]?.['items']?.[iIndex]?.available) {
              valueUnchanged = false
            }
          }
        })
      }
    }
  })
  return valueUnchanged
}

export const getMenuChanges = (menu1, menu2) => {
  const changes = [];

  if (menu1?.length !== menu2?.length) {
    throw new Error("Menus have different lengths. Cannot compare.");
  }

  menu1.forEach((category, cIndex) => {
    const categoryChanged = (
      category?.available !== menu2?.[cIndex]?.available ||
      category?.category !== menu2?.[cIndex]?.name
    );

    if (categoryChanged) {
      // If the category has changed, update all items in that category
      category?.items?.forEach((item) => {
        changes.push({
          itemId: item?.id,
          available: menu2?.[cIndex]?.available // Set to the new category's availability
        });
      });
    } else {
      // If the category has not changed, check individual items
      category?.items?.forEach((item, iIndex) => {
        const itemChanged = (
          item?.available !== menu2?.[cIndex]?.items?.[iIndex]?.available ||
          item?.name !== menu2?.[cIndex]?.items?.[iIndex]?.itemData?.name
        );

        if (itemChanged) {
          changes.push({
            itemId: item?.id,
            available: menu2?.[cIndex]?.items?.[iIndex]?.available // Set to the new item's availability
          });
        }
      });
    }
  });

  return changes;
};


export const getPrepTime = (time) => {
  if(!time) return 0
  return parseInt(time) * 60 * 1000
}


export const validateEditedUserData = (userData) =>{
  
  let keys = [
    "restaurantName",
    "addressLine1",
    "city",
    "username",
    "fssaiNo",
    "gst",
    "location",
    "phoneNumber",
    "hotelImage",
    "hotelLogo"
   ]

   keys.forEach(key => {
    if(!userData[key]){
      return {error: true, message: `${key} is required`}
    }
   })

   return {error: false}


}

export const getMenuUrl = (id) => {
  return `${MENU_URL_BASE}/${id}/menu.json`
}

export const getImagesUrl = (id) => {
  return `${IMAGES_URL_BASE}/${id}/images.json`
}

export const getBaseItemData = (online) => {
  return {
    ...baseItemData,
    resAvailable: online
  }
}

export const getBaseItemDataCategory = (online, category) => {
  return {
    ...baseItemData,
    Category: category,
    resAvailable: online
  }
}

export const getOrderChatList = (liveOrders = [], chatOrders = []) => {
  let ordersChatList = []
  let addedOrders = []
  liveOrders?.forEach(order => {
    if(!addedOrders?.includes(order?._id)){
      ordersChatList.push({
        id: order?._id,
        name: `#${order?.orderId}`,
        lastMessage: order?.orderStatus,
        unread: true,
        orderNumber: order?.orderId
    })
      addedOrders.push(order?._id)
    }
  })
  chatOrders?.forEach(order => {
    if(!addedOrders?.includes(order?._id)){
      ordersChatList.push({
        id: order?._id,
        name: `#${order?.orderId}`,
        lastMessage: order?.orderStatus,
        unread: true,
        orderNumber: order?.orderId
    })
      addedOrders.push(order?.id)
    }
  })
  return ordersChatList
}

export const roundNumber = (number, decimalPlaces = 2) => {
  return !number ? "N/A" : Number(number ?? 0)?.toFixed(decimalPlaces)
}

export const isMenuEqual = (menu1, menu2) => {
  
  return isEqual(menu1, menu2)
  let valueUnchanged = true

  if (menu1?.length !== menu2?.length) { return false }

  menu1.forEach((category, cIndex) => {
    if (valueUnchanged) {
      
      if (category?.available !== menu2?.[cIndex]?.available || category?.category !== menu2?.[cIndex]?.name) {
        
        valueUnchanged = false
      } else {
        category?.items?.forEach((item, iIndex) => {
          
          if (valueUnchanged) {
            if (
              item?.available !== menu2?.[cIndex]?.['items']?.[iIndex]?.available || 
              item?.name !== menu2?.[cIndex]?.['items']?.[iIndex]?.itemData?.name
            ) {
              
              valueUnchanged = false
            }
          }
        })
      }
    }
  })
  return valueUnchanged
}

export const spaces = (count) => {
  return Array(count).fill('\u00A0').join('')
}

export function formatTimestamp(timestamp, onlyDate = false, onlyTime = false) {
  const date = new Date(timestamp);
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
  const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  
  return onlyDate ? `${formattedDate}` : onlyTime ? `${formattedTime}` :  `${formattedDate}, ${formattedTime}`;
}


export async function displayNotification(remoteMessage = null, callback = () => { }) {
  const data = JSON.parse(remoteMessage?.data?.data ?? "{}")
  let title = data?.title ?? data?.info?.title ?? data?.data?.title ?? NOTIFICATION_CONSTANTS.title
  let body = data?.message ?? data?.info?.message ?? data?.data?.message
  toast.info(title, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  })
}

export const printOrder = async () => {
  
}

export const deepClone = obj => JSON.parse(JSON.stringify(obj))