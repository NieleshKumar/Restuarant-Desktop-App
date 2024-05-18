import moment, { duration } from 'moment'
import { MAX_TIME } from './enums'
import { BASE_URL, GET_CHAT_URL, availableDiscountOptions, availableDiscounts, availableMinimumPrice, discountDurations, offerError } from './constants'
// import messaging from '@react-native-firebase/messaging'
import axios from 'axios'
// import { Image as ImageCompressor} from 'react-native-compressor';
// import { BASE_URL } from './ApiConstants'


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
  return `data:image/*;base64,${data}`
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
