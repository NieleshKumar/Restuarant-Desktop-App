import React, { useReducer, useState } from 'react'
import { Button, Col, Dropdown, Form, Modal, Nav, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function reducer(state, action) {
    if (action.type === "addMenu") {
        return { ...state, addMenu: !state.addMenu };
    }
    if (action.type === "addCategory") {
        return { ...state, addCategory: !state.addCategory };
    }
}
const orderTab = [
    { order: '1', title: 'Prepared', title2: 'Delivered' },
    { order: '2', title: 'Prepared', title2: 'Delivered' },
    { order: '3', title: 'Prepared', title2: 'Delivered' },
    { order: '4', title: 'Prepared', title2: 'Delivered' },
    { order: '5', title: 'Prepared', title2: 'Delivered' },
    { order: '6', title: 'Prepared', title2: 'Delivered' },
];

const gstSlabs = [0, 5, 12, 18, 28]

function EditMenu() {
    const [state, dispatch] = useReducer(reducer, false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [itemInfo, setItemInfo] = useState(null)
    const cookingTimes = Array(6).fill(0).map((_, i) => (i + 1) * 5);


    function AddItemComponent(params) {
        return (
            <>
                <div className="card">
                    <div className='justify-content-between d-flex m-2'>
                        <h4 className="cate-title m-3">Category Items Details</h4>
                        <Button className="me-2 mb-2 align-self-end" variant="danger" onClick={() => dispatch({ type: 'addMenu' })}>
                            <span className="btn-icon-start text-danger">
                                <i className="fa fa-window-close color-danger" />
                            </span>
                            Close
                        </Button>
                    </div>
                    <div className='card-body'>
                        <h5 className="modal-title mb-2" id="exampleModalLabel" >Category</h5>
                        <Dropdown className='mb-2'>
                            <Dropdown.Toggle variant="primary">
                                {itemInfo?.category ?? "Category"}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item href="#">Link 1</Dropdown.Item>
                                <Dropdown.Item href="#">Link 2</Dropdown.Item>
                                <Dropdown.Item href="#">Link 3</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>

                        <div className="modal-inside">
                            <label for="exampleInputText" className="form-label">Item Title</label>
                            <input type="text" className="form-control" id="exampleInputText" placeholder="" />
                        </div>
                        <div className="d-flex align-items-center veg justify-content-center" style={{cursor: 'pointer'}}>
                            <div className="form-check me-3 ">
                                <input className="form-check-input" style={{cursor: 'pointer'}} type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                <label className="form-check-label" style={{cursor: 'pointer'}} for="flexRadioDefault1">Non veg</label>
                            </div>
                            <div className="form-check style-1">
                                <input className="form-check-input" style={{cursor: 'pointer'}} type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                                <label className="form-check-label" style={{cursor: 'pointer'}} for="flexRadioDefault2">Veg</label>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-4">
                                <div className="modal-inside">
                                    <label for="exampleInputnumber" className="form-label mb-2">Item Pricing</label>
                                    <input type="number" className="form-control" id="exampleInputnumber" />
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="modal-inside">
                                    <label for="exampleInputnumber-1" className="form-label mb-2">Delivery Charge</label>
                                    <input type="number" className="form-control" id="exampleInputnumber-1" />
                                </div>
                            </div>
                            <div className="col-xl-4">
                                <div className="modal-inside">
                                    <label for="exampleInputnumber-2" className="form-label mb-2">GST</label>
                                    <Col xl={3}>
                                        <Dropdown>
                                            <Dropdown.Toggle
                                                variant="outline-primary"
                                                size="sm"
                                                className="mt-1 mb-2"
                                                value={0}
                                            >
                                                GST %
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                {
                                                    gstSlabs?.map((gst, ind) => <Dropdown.Item href="#">{gst}%</Dropdown.Item>)
                                                }
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </Col>
                                </div>
                            </div>
                        </div>
                        <div className="modal-inside">
                            <label for="exampleInputnumber-3" className="form-label mb-2">Item description</label>
                            <textarea
                                className="form-control heigh"
                                // rows="4"
                                style={{ height: '100px' }}

                                id="comment"
                            ></textarea>
                        </div>

                        <div className='d-flex justify-content-evenly'>
                            <div className="basic-dropdown">
                                <label for="exampleInputEmail1" className="form-label mb-2">Serving Info</label>
                                <Dropdown>
                                    <Dropdown.Toggle
                                        variant="outline-primary"
                                        size="xl"
                                        className="mt-1 mb-2"
                                        value={0}

                                    >
                                        Serves
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        {
                                            [1, 2, 3, 4]?.map((value, ind) => <Dropdown.Item href="#">{value}</Dropdown.Item>)
                                        }
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                            <div className="basic-dropdown">
                                <label for="exampleInputEmail1" className="form-label mb-2">Cooking time</label>
                                <Dropdown>
                                    <Dropdown.Toggle
                                        variant="outline-primary"
                                        size="xl"
                                        className="mt-1 mb-2"
                                        value={0}

                                    >
                                        Add time
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        {
                                            cookingTimes?.map((value, ind) => <Dropdown.Item href="#">{value} min.</Dropdown.Item>)
                                        }
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </div>
                        <hr />
                        <h5 className="modal-title mb-2" id="exampleModalLabel" >Variations</h5>
                        <div className='d-flex justify-content-between'>
                            <div className="col-xl-8">
                                <label for="exampleInputText" className="form-label">variation Title</label>
                                <input type="text" className="form-control" id="exampleInputText" placeholder="" />
                            </div>
                            <div className="col-xl-3">
                                <label for="exampleInputnumber" className="form-label mb-2">Item Pricing</label>
                                <input type="number" className="form-control" id="exampleInputnumber" />
                            </div>
                        </div>
                        <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" >
                            <span className="btn-icon-start text-info">
                                <i className="fa fa-plus color-info" />
                            </span>
                            Add Variations
                        </Button>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => dispatch({ type: 'addMenu' })}>Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                    </div>
                </div>
            </>
        )

    }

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
                </div>
                <div className="row">
                    <div className="col-xl-4">
                        <div className="card">
                            <div className='d-flex justify-content-between'>
                                <h4 className='mt-3 ms-5'>Menu Listing</h4>
                                <Button className="mt-3 me-2 mb-2 align-self-end " variant="secondary" onClick={() => dispatch({ type: 'addCategory' })}>
                                    <span className="btn-icon-start text-secondary">
                                        <i className="fa fa-plus color-secondary" />
                                    </span>
                                    Add new category
                                </Button>
                            </div>
                            <div className="card-body">

                                {orderTab.map((item, ind) => (
                                    <div
                                        className={`${ind === selectedItem ? 'orderin-selected' : 'orderin-bx'} d-flex align-items-center justify-content-between`}
                                        key={ind}
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => setSelectedItem(ind)}
                                    >
                                        <div>
                                            <h4>Order #{item.order}</h4>

                                        </div>
                                        <div className="d-flex align-items-center">
                                            <h4 className="text-primary mb-0">
                                                <Form.Check // prettier-ignore
                                                    type="switch"
                                                    id="custom-switch"
                                                    label=""
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </h4>
                                            <Link to={"#"} className="icon-bx"><i className="fa-solid fa-angle-right"></i></Link>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>
                    {selectedItem !== null && !state?.addMenu ? <div className="col-xl-8">
                        <div className="card">
                            <div className='justify-content-between d-flex m-2'>
                                <h4 className="cate-title m-3">Category Items Details</h4>
                                <Button className="me-2 mb-2 align-self-end" variant="info" onClick={() => dispatch({ type: 'addMenu' })}>
                                    <span className="btn-icon-start text-info">
                                        <i className="fa fa-plus color-info" />
                                    </span>
                                    Add new Item
                                </Button>
                            </div>
                            <div className="card-body align-items-end w-100">

                                {orderTab.map((item, ind) => (
                                    <div className="orderin-bx d-flex align-items-center justify-content-between" key={ind}>
                                        <div>
                                            <div className='d-flex'>
                                                <div className="d-flex align-items-center veg ">
                                                    <div className={["form-check me-3", `${Math.random() > 0.5 ? "style-1" : ''}`]}>
                                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault"
                                                            defaultChecked={true}
                                                        />
                                                    </div>

                                                </div>
                                                <h4 className='mt-2'>{item.title}-{ind + 1}</h4>
                                            </div>
                                            <span>June 1, 2020, 08:22 AM</span>
                                        </div>
                                        {/* <div className='d-flex'> */}
                                            <div className="d-flex align-items-center">
                                                <h4 className="text-primary mb-0 me-2">$202.00</h4>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <h4 className="text-primary mb-0">
                                                    <Form.Check // prettier-ignore
                                                        type="switch"
                                                        id="custom-switch"
                                                        label=""
                                                    />
                                                </h4>
                                            {/* </div> */}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div> : null}
                    {
                        selectedItem !== null && state?.addMenu ? (
                            <div className="col-xl-8">
                                <AddItemComponent />
                            </div>

                        ) : null
                    }
                </div>

            </div>
            <Modal
                className="modal fade"
                show={state.addCategory}
                onHide={() => dispatch({ type: 'addCategory' })}
                fullscreen={"xl-down"}
                backdrop={'static'}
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
                                    <input type="text" className="form-control" id="exampleInputText" placeholder="" />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => dispatch({ type: 'addCategory' })}>Close</button>
                    <button type="button" className="btn btn-primary"  onClick={() => dispatch({ type: 'addCategory' })}>Add</button>
                </div>

            </Modal>


        </>
    )
}

export default EditMenu
