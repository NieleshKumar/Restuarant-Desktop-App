import { async } from "validate.js"
// import useApiClient, { multiPartHeader } from "../../../utilities/ApiConstants"
import { useContext, useEffect, useState } from "react"
import axios from "axios"
import { useMenuContext } from "../../context/menu"
import { IMAGES_URL, MENU_URL } from "../../utilities/constants"
import { generateRandomCode, menuToImageMapper } from "../../utilities/commonUtilities"
import secureLocalStorage from "react-secure-storage"
import { useAuthContext } from "../../context/auth"
import useApiClient, { multiPartHeader } from "../ApiClient"



export default function useMenuApi() {


    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)


    const { ApiClient, WorkerClient, postWorkerClient } = useApiClient()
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
        setSelectedItem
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

   
    const updateMenu = async () => {
        setSavingMenu(true)
        try {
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
            swal("Menu Updated successfully", "Menu has been  updated successfully", "success")
            setNeedToUpdateMenu(false)
            return res?.status === 200
        } catch (error) {
            setSavingMenu(false)
            setNeedToUpdateMenu(false)
            swal("Update failed", "Please try again later", "error")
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
            // let res = await WorkerClient.put('/business/updateMenu', payload)
            // let res = {status: 200}
            let res2 = await WorkerClient.put('business/updateMenu',payload)
            let tempMenu = [...menu]
            tempMenu[cIndex]['items'][iIndex]['itemData'] = itemInfo
            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            setMenuUpdated(false)
            setInitialMenu([...tempMenu])
            swal("Item updated success", "Item has been updated successfully", "success")
            return res2?.ok
        } catch (error) {
            console.log(error)
            swal("Update failed", "Please try again later", "error")
            setSavingMenu(false)
            return false
        }
    }


    const deleteItem = async (cIndex, iIndex, itemInfo) => {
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
            // let res = await WorkerClient.put('/business/updateMenu', payload)
            // let res = {status: 200}
            let res2 = await WorkerClient.put('business/updateMenu',payload)
            let tempMenu = [...menu]
            delete tempMenu[cIndex]['items'][iIndex]
            tempMenu[cIndex]['items'] = tempMenu[cIndex]['items']?.filter(item => item !== null)
            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            setMenuUpdated(false)
            setSelectedItem(null)
            setInitialMenu([...tempMenu])
            swal("Item updated success", "Item has been updated successfully", "success")
            return res2?.ok
        } catch (error) {
            console.log(error)
            swal("Update failed", "Please try again later", "error")
            setSavingMenu(false)
            return false
        }
    }
    const addItem = async (cIndex, iIndex = null, itemInfo) => {
        setSavingMenu(true)
        try {
            let newItem = {
                id: generateRandomCode(),
                available: true,
                'itemData' : itemInfo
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
            let tempMenu = [...menu]
            tempMenu[cIndex]['items'].push(newItem)
            setMenu([...tempMenu])
            secureLocalStorage.setItem('menu',JSON.stringify(tempMenu))
            setSavingMenu(false)
            setMenuUpdated(false)
            swal("Item add success", "Item has been added successfully", "success")
            return res?.status === 200
        } catch (error) {
            swal("Add item failed", "Please try again later", "error")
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
            let storedData = await secureLocalStorage.getItem('menu')
            // let storedData = ''
            if(!storedData?.length){
                console.log('api call')
                // const data = {data:require("../../dummyData/fakeMenu.json")}
                const response = await fetch(MENU_URL);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                storedData = await response.json()
                storedData = storedData?.menu
                // let imagesData = await ApiClient.get(IMAGES_URL)
                let imagesData = await fetch(IMAGES_URL)
                imagesData = await imagesData.json()
                storedData = menuToImageMapper(storedData, imagesData)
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
        updateItemAvailability,
        updatecategoryAvailability,
        loading,
        error,
        getMenu,
        updateMenu,
        updateItem,
        deleteItem,
        addItem
    }

}