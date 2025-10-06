
export const outOfStockOptions = [
    "Turn on After 30 min.",
    "Turn on after 1 hr",
    "Turn on after 3 hr",
    "Turn on tomorrow",
    "I will turn on myself"
]
// export const BASE_URL = "http://65.0.71.199/"
export const BASE_URL = "https://www.fudeaze.com/"
// export const BASE_URL = "http://localhost:3000/"
export const WORKER_URL = "https://updatemenu.p-vams-kiran.workers.dev/"
// export const WORKER_URL = "http://localhost:8787/"
export const GET_CHAT_URL = "https://pub-5cde4534d2f7408caf448dff3ea19539.r2.dev/"
export const ORDER_CHAT_URL = "https://order-management.p-vams-kiran.workers.dev/"
// export const ORDER_CHAT_URL = "http://localhost:8787/"

export const updateFailedMsg = "Failed to update. Please try again in sometime!"
export const errFillAllFileds = "Please Fill all fields before saving"
export const closedRushHourMsg = `Can't Turn ON "Rush Hour" when Restaurant is "OFFLINE"`
export const valueToLabel = {
    name : "Name",
    price: "Price",
    foodType: "Food type",
    "Serving Info": "Serving Info",
    "Preparation time": "Preparation time",
    Category: "Category",
    timeSlot: "Time slot"
}

export const timeSlot = {
    startTime: "",
    endTime: "",
}

export const weekDays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
]

export const workingTimes = {
    from: null,
    to: null
}

export const BASE_USER_DATA = { "_id": "", "accountNumber": "", "address": "", "email": "", "fcmToken": "", "ifsc": "", "imageurl": "", "isAvailable": "", "latitude": "", "location": "", "longitude": "", "phoneNumber": "", "price": "", "rating": "", "restIndex": "", "restaurantId": "", "restaurantName": "", "rushHour": "", "tags": "", "token": "", "username": "", "website": "" }

export const BASE_BANK_INFO = {
    updated : false,
    verified: false
}

export const DEFAULT_LOCATION = {
    latitude: 13.629065,
    longitude: 79.424446,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421
}

export const DEFAULT_SIGNUP = {
    name: "",
    phoneNumber: "",
    email: "",
    password: "",
    confirmPassWord: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    location:{
        latitude:"",
        longitude:""
    },
    workingHours: [workingTimes],
    
    availableDays:[],
    availableTimes: {
        commonTimeStart: "",
        commonTimeEnd: "",
        sameAllWeek: false,
        closedDays: [],
        dayWise: weekDays?.map(day => {return {[day]:[timeSlot]}})
    },
    fssaiNo : "",
    gstNo: "",
    hotelLogo: "",
    hotelImage: ""
}

// export const placeHolderImage = require("../../assets/images/uploadImage.jpg")
// export const restIcon = require("../../assets/images/rest_icon.png")
export const placeHolderImage = ""
export const restIcon = ""
export const tokenValidTime = 89 * 60 * 1000

export const availableDiscountOptions = [
    {
        name: "Total Order Amount",
        desc: "Discount on total order Items"
    },
    {
        name: "Select Categories from Menu",
        desc: "Discount applied on items on category"
    },
    {
        name: "Select indivdual items",
        desc: "Discount applied on selected Items only"
    },
    
]

export const availableDiscounts = Array(8).fill(0).map((_,i) => `${(i * 5 + 10)}%`)
export const availableMinimumPrice = Array(8).fill(0).map((_,i) => `₹${(i * 50)}`)
export const availableMaximumDiscount = Array(8).fill(0).map((_,i) => `₹${(i * 50)}`)
export const availableMinimumBuy = Array(8).fill(0).map((_,i) => `${(i) + 1}`)
export const availableMinimumGet = Array(8).fill(0).map((_,i) => `${(i) + 1}`)
export const discountDurations = Array(6).fill(0).map((_,i) => `${i +1}hr`)
export const rupeeSymbol = "₹"
export const tokenValidityTime = 90 * 60 * 1000

export const INITIAL_OFFER = {
    selectedIndex: null,
    discount: null,
    minimumPricing: null,
    duration: null,
    fixedDiscount : null,
    minimumBuy : null,
    maximumGet : null,
    maximumDiscount : null
    
}
export const DEFAULT_IMAGE_SIZE = 15
export const BASE_PROMO_INSIGHTS = {
    promoIndex : 0,
    totalViews : 100,
    totalClicks : 20,
    ordersPlaced : 5,
    revenueFromPromo : 2000,
    startTime: new Date(),
    offerInfo: INITIAL_OFFER
}

export const promos = [
    {
        name: "Discount Items",
        desc: "Run discount prices on you food items to increase sales",
        icon: "tag-arrow-down",
        color: 'purple'
    },
    {
        name: "Fixed Discount",
        desc: "Add a fixed discount to attract customers more like ₹100 Off. ",
        icon: 'brightness-percent',
        color: 'orange'
    },
    {
        name: "Buy 1 - Get 1",
        desc: "Most customers Look for these in the menu",
        icon: "food",
        color: "green"
    },
]
export const rushHourPromo =
    {
        name: "RushHour",
        desc: "Boost sales Instantly and clear left over dishes",
        icon: "fire",
        color: 'red'
    }
    export const MENU_URL =  "https://pub-ebf0c51b48d248e1a8c205d1b9b1c39c.r2.dev/65b94392dc604afdbe31b238/menu.json"
    export const IMAGES_URL =  "https://pub-ebf0c51b48d248e1a8c205d1b9b1c39c.r2.dev/65b94392dc604afdbe31b238/images.json"
    export const MENU_URL_BASE =  "https://pub-ebf0c51b48d248e1a8c205d1b9b1c39c.r2.dev"
    export const IMAGES_URL_BASE =  "https://pub-ebf0c51b48d248e1a8c205d1b9b1c39c.r2.dev"
    export const TRANSACTIONS_URL_BASE =  "https://pub-ebf0c51b48d248e1a8c205d1b9b1c39c.r2.dev"

// delete below
export const dummyNotification = {"sentTime":1700559994250,"data":{"restaurantId":"655b545aecea0115a302b474","orderStatus":"PENDING","paymentStatus":"false","riderId":"","orderAmount":"0","insertedId":"655c7c7a690cf5a6c6123d98","createdAt":"Tue Nov 21 2023","items":"[{\"itemData\":{\"Category\":0,\"ingredient\":[{\"price\":\"3.00\",\"name\":\"at\"}],\"Serving Info\":6,\"foodType\":0,\"timeSlot\":[{\"from\":\"2023-09-04T18:28:05.691Z\",\"to\":\"2023-09-26T07:42:39.673Z\"}],\"Preparation time\":7,\"variantIndex\":0,\"price\":\"109.00\",\"qty\":2,\"name\":\"Refined Frozen Car\",\"variant\":[{\"price\":\"37.00\",\"name\":\"fugit\"},{\"price\":\"29.00\",\"name\":\"autem\"}],\"variantPrice\":37,\"availabeAllDay\":false},\"cIndex\":0,\"id\":\"7a459ef2-a5a4-4f88-999f-b22830ef0492\",\"iIndex\":0},{\"itemData\":{\"Category\":0,\"ingredient\":[{\"price\":\"31.00\",\"name\":\"deserunt\"}],\"Serving Info\":9,\"foodType\":2,\"timeSlot\":[{\"from\":\"2023-09-07T00:46:52.537Z\",\"to\":\"2023-09-15T20:29:31.517Z\"}],\"Preparation time\":8,\"variantIndex\":0,\"price\":\"177.00\",\"qty\":2,\"name\":\"Licensed Frozen Mouse\",\"variant\":[{\"price\":\"4.00\",\"name\":\"illum\"},{\"price\":\"30.00\",\"name\":\"porro\"}],\"variantPrice\":4,\"availabeAllDay\":false},\"cIndex\":0,\"id\":\"9c99249a-1885-4edd-9813-c5de8c9ff998\",\"iIndex\":1}]","paymentMethod":"UPI","isActive":"true","userId":"65588222aceb342492a6219f","restaurant":"{\"address\":\"aaa\",\"name\":\"ranodm restaurant\",\"location\":[13,13],\"_id\":\"655b545aecea0115a302b474\"}","status":"Active","isPickedUp":"false","acceptedAt":"","deliveryAddress":"{\"deliveryAddress\":\"ada\\nasdsad\\n\",\"location\":{\"lon\":13.5,\"lat\":13.5},\"label\":\"jjnj\"}","rider":"{\"name\":\"\",\"available\":false,\"_id\":\"null\",\"username\":\"\"}","isRinged":"false","tipping":"20","orderDate":"Tue Nov 21 2023","user":"{\"phone\":\"7095676436\",\"_id\":\"65588222aceb342492a6219f\",\"email\":\"vpvamsi@gmail.com\"}","orderId":"1700559994164","deliveryCharges":"25"},"messageId":"0:1700559994280898%92bc7175f9fd7ecd","ttl":2419200,"from":"600069724003"}

// delete below

export const dummyINC = {"activeBar":0,"orderData":{"_id":"655bb26874c6ca3767a620af","orderId":1700508264879,"restaurant":{"_id":"655b545aecea0115a302b474","address":"aaa","location":[13,13],"name":"ranodm restaurant"},"deliveryAddress":{"deliveryAddress":"ada\nasdsad\n","label":"jjnj","location":{"lat":13.5,"lon":13.5}},"items":[{"id":"7a459ef2-a5a4-4f88-999f-b22830ef0492","itemData":{"Category":0,"Preparation time":7,"Serving Info":6,"availabeAllDay":false,"foodType":0,"ingredient":[{"name":"at","price":"3.00"}],"name":"Refined Frozen Car","price":"109.00","timeSlot":[{"from":"2023-09-04T18:28:05.691Z","to":"2023-09-26T07:42:39.673Z"}],"variant":[{"name":"fugit","price":"37.00"},{"name":"autem","price":"29.00"}],"qty":1,"variantPrice":37,"variantIndex":0},"cIndex":0,"iIndex":0}],"user":{"_id":"65588222aceb342492a6219f","email":"vpvamsi@gmail.com","phone":"7095676436"},"paymentMethod":"UPI","orderAmount":0,"orderStatus":"PENDING","tipping":20,"taxationAmount":null,"status":"Active","paymentStatus":false,"reason":null,"isActive":true,"createdAt":"Tue Nov 21 2023","orderDate":"Tue Nov 21 2023","deliveryCharges":25,"isPickedUp":false,"preparationTime":null,"acceptedAt":"","isRinged":false,"rider":{"_id":"null","name":"","username":"","available":false},"restaurantId":"655b545aecea0115a302b474","userId":"65588222aceb342492a6219f","riderId":""},"remainingTime":-1889461,"createdAt":"Tue Nov 21 2023","MAX_TIME":120,"acceptanceTime":-1889581,"preparationTime":null,"isRinged":false}

export const fuseOptions = {
	// isCaseSensitive: false,
	// includeScore: false,
	shouldSort: true,
	// includeMatches: false,
	// findAllMatches: false,
	// minMatchCharLength: 1,
	// location: 0,
	// threshold: 0.6,
	// distance: 100,
	// useExtendedSearch: false,
	// ignoreLocation: false,
	// ignoreFieldNorm: false,
	// fieldNormWeight: 1,
	keys: [
        "name"
	]
};

export const fuseOrderOptions = {
	// isCaseSensitive: false,
	// includeScore: false,
	shouldSort: true,
	// includeMatches: false,
	// findAllMatches: false,
	// minMatchCharLength: 1,
	// location: 0,
	// threshold: 0.6,
	// distance: 100,
	// useExtendedSearch: false,
	// ignoreLocation: false,
	// ignoreFieldNorm: false,
    // fieldNormWeight: 1,
    keys: [
        "orderId",
        "customer",
        "userPhone",
        "rider",
        "riderPhone",
        "items.item"
    ]
};



export const RUPEE = "₹"

export const withDrawSuccessMessage = "Your request for money withdrawl has been sent. Check your email for further details."

export const withDrawFailedMessage = "Failed to process request. Please contact support"

export const noAuthenticationMessage = "Mobile should have authentication to withdraw money. Please add mobile lock"

export const reportIssues = [
    {label: "Issue with customer", value: 'customerIssue'},
    {label: "Issue with Rider", value: 'riderIssue'},
    {label: "App related", value: 'appRelated'},
    {label: "Payment", value: "payments"},
    {label : "Account", value: "account"}
]

export const REPORT_IMAGE_COUNT = 6
export const MIN_WITHDRAW_AMOUNT = 1000

export const RUSH_HOUR = "rushHour"
export const RESTAURANT_REVIEW = "restaurantReview"
export const RIDER_REVIEW = "riderReview"
export const ORDER_STATUS = "orderStatus"
export const ORDER_DELAY = "orderDelay"
export const ORDER_CHAT = 'orderChat'
export const INFO_MESSAGE = 'info'
export const GENERAL = 'general'
export const DEVICE_UPDATE = 'deviceChange'
export const INCOMING_ORDER = "INCOMINGORDER"
export const ORDER_ACCEPTED = "ACCEPTED"

export const notificationRoutes = {
    [RUSH_HOUR] : 'RushhourRestaurant',
    [RESTAURANT_REVIEW] : 'RestaurantReview',
    [RIDER_REVIEW] : 'Review',
    [ORDER_STATUS] : 'IncomingOrder',
    [ORDER_CHAT]: 'Chat'
}

export const NOTIFICATION_CONSTANTS = {
    title : "You have a new notification"
}

export const orderConstants = {
    PICKUP: "PICKUP",
    DLEIVER: "DELIVER",
    INCOMINGORDER : 'INCOMINGORDER'
  }
export const offerError = {
    menuNotSelected : "Please select the items to offer is applicable",
    discount : "Please select discount",
    fixedDiscount: "Please select Fixed discount",
    minimumPricing: "Please select minimum price",
    minimumBuy : "Please select minimun Buy quantity",
    maximumGet : "Please select maximum Get quantity",
    maximumDiscount : "Please select maximum discount price",
    duration: "Please select offer duration"
}

export const rejectReasons = [
    "Kitchen Busy",
    "Item unavailable",
    "App issue",
    "Customer requested cancellation",
    "Safety issue",
    "Incorrect order",
    "Other"
]

export const refundOptions = [
    "Full(Food and delivey charges)",
    "Only food charges",
    "Enter manually"
]

export const orderTabs = [
    "New Orders",
    "Processing",
    "Completed"
]

export const BASE_ITEM  = {
    'id' : "", 
    'itemData': {
        "name": "",
        "itemId": "",
        "price": 0,
        "desc": "",
        "vegNonVeg": "",
        "tags": [],
        "rating": null,
        "item_image_url": "",
        "image": "",
        "Category": 0,
        "foodType": 0,
        "Serving Info": "",
        "Preparation time": 0,
        "availabeAllDay": "",
        "description": "",
        "imageAsset": ""
    }
    
}

export const baseItemData = {
    "Category": 0,
    "Preparation time": 2,
    "Serving Info": 2,
    "availabeAllDay": false,
    "foodType": 0,
    "ingredient": {
      "ingredients" :[
        {
            "name": "",
            "price": ""
        }
    ],
    "min": null,
    "max": null
  },
    "ingredientsMandatory" : false,
    "name": "",
    "price": "",
    "timeSlot": [
        {
            "from": null,
            "to": null
        }
    ],
    "variant": [
        {
            "name": "",
            "price": ""
        }
    ],
    "variantMandatory" : false,
    "image": "",
    "imageAsset": null
  }

  export const orderInfoUrl = `${BASE_URL}orders/orderInfo`


  export const AUTO_ACCEPT_INTERVAL = 15