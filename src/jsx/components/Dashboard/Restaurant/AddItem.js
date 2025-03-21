import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Dropdown, ListGroup, Modal } from 'react-bootstrap'
import { useMenuContext } from '../../../../context/menu'
import useMenuApi from '../../../../api/MenuApi/useMenuApi'
import { baseItemData, valueToLabel } from '../../../../utilities/constants'
import validateItemData, { formatTimeString, getBase64Image, hasValue } from '../../../../utilities/commonUtilities'
// import TimePicker from 'react-time-picker/dist/TimePicker'
// import TimePicker from '@ashwinthomas/react-time-picker-dropdown';
import TimePicker from 'react-bootstrap-time-picker';
import { timeFromInt } from 'time-number';
import { timeToInt } from 'time-number';
import AddImage from './AddImage'
import swal from 'sweetalert'
import ImageCropModal from './ImageCropModal'
import uploadImage from './../../../../images/uploadImage.jpg';
import isEqual from 'react-fast-compare'

export default function AddItem({ iIndex = null, cIndex = null, itemId = null }) {
    const gstSlabs = [0, 5, 12, 18, 28]
    const { menu, setMenu, savingMenu, itemUpdated, setItemUpdated } = useMenuContext()
    const [data, setData] = useState(
        cIndex !== null && iIndex !== null ? menu?.[cIndex]?.['items']?.[iIndex]?.itemData : baseItemData
    )
    const originalData = cIndex !== null && iIndex !== null ? menu?.[cIndex]?.['items']?.[iIndex]?.itemData : baseItemData
    const { addItem, updateItem, deleteItem } = useMenuApi()
    const [showTimeDialog, setShowTimeDialog] = useState(false)
    const refRBSheet = useRef();
    const [imageQuality, setImageQuality] = useState(10)
    const cookingTimes = Array(6).fill(0).map((_, i) => (i + 1) * 5);
    const [imageSizes, setImageSizes] = useState(null)
    const [openModal, setOpenModal] = useState(0)
    const [isLoading, setIsLoading] = useState(false)
    const [showBottomSheet, setShowBottomSheet] = useState(false)
    const [dialogTitle, setDialogTitle] = useState(null)
    const [saving, setSaving] = useState(false)
    const categories = menu?.map(category => category?.name)
    const foodTypes = ['VEG', 'NON-VEG', 'EGG']
    // const foodColors = [colors.veg, colors.nonveg, colors.egg]
    const servings = [`1-person`, ...Array(8).fill(0).map((_, i) => `${i + 1} - ${i + 2} persons`)]
    const prepTime = Array(8).fill(0).map((_, i) => `${(i + 1) * 5} min.`)
    const [clockIndex, setClockIndex] = useState({
        type: null,
        index: null
    })

    const [showImageSelector, setShowImageSelector] = useState(false)

    const updateMenuItem = itemId ? updateItem : addItem


    const handleDelete = () => {
        swal({
            title: "Are you sure?",
            text:
                `${data?.name} will be permanetly deleted!!`,
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then((willDelete) => {
            if (willDelete) {
                // setSelectedItem(null)
                // setItemUpdated(false)
                // setAddItem(true)
                deleteItem(cIndex, iIndex)
            }
        })
    }

    const handleSubmit = () => {
        const dataValid = validateItemData(data)
        if (dataValid?.valid) {
            setSaving(true)
            updateMenuItem(cIndex ?? data?.["Category"], iIndex, data)
                .then(res => {
                    setItemUpdated(false)
                    // res ? alert("Menu updated Sucessfully") : alert(updateFailedMsg)
                })
                .catch(err => {
                    // console.log('err',err)
                    // alert(updateFailedMsg)
                })
                .finally(() => setSaving(false))
        } else {
            swal(`${valueToLabel[dataValid?.error]} is not valid. Please verify!`, {icon:'error'})
        }

    }

    useEffect(() => {
        setData(
            cIndex !== null && iIndex !== null ? menu?.[cIndex]?.['items']?.[iIndex]?.itemData : baseItemData
        )
    }, [itemId])

    const handleChange = key => value => {
        setData({ ...data, [key]: value })
    }


    useEffect(() => {
        setItemUpdated(!isEqual(originalData, data))

    },[data])
    
    

    const handleImageChange = (image) => {
        let compressedImage = image
        setData({
            ...data,
            imageAsset: compressedImage,
            image: "image?.path"
        })
    }

    const pickImage = (image) => {
        handleImageChange(`${image}`?.replace(/'/g, ''))
        setShowImageSelector(false)
    }

    const addTimeSlot = () => {
        if (data?.timeSlot?.length) {
            handleChange('timeSlot')([...data?.timeSlot, [{
                from: null,
                to: null,
            }]])
        } else {
            handleChange('timeSlot')([{
                from: null,
                to: null,
            }])
        }
    }

    const addVariant = () => {
        const tempVariant = {
            name: '',
            price: '',
        }
        if (data?.variant) {
            handleChange('variant')([...data?.variant, tempVariant])
        } else {
            handleChange('variant')([tempVariant])

        }

    }

    const deleteVariant = (index) => {
        if (data?.variant?.length) {
            handleChange('variant')(
                data?.variant?.filter((_, i) => i !== index)
            )
        }
    }

    const handleSlotTimeChange = (type, e, index) => {
        const value = formatTimeString(e)
        setClockIndex({
            type: null,
            index: null
        })

        let tempTimeSlot = [...data?.timeSlot]
        tempTimeSlot[index][type] = value

        handleChange('timeSlot')([...tempTimeSlot])
    }

    const handleDeleteSlot = (index) => {
        let newData = data?.timeSlot?.filter((slot, idx) => idx !== index)
        handleChange('timeSlot')(newData)
        
    }

    useEffect(() => {
            handleChange('availabeAllDay')(!data?.timeSlot?.length)
        

    },[data?.timeSlot])

    const handleVariant = (index, value, key) => {

        let tempVariant = [...data?.variant]
        tempVariant[index] = {
            ...tempVariant[index],
            [key]: value
        }

        handleChange('variant')(tempVariant)
    }

    const handleIngredient = (index, value, key) => {
        let tempIngredient = [...data?.ingredient?.ingredients]
        tempIngredient[index] = {
            ...tempIngredient[index],
            [key]: value
        }
        let updatedIngredientData = {
            ...data?.ingredient,
            ingredients: tempIngredient
        }
        handleChange('ingredient')(updatedIngredientData)
    }
    const addIngredient = () => {
        const tempIngredient = {
            name: '',
            price: '',
        }
        if (data?.ingredient) {
            handleChange('ingredient')({ingredients:[...data?.ingredient?.ingredients, tempIngredient]})
        } else {
            handleChange('ingredient')({ingredients:[tempIngredient]})

        }

    }

    const handleIngredientCount = key => value => {
        let tempIngredients = data?.ingredient
        tempIngredients = {
            ...tempIngredients,
            [key] : value
        }
        setData({...data, ingredient: tempIngredients})
    }

    const deleteIngrdient = (index) => {
        if (data?.ingredient?.ingredients?.length) {
            handleChange('ingredient')({

                ingredients: data?.ingredient?.ingredients?.filter((_, i) => i !== index)
            }
            )
        }
    }
    return (
        <div className="card">
            <ImageCropModal visible={showImageSelector} setVisible={setShowImageSelector} callback={pickImage}/>
            <div className='justify-content-between d-flex m-2'>
                <h4 className="cate-title m-3">Category Items Details</h4>

                {itemId ?  <Button className="me-2 mb-2 align-self-end" variant="danger" disabled={saving} onClick={handleDelete}>
                    <span className="btn-icon-start text-danger">
                        <i className="fa fa-window-close color-danger" />
                    </span>
                    {saving ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>  : "Delete"}
                </Button> : null}
                <Button className="me-2 mb-2 align-self-end" variant="info" disabled={!itemUpdated || saving} onClick={handleSubmit}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-save color-save" />
                    </span> 
                    {saving ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>  : "Save"}
                </Button>

            </div>
            <div className='card-body'>
                <div className='d-flex justify-content-between align-items-center'>
                    
                <div>
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Category</h5>
                <Dropdown className='mb-2' onSelect={e => handleChange('Category')(e)}>
                    <Dropdown.Toggle variant="primary">
                        {hasValue(data?.Category) ? `${categories[data?.Category]}` : "Category"}
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                        {
                            menu?.map((category, cIdx) => {
                                return (

                                    <Dropdown.Item eventKey={cIdx} key={`cdropdown-${cIdx}`} href="#" >{category?.name}</Dropdown.Item>
                                )
                            })
                        }

                    </Dropdown.Menu>
                </Dropdown>
                </div>
                <div style={{flexDirection: 'column', display: 'flex', alignItems: 'center'}}>

                <img 
                    src={data?.imageAsset?.length ? getBase64Image(data?.imageAsset) : uploadImage} 
                    alt='upload Image' 
                    onClick={() => setShowImageSelector(true)}
                    style={{
                        height: '15rem',
                        width: '15rem',
                        cursor: 'pointer',
                        objectFit: 'contain',
                        marginBottom: '1rem'
                    }}
                    />
                    <label className="form-label">**Click to change image </label>
                </div>
                {/* <AddImage image={data?.imageAsset} setImage={handleImageChange}/> */}
                </div>

                <div className="modal-inside">
                    <label className="form-label">Item Title</label>
                    <input type="text" className="form-control" id="exampleInputText" placeholder="" onChange={e => handleChange('name')(e.target.value)} value={data?.name} />
                </div>
                <div className="d-flex align-items-center veg justify-content-center" style={{ cursor: 'pointer' }}>
                    <div className="form-check style-1 me-3" >
                        <input className="form-check-input" style={{ cursor: 'pointer' }} checked={data?.foodType === 0} onChange={() => handleChange('foodType')(0)} type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                        <label className="form-check-label" style={{ cursor: 'pointer' }} >Veg</label>
                    </div>
                    <div className="form-check me-3 ">
                        <input className="form-check-input" style={{ cursor: 'pointer' }} checked={data?.foodType === 1} onChange={() => handleChange('foodType')(1)} type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                        <label className="form-check-label" style={{ cursor: 'pointer' }} >Non veg</label>
                    </div>
                    <div className="form-check style-2 me-3">
                        <input className="form-check-input" style={{ cursor: 'pointer' }} checked={data?.foodType === 2} onChange={() => handleChange('foodType')(2)} type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                        <label className="form-check-label" style={{ cursor: 'pointer' }} >Egg</label>
                    </div>
                </div>
                <div className="row">
                    <div className="col-xl-4">
                        <div className="modal-inside">
                            <label >Item Pricing</label>
                            <input type="number" className="form-control" id="exampleInputnumber" onChange={e => handleChange('price')(e.target.value)} value={data?.price} />
                        </div>
                    </div>

                    <div className="col-xl-4">
                        <div className="modal-inside">
                            <label >GST</label>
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
                                            gstSlabs?.map((gst, ind) => <Dropdown.Item key={`gst-${ind}`} href="#">{gst}%</Dropdown.Item>)
                                        }
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Col>
                        </div>
                    </div>
                </div>
                <div className="modal-inside">
                    <label >Item description</label>
                    <textarea
                        onChange={e => handleChange('desc')(e.target.value)}
                        className="form-control heigh"
                        // rows="4"
                        style={{ height: '100px' }}

                        id="comment"
                        value={data?.desc}
                    ></textarea>
                </div>

                <div className='d-flex justify-content-evenly'>
                    <div className="basic-dropdown">
                        <label >Serving Info</label>
                        <Dropdown onSelect={(e) => handleChange('Serving Info')(e)}>
                            <Dropdown.Toggle
                                variant="outline-primary"
                                size="xl"
                                className="mt-1 mb-2"

                                value={data?.['Serving Info']}


                            >
                                {hasValue(data?.['Serving Info']) ? servings[data?.['Serving Info']] : "Serves"}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                {
                                    servings?.map((value, ind) => <Dropdown.Item eventKey={ind} key={`serves-${ind}`} href="#">{value}</Dropdown.Item>)
                                }
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div className="basic-dropdown">
                        <label >Cooking time</label>
                        <Dropdown onSelect={(e) => handleChange('Preparation time')(e)}>
                            <Dropdown.Toggle
                                variant="outline-primary"
                                size="xl"
                                className="mt-1 mb-2"
                                value={0}

                            >
                                {hasValue(data?.['Preparation time']) ? `${cookingTimes[data?.['Preparation time']]} min.` : "Add time"}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                {
                                    cookingTimes?.map((value, ind) => <Dropdown.Item eventKey={ind} key={`time-${ind}`} href="#">{value} min.</Dropdown.Item>)
                                }
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
                <hr />
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Available time slot</h5>
                <div className="form-check form-check-inline">
                    <label className="form-check-label">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            value=""
                            defaultChecked={false}
                            checked={data?.availabeAllDay}
                            onChange={() => handleChange('availabeAllDay')(!data?.availabeAllDay)}
                        />
                        Availble All day
                    </label>
                </div>
                {
                    data?.timeSlot?.length ? data?.timeSlot?.map((slot, index) => {
                        return (
                            
                            <div className='d-flex justify-content-between' key={`time-${index}`}>
                                <div className=" d-flex  ">
                                    <div style={{ marginRight: '2rem' }}>
                                        <label >From: </label>
                                        <div className="row picker-data">
                                            <div className="col-md-6 col-xl-3 col-xxl-6 mb-6">
                                                <div className="color-time-picker style-1" style={{width: '10rem'}}>
                                                    <TimePicker 
                                                        value={ timeToInt(slot?.from ?? "00:00"  )} 
                                                        onChange={(time) => handleSlotTimeChange('from', timeFromInt(time), index)}
                                                        />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginRight: '2rem' }}>
                                        <label >To: </label>
                                        <div className="row picker-data">
                                            <div className="col-md-6 col-xl-3 col-xxl-6 mb-6">
                                                <div className="color-time-picker style-1" style={{width: '10rem'}}>
                                                    {/* <TimePicker value={slot?.to ?? new Date()} format={"HH:m a"} onChange={e => handleSlotTimeChange('to', e, index)} /> */}
                                                    <TimePicker 
                                                        value={ timeToInt(slot?.to ?? "00:00" )} 
                                                        onChange={(time) => handleSlotTimeChange('to', timeFromInt(time), index)}
                                                        />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ paddingTop: '2rem' }}>

                                        <Button className="me-2" variant="danger" onClick={() => handleDeleteSlot(index)}>
                                            <span className="btn-icon-start text-danger">
                                                <i className="fa fa-trash color-danger" />
                                            </span>
                                            Delete
                                        </Button>
                                    </div>
                                </div>


                            </div>
                        )
                    }) : null}
                <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" onClick={addTimeSlot}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add Slot
                </Button>
                <hr />
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Variations</h5>
                {data?.variant?.length
                    ?
                    <label className="form-check-label">
                        <input
                            type="checkbox"
                            className="form-check-input me-3 align-self-center"
                            value=""

                            defaultChecked={false}
                            checked={data?.variantMandatory}
                            onChange={() => handleChange('variantMandatory')(!data?.variantMandatory)}
                        />
                        Variant selection mandatory
                    </label>

                    : null}
                {
                    data?.variant?.map((variant, idx) => {
                        return (
                            <div className='d-flex justify-content-between' key={`vairnat -${idx}`}>
                                <div className="col-xl-7">
                                    <label >Variant Title</label>
                                    <input type="text" className="form-control" id="exampleInputText" value={variant?.name} placeholder="" onChange={(e) => handleVariant(idx, e.target.value, 'name')} />
                                </div>
                                <div className="col-xl-2">
                                    <label >Item price</label>
                                    <input type="number" className="form-control" id="exampleInputnumber" value={variant?.price} onChange={(e) => handleVariant(idx, e.target.value, 'price')} />
                                </div>
                                <div className="col-xl-2">
                                    <Button className="me-1" variant="danger" onClick={() => deleteVariant(idx)} style={{ marginTop: '1.8rem' }}>
                                        {/* <span className="btn-icon-start text-danger"> */}
                                        <i className="fa fa-trash color-danger" />
                                        {/* </span> */}
                                    </Button>
                                </div>
                            </div>
                        )
                    })
                }

                <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" onClick={addVariant}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add Variations
                </Button>
                <hr />
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Ingredients</h5>
                {data?.ingredient?.ingredients?.length
                    ?
                    <>
                        <label className="form-check-label">
                            <input
                                type="checkbox"
                                className="form-check-input me-3 align-self-center"
                                value=""

                                defaultChecked={false}
                                checked={data?.ingredientsMandatory}
                                onChange={() => handleChange('ingredientsMandatory')(!data?.ingredientsMandatory)}
                            />
                            Ingredient selection mandatory
                        </label>
                        <div className='d-flex'>

                        <div className="col-xl-2 me-4">
                            <label >Min. ingredients</label>
                            <input type="number" className="form-control" id="exampleInputnumber" value={data?.ingredient?.min ?? ""} onChange={(e) => handleIngredientCount('min')(e.target.value)} />
                        </div>
                        <div className="col-xl-2">
                            <label >Max. ingredients</label>
                            <input type="number" className="form-control" id="exampleInputnumber" value={data?.ingredient?.max ?? ""} onChange={(e) => handleIngredientCount('max')(e.target.value)} />
                        </div>
                        </div>
                    </>
                    : null}

                {
                    data?.ingredient?.ingredients?.map((ingredient, idx) => {
                        return (
                            <div className='d-flex justify-content-between' key={`vairnat -${idx}`}>
                                <div className="col-xl-7">
                                    <label >Variant Title</label>
                                    <input type="text" className="form-control" id="exampleInputText" value={ingredient?.name} placeholder="" onChange={(e) => handleIngredient(idx, e.target.value, 'name')} />
                                </div>
                                <div className="col-xl-2">
                                    <label >Item price</label>
                                    <input type="number" className="form-control" id="exampleInputnumber" value={ingredient?.price} onChange={(e) => handleIngredient(idx, e.target.value, 'price')} />
                                </div>
                                <div className="col-xl-2">
                                    <Button className="me-1" variant="danger" onClick={() => deleteIngrdient(idx)} style={{ marginTop: '1.8rem' }}>
                                        {/* <span className="btn-icon-start text-danger"> */}
                                        <i className="fa fa-trash color-danger" />
                                        {/* </span> */}
                                    </Button>
                                </div>
                            </div>
                        )
                    })
                }

                <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" onClick={addIngredient}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add Ingredients
                </Button>
            </div>
            <div className="modal-footer">
                {/* <button type="button" className="btn btn-secondary" onClick={() => dispatch({ type: 'addMenu' })}>Close</button> */}
                <button type="button" className="btn btn-primary" disabled={!itemUpdated || saving} onClick={handleSubmit}>
                {saving ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>  : "Save"}
                </button>
            </div>

        </div>
    )
}
