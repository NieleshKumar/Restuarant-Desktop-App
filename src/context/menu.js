import Fuse from "fuse.js"
import React, { useContext, useEffect, useState } from "react"
import { fuseOptions } from "../utilities/constants"
// import { generateRandomCode, intialiseSearchData } from "../../utilities/commonUtilities"
import secureLocalStorage from "react-secure-storage"
import { generateRandomCode, intialiseSearchData, isMenuEqual } from "../utilities/commonUtilities"
import useApiClient from "../api/ApiClient"
import { useAuthContext } from "./auth"
// import { INITIAL_OFFER } from "../../utilities/constants"


const Context = React.createContext({})
const Provider = props => {

  const { ApiClient, WorkerClient } = useApiClient()
    const [menu, setMenu] = useState(null)
    const { logout, userData, setUserData } = useAuthContext()
    const [initialMenu, setInitialMenu] = useState(null)
    const [menuLoading, setMenuLoading] = useState(false)
    const [menuError, setMenuError] = useState(false)
    const [simpleMenu, setSimpleMenu] = useState(null)
    const [menuUpdated, setMenuUpdated] = useState(false)
    const [simpleView, setSimpleView] = useState(true)
    const [search, setSearch] = React.useState("");
    const [searchResults, setSearchResults] = useState([])
    const [savingMenu, setSavingMenu] = useState(false)
    const [itemUpdated, setItemUpdated] = useState(false)
    const [showCategoryDialog,setShowCategoryDialog] = useState(false)
    const [needToUpdateMenu, setNeedToUpdateMenu] = useState(false)
    const [menuChanges, setMenuChanges] = useState({})
    const [editedCatgeory, setEditedCatgeory] = useState({cIndex: null, type: 'add', value:''})
    let restaurantId = userData?.restaurantLogin?.restaurantId
    const fuse =  new Fuse(
      intialiseSearchData(menu ?? []),
      fuseOptions) 

    useEffect(() => {
      let fuseResults = fuse.search(search)
      setSearchResults(fuseResults?.slice(0,10))
    },[search])

    useEffect(() => {
      let tempMenu = []
      menu?.forEach((categoryItem, index) => {
        let tempCategory = {
          id: index,
          category: categoryItem?.name,
          available: categoryItem?.available
        }
        let tempItems = []
        categoryItem?.items?.forEach((item,iIndex) => {
          tempItems.push({
            id: item?.id, 
            name: item?.itemData?.name, 
            price: item?.itemData?.price,
            available: item?.available
          })
        })
        tempCategory = {...tempCategory, items: tempItems}
        tempMenu.push(tempCategory)
      })
      setSimpleMenu(tempMenu)
      if(!initialMenu && menu){
        setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
      }
    },[menu])

    const checkMenuUpdate = (item, noUpdate=false) => {
      if(noUpdate){
        setMenuChanges({})
        setMenuUpdated(false)
        return
      }
      
      let tempMenuChanges = { ...menuChanges }
      if (tempMenuChanges?.[item?.id] === undefined) {
        tempMenuChanges[item?.id] = item?.available
      } else {
        delete tempMenuChanges?.[item?.id]
      }
      setMenuChanges(tempMenuChanges)
      setMenuUpdated(Object.keys(tempMenuChanges)?.length)
    }

    const handleUpdateCategories = async () => {

      setSavingMenu(true)
      let tempMenu = [...menu]
      if(editedCatgeory?.type === 'edit'){
        tempMenu[editedCatgeory?.cIndex]['name'] = editedCatgeory?.value

      }else{
        tempMenu = [...tempMenu, {
          id: generateRandomCode(),
          name: editedCatgeory?.value,
          items:[],
          available: true

        }]
      }


      let res = await WorkerClient.post('/business/updateMenu', {
        "type": "menu",
        "data": {
            "id": restaurantId,
            menu: tempMenu
        }
    })
      setMenu([...tempMenu])
      secureLocalStorage.setItem('menu', JSON.stringify(tempMenu))
      setSavingMenu(false)
      setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
      checkMenuUpdate(null, true)
      // setNeedToUpdateMenu(true)
      setShowCategoryDialog(false)
    }

    const handleDeleteCategory = async () => {
      let tempMenu = [...menu]
      tempMenu.splice(editedCatgeory?.cIndex,1)
      
      setMenu([...tempMenu])
      secureLocalStorage.setItem('menu', JSON.stringify(tempMenu))
      setMenuUpdated(!isMenuEqual(initialMenu,tempMenu))
      setInitialMenu(JSON.parse(JSON.stringify(tempMenu)))
      toast("Category added Successfully", 'success' )
      setShowCategoryDialog(false)
    }

    return (
        <Context.Provider
          value={{
            menu,
            setMenu,
            simpleMenu,
            setSimpleMenu,
            menuUpdated,
            setMenuUpdated,
            simpleView,
            setSimpleView,
            fuse,
            search,
            setSearch,
            searchResults, 
            setSearchResults,
            savingMenu,
            setSavingMenu,
            itemUpdated,
            setItemUpdated,
            showCategoryDialog,
            setShowCategoryDialog,
            editedCatgeory,
            setEditedCatgeory,
            handleUpdateCategories,
            handleDeleteCategory,
            needToUpdateMenu,
            setNeedToUpdateMenu,
            menuLoading,
            setMenuLoading,
            initialMenu,
            setInitialMenu,
            menuChanges,
            setMenuChanges,
            checkMenuUpdate,
            menuError, 
            setMenuError
          }}
          >
            {props.children}
          </Context.Provider>
    )
}

export const useMenuContext = () => useContext(Context)
export default { Context, Provider }