import React, { useState, useEffect, useContext } from 'react'
import { useAuthContext } from '../context/auth'
import { Restaurant } from '../context'
import useApiClient from './ApiClient'
import secureLocalStorage from 'react-secure-storage'
import { ORDER_CHAT, ORDER_CHAT_URL } from '../utilities/constants'
import { getChatUrl } from '../utilities/commonUtilities'
import { colors } from '../utilities/colors'

export const useChatScreen = () => {
    const { isLoggedIn, userData, isAppReady } = useAuthContext()
    const { chatMessages, setChatMessages } = useContext(Restaurant.Context)
    const [messages, setMessages] = useState([])
    const { orderClient, ApiClient } = useApiClient()
    const [inputMessage, setInputMessage] = useState(null)
    const [image, setImage] = useState([])
    // const [phone] = useState(route.params?.phoneNumber)
    const [orderChats, setOrderChats] = useState({})
    const [chatLoading, setChatLoading] = useState(false)
    const [orderId, setOrderId] = useState(null)
    // const { subscribeToMore: subscribeToMessages, data } = useQuery(
    //   gql`
    //     ${chat}
    //   `,
    //   {
    //     variables: { order: orderId },
    //     fetchPolicy: 'network-only',
    //     onError
    //   }
    // )
    // const [send] = useMutation(
    //   gql`
    //     ${sendChatMessage}
    //   `,
    //   { onCompleted, onError }
    // )

    const send = async (payload) => {
        let serverResponse = await ApiClient.post('/orders/orderChat', payload)
        if (!serverResponse.status === 200) {
            toast("Failed to send Message", 'error')
            // setLoadingChat(false)
            return false
        }

        let messageCount = serverResponse?.data?.messageCount
        payload.chatData['messageCount'] = messageCount ?? 0
        orderClient.post(ORDER_CHAT_URL, payload)
            .then(res => {
                // console.log('success')
            })
            .catch(err => {
                console.log(err)
                // console.log('fail')
            })
    }

    const [chatData, setChatData] = useState([])
    // useEffect(() => {
    //   if (chatData?.length) {
    //     setMessages(
    //       chatData.chat.map(message => ({
    //         _id: message.id,
    //         text: message.message,
    //         createdAt: message.createdAt,
    //         user: {
    //           _id: message.user.id,
    //           name: message.user.name
    //         }
    //       }))
    //     )
    //   }
    // }, [chatData])

    function onCompleted({ sendChatMessage: messageResult }) {
        if (!messageResult?.success) {
            Alert.alert('Error', messageResult.message)
        }
    }
    function onError(error) {
        Alert.alert('Error', error.message)
    }
    // useEffect(() => {
    //   const unsubscribe = subscribeToMessages({
    //     document: gql`
    //       ${subscriptionNewMessage}
    //     `,
    //     variables: { order: orderId },
    //     updateQuery: (prev, { subscriptionData }) => {
    //       if (!subscriptionData.data) return prev
    //       return {
    //         chat: [...prev.chat, subscriptionData.data.subscriptionNewMessage]
    //       }
    //     }
    //   })
    //   return unsubscribe
    // })

    useEffect(() => {
        if (messages?.length !== chatMessages?.[orderId]?.length) {
            setMessages(chatMessages?.[orderId])

        }

    }, [chatMessages])

    // useLayoutEffect(() => {
    //     navigation.setOptions({
    //         headerStyle: {
    //             backgroundColor: colors.white
    //         },
    //         headerTitleStyle: {
    //             fontSize: 20,
    //             fontWeight: 'bold',
    //             color: colors.primary
    //         },
    //         headerLeft: () => (
    //             <Ionicons
    //                 name="chevron-back"
    //                 size={26}
    //                 color={colors.white}
    //                 style={{
    //                     marginLeft: 10,
    //                     backgroundColor: colors.black,
    //                     borderRadius: 5,
    //                     overflow: 'hidden'
    //                 }}
    //                 onPress={() => navigation.goBack()}
    //             />
    //         ),
    //         headerRight: () => (
    //             <FontAwesome5
    //                 name="phone-alt"
    //                 size={20}
    //                 color={colors.white}
    //                 style={{
    //                     marginRight: 10,
    //                     backgroundColor: colors.black,
    //                     padding: 3,
    //                     borderRadius: 5,
    //                     overflow: 'hidden'
    //                 }}
    //                 onPress={() => callNumber(phone)}
    //             />
    //         ),
    //         headerTitle: 'Contact Customer'
    //     })
    // }, [navigation])

    const onSend = ({ orderId, message = null }) => {
        try {

            let restaurantId = userData?.restaurantLogin?.restaurantId
            let restaurantname = userData?.restaurantLogin?.restaurantName
            if (!inputMessage?.length && !message) { return }

            let messageObject = message === null ? {
                id: Math.random().toString(36).substring(7),
                _id: Math.random().toString(36).substring(7),
                text: inputMessage,
                createdAt: new Date().valueOf(),
                user: {
                    _id: restaurantId,
                    name: restaurantname,
                    type: "restaurant"
                }
            } : message
            let tempMessages = messages?.length ? [...messages] : []
            setMessages([messageObject, ...tempMessages])
            let tempChatMessages = chatMessages ?? {}
            tempChatMessages[orderId] = [messageObject, ...tempMessages]
            setChatMessages(tempChatMessages)
            send({
                id: orderId,
                chatData: messageObject,
                type: 'updateMessage'

            })
            saveChat(orderId, [messageObject, ...tempMessages])
            setInputMessage(null)
            setImage([])
        } catch (error) {
            console.log(error)
        }
    }

    const checkStoredChat = (orderId, api) => {

        return new Promise(async (resolve, reject) => {
            if (api) { return resolve(false) }
            let storedText = secureLocalStorage.getItem(ORDER_CHAT)
            storedText = storedText?.length ? JSON.parse(storedText) : null
            let res = secureLocalStorage.getItem(`chat-${orderId}`)

            if (res?.length) {
                let resData = JSON.parse(res)
                if (!resData) { resolve(false) }
                if (storedText?.id === orderId) {
                    resData = [storedText?.chatData, ...resData]
                }
                resolve(resData.reverse())
            } else {
                resolve(false)
            }

        })
    }

    const saveChat = (orderId, chat) => {
        return new Promise((resolve, reject) => {
            let res = secureLocalStorage.setItem(`chat-${orderId}`, JSON.stringify(chat ?? {}))
            if (res?.length) {
                resolve(true)
            } else {
                resolve(false)
            }

        })
    }


    const checkLocalImage = (orderId, imageId) => {
        return new Promise((resolve, reject) => {
            let res = secureLocalStorage.getItem(`image-${orderId}-${imageId}`)

            if (res?.length) {
                resolve(res)
            } else {
                resolve(false)
            }

        })
    }


    const getChatImage = ({ orderId, imageId }) => {
        return new Promise((resolve, reject) => {
            checkLocalImage(orderId, imageId).then(res => {
                if (res?.length) {
                    resolve(res)
                } else {
                    ApiClient.get(`/orders/getChatImage/${imageId}`)
                        .then(res => {
                            secureLocalStorage.setItem(`image-${orderId}-${imageId}`, res?.data?.image)
                            resolve(res?.data)
                        }).catch(err => {
                            console.log(err)
                            resolve(false)
                        })
                }
            })
        })
    }


    const getChats = ({ orderId, api = false }) => {
        setChatLoading(true)
        setOrderId(orderId)
        return new Promise((resolve, reject) => {
            checkStoredChat(orderId, api).then(res => {
                if (res) {
                    try {
                        // Alert.alert('local')
                        setOrderChats({ ...orderChats, [orderId]: res })
                        setChatMessages({ ...chatMessages, [orderId]: res })
                    } catch (error) {
                        console.log(error)
                    }
                    setChatLoading(false)
                    resolve(true)
                } else {
                    orderClient.get(getChatUrl(orderId))
                        .then(res => {
                            // Alert.alert('api')
                            setOrderChats({ ...orderChats, [orderId]: res?.data?.data?.info?.chat })
                            setChatMessages({ ...chatMessages, [orderId]: res?.data?.data?.info?.chat })
                            // console.log(res?.data)
                            saveChat(orderId, res?.data?.data?.info?.chat)
                            setChatLoading(false)
                            resolve(true)
                        }).catch(err => {
                            setChatLoading(false)
                            console.log(err)
                            resolve(false)
                        })
                }
            })
        })
    }

    return {
        messages,
        onSend,
        image,
        setImage,
        inputMessage,
        setInputMessage,
        profile: userData,
        orderChats,
        setOrderChats,
        chatLoading,
        setChatLoading,
        getChats,
        setMessages,
        saveChat,
        getChatImage
    }
}
