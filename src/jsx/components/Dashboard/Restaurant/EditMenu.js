import React, { useEffect, useReducer, useState } from 'react'
import { Accordion, Button, Col, Dropdown, Form, Modal, Nav, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useMenuApi from '../../../../api/MenuApi/useMenuApi';
import { useMenuContext } from '../../../../context/menu';
import { BASE_ITEM } from '../../../../utilities/constants';
import AddItem from './AddItem';
import EditItem from './EditItem';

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
    const [selectedItem, setSelectedItem] = useState(null);
    const [itemInfo, setItemInfo] = useState(null)
    const [addItem, setAddItem] = useState(false)
    const cookingTimes = Array(6).fill(0).map((_, i) => (i + 1) * 5);
    const {
        menu,
        setMenu,
        setMenuUpdated,
        menuUpdated,
        setSavingMenu,
        needToUpdateMenu,
        setNeedToUpdateMenu,
        itemUpdated,
        setItemUpdated,
        editedCatgeory, 
        setEditedCatgeory,
        setShowCategoryDialog,
        handleUpdateCategories,
        handleDeleteCategory,
        savingMenu
    } = useMenuContext()
    const { getMenu } = useMenuApi()
    const [currentItem, setCurrentitem] = useState(null)


    const updateCategoryAvailability = (i) => {
        let tempMenu = [...menu]
        tempMenu[i]['available'] = !tempMenu?.[i]?.['available']
        setMenu(tempMenu)

    }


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

    const add = editedCatgeory?.type === 'add'
    const [value, setValue] = useState(editedCatgeory?.value) 

    const handleChange = (text) => {
        setEditedCatgeory({...editedCatgeory, value: text})
        setValue(text)
    }

    const handleSave = () => {
        if(savingMenu)return
        handleUpdateCategories()
        dispatch({ type: 'addCategory' })
    }
    const handleCancel = () => {
        dispatch({ type: 'addCategory' })
        setShowCategoryDialog(false)
    }


    useEffect(() => {
        if (!menu) {
            getMenu(!menu ? true :false)
        } 
    }, [])

    return (
        <>
            <div className="row">
                <div className="col-xl-12">
                    <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap">
                        <div className="input-group search-area2">
                            <span className="input-group-text p-0">
                                <Link to={"#"}><svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M27.414 24.586L22.337 19.509C23.386 17.928 24 16.035 24 14C24 8.486 19.514 4 14 4C8.486 4 4 8.486 4 14C4 19.514 8.486 24 14 24C16.035 24 17.928 23.386 19.509 22.337L24.586 27.414C25.366 28.195 26.634 28.195 27.414 27.414C28.195 26.633 28.195 25.367 27.414 24.586ZM7 14C7 10.14 10.14 7 14 7C17.86 7 21 10.14 21 14C21 17.86 17.86 21 14 21C10.14 21 7 17.86 7 14Z" fill="#FC8019" />
                                </svg>
                                </Link>
                            </span>
                            <input type="text" className="form-control p-0" placeholder="Search here" />
                        </div>
                    </div>
                   {!addItem ?  <div className='justify-content-between d-flex m-2'>
                        <h4 className="cate-title m-3">Category Items Details</h4>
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
                                <h4 className='mt-3 ms-5'>Menu Listing</h4>
                                <Button className="mt-3 me-2 mb-2 align-self-end " variant="secondary" onClick={() => dispatch({ type: 'addCategory' })}>
                                    <span className="btn-icon-start text-secondary">
                                        <i className="fa fa-plus color-secondary" />
                                    </span>
                                    Add new category
                                </Button>
                            </div>
                            <div className="card-body" style={{maxHeight: '100vh', overflow: 'scroll'}}>
                                <Accordion className={"accordion accordion-primary-solid"} defaultActiveKey="0">
                                    {menu?.map((data, i) => {
                                        return(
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
                                                                value={data?.available}
                                                                checked={data?.available}
                                                                onChange={() => updateCategoryAvailability(i)}
                                                                style={{ cursor: 'pointer' }}
                                                            />
                                                        </h4>
                                                    </div>
                                                    {data?.items?.map((item, ind) => (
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
                                                                        checked={data?.available}
                                                                        style={{ cursor: 'pointer' }}
                                                                    />
                                                                </h4>
                                                                <Link to={"#"} className="icon-bx"><i className="fa-solid fa-angle-right"></i></Link>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </Accordion.Collapse>
                                        </Accordion.Item >
                                    )})}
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
            <Modal
                className="modal fade"
                show={state.addCategory}
                onHide={() => dispatch({ type: 'addCategory' })}
                fullscreen={"xl-down"}
                backdrop={'static'}
                centered
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel" >Add New Category</h5>
                    <button type="button" className="btn-close" onClick={() => dispatch({ type: 'addCategory' })}></button>
                </div>
                <div className="modal-body">
                    <div className="row">
                        <div className="col-xl-12">
                            <form>
                                <h5 className="modal-title mb-2" id="exampleModalLabel" >Category title</h5>

                                <div className="modal-inside">
                                    <input type="text" className="form-control" id="exampleInputText" placeholder="" value={value} onChange={(e) => handleChange(e.currentTarget.value)} />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={handleCancel}>Close</button>
                    <button type="button" className="btn btn-primary" onClick={handleSave}>Add</button>
                </div>

            </Modal>


        </>
    )
}

export default EditMenu
