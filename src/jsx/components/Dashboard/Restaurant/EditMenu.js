import React, { useCallback, useEffect, useReducer, useState } from 'react'
import { Accordion, Button, Col, Dropdown, Form, Modal, Nav, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useMenuApi from '../../../../api/MenuApi/useMenuApi';
import { useMenuContext } from '../../../../context/menu';
import { BASE_ITEM, fuseOptions } from '../../../../utilities/constants';
import AddItem from './AddItem';
import EditItem from './EditItem';
import { intialiseSearchData, isMenuEqual } from '../../../../utilities/commonUtilities';
import AddCategory from './AddCategory';
import Fuse from 'fuse.js'

function reducer(state, action) {
    if (action.type === "addMenu") {
        return { ...state, addMenu: !state.addMenu };
    }
    if (action.type === "addCategory") {
        return { ...state, addCategory: !state.addCategory };
    }
}

const gstSlabs = [0, 5, 12, 18, 28]

function EditMenu() {
    const [state, dispatch] = useReducer(reducer, false);
    const [itemInfo, setItemInfo] = useState(null)
    const [addItem, setAddItem] = useState(false)
    const [searchText, setSearchText] = useState('')
    const [searchedItems, setSearchItems] = useState('')
    const {
        showCategoryDialog,
        editedCatgeory, 
        setEditedCatgeory,
        setShowCategoryDialog,
        handleUpdateCategories,
        handleDeleteCategory,
        selectedItem,
        setSelectedItem,
    } = useMenuContext()
    const cookingTimes = Array(6).fill(0).map((_, i) => (i + 1) * 5);
    const {
        menu,
        setMenu,
        setMenuUpdated,
        menuUpdated,
        savingMenu,
        setSavingMenu,
        needToUpdateMenu,
        setNeedToUpdateMenu,
        itemUpdated,
        setItemUpdated,
        initialMenu,
        setInitialMenu
    } = useMenuContext()
    const { getMenu, updateMenu } = useMenuApi()
    const [currentItem, setCurrentitem] = useState(null)
    const [refreshing, setRefreshing] = React.useState(false);
    const [changes, setChanges]= useState({})
    let [fuse, setFuse] =  useState(new Fuse(
        intialiseSearchData(menu ?? []),
        fuseOptions))

    const updateCategoryAvailability = (i) => {
        let tempMenu = [...menu]
        tempMenu[i]['available'] = !tempMenu?.[i]?.['available']
        if(Object.keys(changes)?.includes(tempMenu[i]?.id)){
            let tempChanges = {...changes}
            delete tempChanges[tempMenu[i]?.id]
            setChanges(tempChanges)
        }else{
            setChanges({...changes, [tempMenu[i]?.id]: tempMenu[i]?.available})
        }
        setMenu(tempMenu)

    }
    const updateItemAvailability = (cIndex,iIndex) => {
        let tempMenu = [...menu]
        tempMenu[cIndex]['items'][iIndex]['available'] = !tempMenu[cIndex]['items'][iIndex]['available']
        if(Object.keys(changes)?.includes(tempMenu[cIndex]['items'][iIndex]?.id)){
            let tempChanges = {...changes}
            delete tempChanges[tempMenu[cIndex]['items'][iIndex]?.id]
            setChanges(tempChanges)
        }else{
            setChanges({...changes, [tempMenu[cIndex]['items'][iIndex]?.id]: tempMenu[cIndex]['items'][iIndex]?.available})
        }
        setMenu(tempMenu)

    }

    useEffect(() => {
        setFuse(new Fuse(
          intialiseSearchData(menu ?? []),
          fuseOptions
        ))
    }, [menu])

    const handleOpenAddItem = () => {
        if(selectedItem === null || !itemUpdated){
            setSelectedItem(null)
            setAddItem(true)
        }else{

            swal({
                title: "Changes not Saved!",
                text:
                    "You have unsaved changes. Do you want to proceed?",
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    setSelectedItem(null)
                    setItemUpdated(false)
                    setAddItem(true)
                }
            })

        }
    }

    const handleSaveMenu = async() => {
        await updateMenu(changes)
        setChanges({})
    }

    useEffect(() => {
        if (!menu) {
            getMenu()
        } 
    }, [])


    useEffect(() => {
        setMenuUpdated(Object.keys(changes)?.length > 0)
    },[changes])

    const refreshMenu = useCallback(async () => {
        setRefreshing(true);
        await getMenu(true)
        setRefreshing(false);
        setMenuUpdated(false)

    }, []);

    const updateSearch = (e) => {
        const text = e?.target?.value ?? ""
        setSearchText(text)
        
        if(text?.length){
            const searchResults = fuse.search(text)
            setSearchItems(searchResults?.map(r => r?.item?.id))
        }
        else{
           setSearchItems([])
        }
    }
    return (
        <>
            <div className="row">
                <div className="col-xl-12">
                    <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap">
                        <div className="input-group search-area2">
                            <span className="input-group-text p-0">
                                <Link to={"#"}><svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M27.414 24.586L22.337 19.509C23.386 17.928 24 16.035 24 14C24 8.486 19.514 4 14 4C8.486 4 4 8.486 4 14C4 19.514 8.486 24 14 24C16.035 24 17.928 23.386 19.509 22.337L24.586 27.414C25.366 28.195 26.634 28.195 27.414 27.414C28.195 26.633 28.195 25.367 27.414 24.586ZM7 14C7 10.14 10.14 7 14 7C17.86 7 21 10.14 21 14C21 17.86 17.86 21 14 21C10.14 21 7 17.86 7 14Z" fill="#6FCF97" />
                                </svg>
                                </Link>
                            </span>
                            <input type="text" className="form-control p-0" value={searchText} onChange={updateSearch} placeholder="Search Items" />
                        </div>
                    </div>
                   {!addItem ?  <div className='justify-content-between d-flex m-2'>
                        <h4 className="cate-title m-3">Category Items Details</h4>
                        <Button className="me-2 mb-2 align-self-end" variant="info" disabled={refreshing} onClick={refreshMenu}>
                            <span className="btn-icon-start text-info">
                               {refreshing ? <i className="fa fa-save color-save" /> :  <i className="fa fa-refresh color-info" />}
                            </span> 
                            Refresh menu
                        </Button>
                        <Button className="me-2 mb-2 align-self-end" variant="info" onClick={handleOpenAddItem}>
                            <span className="btn-icon-start text-info">
                                <i className="fa fa-plus color-info" />
                            </span>
                            Add new Item
                        </Button>
                    </div> : null}
                </div>
                <div className="row" >
                    <div className="col-xl-4" >
                        <div className="card" style={{maxHeight: '108vh', overflow: 'scroll'}}>
                            <div className='d-flex justify-content-between'>
                                <h4 className='mt-3 ms-5'>{!menuUpdated ?  "Menu Listing" : "Menu updated"}</h4>
                               {!menuUpdated ? <Button className="mt-3 me-2 mb-2 align-self-end " variant="secondary" onClick={() => {
                                setEditedCatgeory({cIndex: null, type: 'add', value: ''})
                                setShowCategoryDialog(true)
                               }}>
                                    <span className="btn-icon-start text-secondary">
                                        <i className="fa fa-plus color-secondary" />
                                    </span>
                                    Add new category
                                </Button>:
                                <Button className="mt-3 me-2 mb-2 align-self-end " variant="secondary" disabled={savingMenu} onClick={handleSaveMenu}>
                                    <span className="btn-icon-start text-secondary">
                                    {!savingMenu ? <i className="fa fa-save color-save" /> :  <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> }
                                    </span>
                                    {savingMenu ? "Saving" : "Save"} changes
                                </Button>}
                            </div>
                            <div className="card-body" style={{maxHeight: '100vh', overflow: 'scroll'}}>
                                <Accordion className={"accordion accordion-primary-solid"}>
                                    {menu?.map((data, i) => (
                                        <Accordion.Item key={`category-${i}`} eventKey={`${i}`} b>
                                            <Accordion.Header className={`accordion-header-primary`}
                                                style={{
                                                    zIndex: 0
                                                }}
                                            >
                                                {" "}
                                                {data?.name}
                                            </Accordion.Header>
                                            <Accordion.Collapse eventKey={`${i}`} className="accordion__body">
                                                <div className="accordion-body">
                                                    
                                                    <div className="d-flex align-items-center">
                                                    <div>
                                                        <h6>Category available</h6>

                                                    </div>
                                                        <h4 className="text-primary mb-2 ms-3">
                                                            <Form.Check // prettier-ignore
                                                                type="switch"
                                                                id="custom-switch"
                                                                label=""
                                                                checked={data?.available}
                                                                onChange={() => updateCategoryAvailability(i)}
                                                                style={{ cursor: 'pointer' }}
                                                            />
                                                        </h4>
                                                    </div>
                                                    <h6 onClick={() => {
                                                        setEditedCatgeory({cIndex: i, type: 'edit', value: data?.name})
                                                        setShowCategoryDialog(true)
                                                    }} style={{ textAlign: 'center', cursor: 'pointer', textDecoration: 'underLine' }}>
                                                        <i className="fa-solid fa-edit"></i>
                                                        Edit Category
                                                        </h6>
                                                    {data?.items?.map((item, ind) => {
                                                       if(searchText?.length && !searchedItems?.includes(item?.id)){
                                                           return null
                                                       }
                                                        return(
                                                        <div
                                                            className={`${ind === selectedItem?.iIdx && i === selectedItem?.cIdx ? 'orderin-selected' : 'orderin-bx'} d-flex align-items-center justify-content-between`}
                                                            key={`dataItem-${ind}-${i}`}
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={() => {
                                                                if((selectedItem === null || !itemUpdated) && !addItem ){
                                                                    setSelectedItem({ cIdx: i, iIdx: ind, itemId: item?.id })
                                                                    setAddItem(false)
                                                                }else if (selectedItem?.cIdx !== i || selectedItem?.iIdx !== ind || selectedItem?.itemId !== item?.id || addItem) {

                                                                    swal({
                                                                        title: "Changes not Saved!",
                                                                        text:
                                                                            "You have unsaved changes. Do you want to proceed?",
                                                                        icon: "warning",
                                                                        buttons: true,
                                                                        dangerMode: true,
                                                                    }).then((willDelete) => {
                                                                        if (willDelete) {
                                                                            setSelectedItem({ cIdx: i, iIdx: ind, itemId: item?.id })
                                                                            setItemUpdated(false)
                                                                            setAddItem(false)
                                                                        }
                                                                    })

                                                                }
                                                            }}
                                                        >
                                                            <div>
                                                                <h6>{item?.itemData?.name}</h6>

                                                            </div>
                                                            <div className="d-flex align-items-center">
                                                                <h4 className="text-primary mb-0">
                                                                    <Form.Check // prettier-ignore
                                                                        type="switch"
                                                                        id="custom-switch"
                                                                        label=""
                                                                        checked={item?.available}
                                                                        onChange={() => updateItemAvailability(i,ind)}
                                                                        style={{ cursor: 'pointer' }}
                                                                    />
                                                                </h4>
                                                                <Link to={"#"} className="icon-bx"><i className="fa-solid fa-angle-right"></i></Link>
                                                            </div>
                                                        </div>
                                                    )})}
                                                </div>
                                            </Accordion.Collapse>
                                        </Accordion.Item >
                                    ))}
                                </Accordion>



                            </div>
                        </div>
                    </div>
                    {selectedItem !== null || addItem ? <div className="col-xl-8">
                        <div className="card">
                            
                            <EditItem 
                                cIndex={selectedItem?.cIdx}
                                iIndex={selectedItem?.iIdx}
                                itemId={selectedItem?.itemId}
                            />
                        </div>
                    </div> : null}

                   
                    
                </div>

            </div>
            {
                setShowCategoryDialog ? <AddCategory /> : null
            }


        </>
    )
}

export default EditMenu
