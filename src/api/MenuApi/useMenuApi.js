import { async } from "validate.js"
import useApiClient, { multiPartHeader } from "../../../utilities/ApiConstants"
import { useContext, useEffect, useState } from "react"
import { fakeItemData, fakephoto } from "../../../utilities/fakeData"
import axios from "axios"
import { useMenuContext } from "../../context/menu"
import { IMAGES_URL, MENU_URL } from "../../../utilities/constants"
import { AuthContext } from "../../context"
import { FlashMessage } from "../../../components"
import { menuToImageMapper } from "../../utilities/commonUtilities"
import secureLocalStorage from "react-secure-storage"
import { useAuthContext } from "../../context/auth"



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
        setNeedToUpdateMenu
     } = useMenuContext()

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

    const updateMenu = async () => {
        setSavingMenu(true)
        try {
            console.log('updating')
            let res = await WorkerClient.post('/business/updateMenu', {
                "type": "menu",
                "data": {
                    "id": restaurantId,
                    menu: menu
                }
            })
            await secureLocalStorage.setItem('menu',JSON.stringify(menu))
            setSavingMenu(false)
            setMenuUpdated(false)
            FlashMessage({ message: "Saved Successfully" })
            setNeedToUpdateMenu(false)
            return res?.status === 200
        } catch (error) {
            FlashMessage({ message: "Failed to Save" })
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

    const updateItem = async (cIndex, iIndex, itemInfo) => {
        setSavingMenu(true)
        try {
            let payload = {
                
                "type": "item",
                "data": {
                    "id": restaurantId,
                    "cIndex": cIndex,
                    "iIndex": iIndex,
                    "itemInfo" : itemInfo
                }
        }
            let res = await WorkerClient.put('/business/updateMenu', payload)
            // let res = {status: 200}

            let tempMenu = [...menu]
            tempMenu[cIndex]['items'][iIndex]['itemData'] = itemInfo
            setMenu([...tempMenu])
            await secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            setMenuUpdated(false)
            FlashMessage({ message: "Saved Successfully" })
            return res?.status === 200
        } catch (error) {
            console.log(error)
            FlashMessage({ message: "Failed to Save" })
            setSavingMenu(false)
            return false
        }
    }
    const addItem = async (cIndex, iIndex = null, itemInfo) => {
        setSavingMenu(true)
        try {
            let res = await WorkerClient.put('/business/updateMenu', {
                
                    "type": "addItem",
                    "data": {
                        "id": restaurantId,
                        "cIndex": cIndex,
                        "iIndex": iIndex,
                        "itemInfo" : itemInfo
                    }
            })
            setSavingMenu(false)
            setMenuUpdated(false)
            FlashMessage({ message: "Saved Successfully" })
            return res?.status === 200
        } catch (error) {
            FlashMessage({ message: "Failed to Save" })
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

    const getMenu = async () => {
        try {
            // let storedData = await secureLocalStorage.getItem('menu')
            let storedData = ''
            if(!storedData?.length){
                console.log('api call')
                const data = await ApiClient.get(MENU_URL)
                storedData = data?.data?.menu
                let imagesData = await ApiClient.get(IMAGES_URL)
                // let imagesData = require('../../../utilities/fakeImages.json')
                imagesData = imagesData?.data
                // console.log(Object.keys(imagesData))
                storedData = menuToImageMapper(storedData, imagesData)
                // console.log('stored', storedData[0]['items'][0])
                await secureLocalStorage.setItem('menu',JSON.stringify(storedData))
            }else{
                console.log('local call')
                storedData = JSON.parse(storedData)
            }
            // console.log(storedData?.[0]?.['items']?.[0])
            setMenu(storedData)
            return true
        } catch (error) {
            console.log(error)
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
        addMenuItem,
        updateItemAvailability,
        updatecategoryAvailability,
        editMenuItem,
        loading,
        error,
        getMenu,
        updateMenu,
        updateItem,
        addItem
    }

}