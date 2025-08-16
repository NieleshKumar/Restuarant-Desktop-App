import { async } from "validate.js"
// import useApiClient, { multiPartHeader } from "../../../utilities/ApiConstants"
import { useContext, useEffect, useState } from "react"
import axios from "axios"
import { useMenuContext } from "../../context/menu"
import { IMAGES_URL, MENU_URL } from "../../utilities/constants"
import { generateRandomCode, getImagesUrl, getMenuChanges, getMenuUrl, menuToImageMapper } from "../../utilities/commonUtilities"
import secureLocalStorage from "react-secure-storage"
import { useAuthContext } from "../../context/auth"
import useApiClient, { multiPartHeader } from "../ApiClient"
import { useRestaurantContext } from "../../context/restaurant"



export default function useMenuApi() {


    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)


    const { ApiClient, WorkerClient } = useApiClient()
    const { logout, userData, setUserData } = useAuthContext()
    const { 
        menu, 
        setMenu, 
        setMenuUpdated, 
        menuUpdated, 
        savingMenu, 
        setSavingMenu,
        needToUpdateMenu,
        setNeedToUpdateMenu,
        initialMenu,
        setInitialMenu,
        menuLoading,
        setMenuLoading,
        menuChanges,
        setMenuChanges,
        checkMenuUpdate,
        menuError, 
        setMenuError
    } = useMenuContext()

    const {
        online
    } = useRestaurantContext()

    let restaurantId = userData?.restaurantLogin?.restaurantId

    const createFormData = (photo, body = {}, itemId = null) => {
        const data = new FormData();
        data.append('photo', {
          name: "photo1.png",
          type: 'image/png',
          uri: Platform.OS === 'ios' ? photo.uri.replace('file://', '') : photo.uri,
        });

        data.append('itemData',JSON.stringify(body))

        if(itemId){
            data.append('itemId', itemId)
        }
       
       
      
        return data;
      };

    const addMenuItem = async (itemData, itemId = null) => {

        const data = createFormData(itemData?.imageAsset, itemData)

        try {
            const res = await ApiClient.post(
                `business/addItem`,
                data,
                { ...multiPartHeader, data }
            )
            return res?.status === 200
        } catch (error) {
            return false
        }
    }

    const editMenuItem = async (itemData, itemId = null) => {
        const data = createFormData(itemData?.imageAsset, itemData, `${itemId}`)
        try {
            const res = await ApiClient.post(
                `business/editItem`,
                data,
                { ...multiPartHeader, data }
            )
            return res?.status === 200
        } catch (error) {
            return false
        }
    }

    const updateMenu = async (menuChanges) => {
        setSavingMenu(true)
        try {
            // let updatedMenuItems = getMenuChanges(initialMenu, menu)
            let updatedMenuItems = Object.keys(menuChanges ?? {})?.map(key => {return { itemId: key, available: menuChanges[key] }})
            // let updatedMenuItems = menuChanges
            // check above to send only the changes menu, it is sending all items in second attempt
            let res = await WorkerClient.post('/business/updateMenu', {
                "type": "menu",
                "data": {
                    "id": restaurantId,
                    menu: menu
                }
            })
            if(updatedMenuItems?.length){
                let resServer = await ApiClient.post('/business/updateMenu', {
                    resId : restaurantId,
                    changes : updatedMenuItems
                    }
                )
            }
            secureLocalStorage.setItem('menu',JSON.stringify(menu))
            setSavingMenu(false)
            checkMenuUpdate(null, true)
            let tempMenu = [...menu]
            setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
            // setMenuChanges({})
            swal("Saved Successfully","Menu has been updated successfully", 'success')
            setNeedToUpdateMenu(false)
            return res?.status === 200
        } catch (error) {
            console.log(error)
            swal("Failed to Save","Menu has not been saved", 'error' )
            setSavingMenu(false)
            setNeedToUpdateMenu(false)
            return false
        } 
    }

    const updateCategory = async (available) => {
        try {
            
            let res = await WorkerClient.post('/business/updateMenu', )

            return res?.status === 200
        } catch (error) {
            return false
        }
    }

    const updateItem = async (cIndex, iIndex, itemInfo, itemId, newCIndex) => {
        setSavingMenu(true)
        let restInfo = userData?.restaurantLogin

        let serverPayload = {

            restId: restInfo?.restaurantId,
            itemId,
            resId: restInfo?.restaurantId,
            itemData: {


                "restaurantName": restInfo?.restaurantName,
                "resId": restInfo?.restaurantId,
                "location": restInfo?.location,
                "rating": null,
                "id": itemId,
                "name": itemInfo?.name,
                "price": itemInfo?.price ?? 0,
                "fType": itemInfo.foodType ?? null,
                "desc": itemInfo?.desc,
                "menuVersion": 1,
                "foodType": itemInfo?.vegNonVeg,
                "rushHour": true,
                "available": true,
                "imageAsset": itemInfo?.imageAsset,
                "resAvailable": online,
                // Conditionally add variant only if it has a valid name
                ...(itemInfo?.variant?.[0]?.name?.length && { variant: itemInfo.variant }),

                // Conditionally add ingredientGroups only if it has a valid name
                ...(itemInfo?.ingredientGroups?.[0]?.ingredients?.[0]?.name?.length && { ingredientGroups: itemInfo.ingredientGroups }),
    
                // Conditionally add comboGroups only if it has a valid name
                ...(itemInfo?.comboGroups?.[0]?.combos?.[0]?.name?.length && { comboGroups: itemInfo.comboGroups })
            }

        }

        try {
            let payload = {
                
                "type": "item",
                "data": {
                    "id": restaurantId,
                    "cIndex": newCIndex,
                    "oldCIndex": cIndex,
                    "iIndex": iIndex,
                    "itemInfo" : itemInfo
                }
        }
            let res = await WorkerClient.put('/business/updateMenu', payload)
            // let res = {status: 200}
            let serverRes = await ApiClient.post('/business/updateItem', serverPayload)
            // let res = {status: 200}

            let tempMenu = [...menu]

            if(cIndex !== newCIndex && cIndex !== null){
                delete tempMenu[cIndex]['items'][iIndex]
                tempMenu[cIndex]['items'] = tempMenu[cIndex]['items']?.filter(item => item !== null)

                let cItems = tempMenu[newCIndex]?.['items'] ?? []
                cItems.push({
                    id: itemId,
                    available: true,
                    'itemData' : itemInfo
                })
                tempMenu[newCIndex]['items'] = cItems

            }else{

                tempMenu[cIndex]['items'][iIndex]['itemData'] = itemInfo
            }

            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            checkMenuUpdate(null, true)
            setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
            swal("Saved Successfully","Item updated successfully!!", 'success' )
            return res?.status === 200
        } catch (error) {
            console.log(error)
            swal("Update failed", "Please try again later", "error")
            setSavingMenu(false)
            return false
        }
    }

    const deleteItem = async (cIndex, iIndex, navigation, itemId) => {
        setSavingMenu(true)
        try {
            let payload = {
                
                "type": "deleteItem",
                "data": {
                    "id": restaurantId,
                    "cIndex": cIndex,
                    "iIndex": iIndex,
                    
                }
        }
        let restInfo = userData?.restaurantLogin
            let serverPayload = {

                restId: restInfo?.restaurantId,
                resId : restInfo?.restaurantId,
                itemId
            }
            let res2 = await WorkerClient.put('business/updateMenu',payload)
            let serverRes = await ApiClient.post('/business/deleteItem', serverPayload)
            let tempMenu = [...menu]
            delete tempMenu[cIndex]['items'][iIndex]
            tempMenu[cIndex]['items'] = tempMenu[cIndex]['items']?.filter(item => item !== null)
            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            checkMenuUpdate(null, true)
            navigation.goBack()
            setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
            swal("Deleted Successfully","The Item has been removed!!!", 'success' )
            return res2?.ok
        } catch (error) {
            console.log(error)
            swal("Update failed", "Please try again later", "error")
            setSavingMenu(false)
            return false
        }
    }


    const addItem = async (cIndex, iIndex = null, itemInfo, itemId2 = null) => {
        setSavingMenu(true)
        let itemId  = generateRandomCode()
        try {
            let newItem = {
                id: itemId,
                available: true,
                'itemData' : itemInfo
            }
        let restInfo = userData?.restaurantLogin
        let serverPayload = {
            
            restId : restInfo?.restaurantId,
            resId : restInfo?.restaurantId,
            itemId,
            itemData: {
                "restaurantName": restInfo?.restaurantName,
                "resId": restInfo?.restaurantId,
                "location": restInfo?.location,
                "rating": null,
                "id": itemId,
                "name": itemInfo?.name,
                "price": itemInfo?.price ?? 0,
                "fType": itemInfo.foodType ?? null,
                "desc": itemInfo?.desc,
                "menuVersion": 1,
                "foodType": itemInfo?.vegNonVeg,
                "rushHour": true,
                "available": true,
                "imageAsset": itemInfo?.imageAsset,
                "resAvailable": online,
                    // Conditionally add variant only if it has a valid name
                ...(itemInfo?.variant?.[0]?.name?.length && { variant: itemInfo.variant }),

                // Conditionally add ingredientGroups only if it has a valid name
                ...(itemInfo?.ingredientGroups?.[0]?.ingredients?.[0]?.name?.length && { ingredientGroups: itemInfo.ingredientGroups }),
                // Conditionally add comboGroups only if it has a valid name
                ...(itemInfo?.comboGroups?.[0]?.combos?.[0]?.name?.length && { comboGroups: itemInfo.comboGroups })
    
                  }
            
        }
        
            let res = await WorkerClient.put('/business/updateMenu', {
                
                    "type": "addItem",
                    "data": {
                        "id": restaurantId,
                        "cIndex": cIndex,
                        "iIndex": iIndex,
                        "itemInfo" : newItem
                    }
            })
            // let res = {status: 200}

            const formData = new FormData();
            Object.keys(serverPayload).forEach(key => {
                formData.append(key, serverPayload[key])
            })
            let serverRes = await ApiClient.post('/business/addItem', serverPayload)
            let tempMenu = [...menu]
            tempMenu[cIndex]['items'].push(newItem)
            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            checkMenuUpdate(null, true)
            swal("Saved Successfully", "Item added successfully!!", 'success' )
            return res?.status === 200
        } catch (error) {
            swal("Failed to Save", "Please try again later", 'error' )
            console.log(error)
            setSavingMenu(false)
            return false
        }
    }

    const updateItemAvailability = async (itemId, available, reason='') => {
        try {
            const res = await ApiClient.put('/business/updateItemAvailability', {
                itemId,
                available,
                reason
            })
            return res?.status === 200
        } catch (error) {
            return false
        }
    }

    const updatecategoryAvailability = async (category, available) => {

        try {
            const res = await ApiClient.put('/business/updateCategoryAvailability', {
                category,
                available
            })
            return res?.status === 200
        } catch (error) {
            return false
        }
       
    }

    const getMenu = async (apiCall = false) => {
        if(!apiCall && menuError){
            return false
        
        }
        try {
            setMenuLoading(true)
            let storedData = secureLocalStorage.getItem('menu')
            let storedMenuVersion = secureLocalStorage.getItem('menuVersion')
            if(!storedData?.length || apiCall || !storedMenuVersion ||  storedMenuVersion != userData?.restaurantLogin?.menuVersion){

                const data = await axios.get(getMenuUrl(restaurantId))
                // console.log('from api')
                storedData = data?.data?.menu?.length ? data.data.menu : []
                let imagesData = await ApiClient.get(getImagesUrl(restaurantId))
                imagesData = imagesData?.data ?? {}
                storedData = menuToImageMapper(storedData, imagesData)

                secureLocalStorage.setItem('menuVersion', `${userData?.restaurantLogin?.menuVersion}`)
                secureLocalStorage.setItem('menu',JSON.stringify(storedData))
            }else{
                // console.log('local call')
                storedData = JSON.parse(storedData)
            }
            setMenu(storedData)
            setMenuError(false)
            setMenuLoading(false)
            return true
        } catch (error) {
            setMenuError(false)
            swal("Falied to get MENU", "Please try again later", 'error')
            setMenuLoading(false)
            return false
        }
    }


    useEffect(() => {
        // console.log('needtoUpdateMenu',needtoUpdateMenu)
        if(needToUpdateMenu){
            updateMenu()
        }
    },[needToUpdateMenu])
    

    return {
        loading,
        error,
        getMenu,
        updateMenu,
        updateItem,
        addItem,
        deleteItem
    }

}