import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Dropdown, ListGroup, Modal } from 'react-bootstrap'
import { useMenuContext } from '../../../../context/menu'
import useMenuApi from '../../../../api/MenuApi/useMenuApi'
import { baseItemData } from '../../../../utilities/constants'
import { formatTimeString, hasValue } from '../../../../utilities/commonUtilities'
import TimePicker from 'react-time-picker/dist/TimePicker'

export default function AddItem({ iIndex = null, cIndex = null, itemId = null }) {
    const gstSlabs = [0, 5, 12, 18, 28]
    const { menu, setMenu, savingMenu, itemUpdated, setItemUpdated } = useMenuContext()
    const [data, setData] = useState(
        cIndex !== null && iIndex !== null ? menu?.[cIndex]?.['items']?.[iIndex]?.itemData : baseItemData
    )
    const { addMenuItem, editMenuItem, addItem, updateItem } = useMenuApi()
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

    useEffect(() => {
        setData(
            cIndex !== null && iIndex !== null ? menu?.[cIndex]?.['items']?.[iIndex]?.itemData : baseItemData
        )
    }, [itemId])

    const handleChange = key => value => {
        setData({ ...data, [key]: value })
        setItemUpdated(true)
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
        handleChange('availabeAllDay')(false)
    }

    const handleDeleteSlot = (index) => {
        handleChange('timeSlot')(data?.timeSlot?.filter((slot, idx) => idx !== index))
    }

    const handleVariant = (index, value, key) => {

        let tempVariant = [...data?.variant]
        tempVariant[index] = {
            ...tempVariant[index],
            [key]: value
        }

        handleChange('variant')(tempVariant)
    }

    const handleIngredient = (groupIndex, index, value, key) => {
        let tempIngredient = [...data?.ingredientGroups?.[groupIndex]?.ingredients]
        tempIngredient[index] = {
            ...tempIngredient[index],
            [key]: value
        }
        const updatedGroups = JSON.parse(JSON.stringify(data?.ingredientGroups || []))
        updatedGroups[groupIndex].ingredients = tempIngredient
        handleChange('ingredientGroups')(updatedGroups)
    }

    const handleCombo = (groupIndex, index, value, key) => {
        let tempCombo = [...data?.combosGroups?.[groupIndex]?.combos]
        tempCombo[index] = {
            ...tempCombo[index],
            [key]: value
        }
        const updatedGroups = JSON.parse(JSON.stringify(data?.combosGroups || []))
        updatedGroups[groupIndex].combos = tempCombo
        handleChange('combosGroups')(updatedGroups)
    }

    const addIngredient = (groupIndex) => {
        // Deep copy of the ingredientGroups array to avoid mutating the original data
        const updatedGroups = JSON.parse(JSON.stringify(data?.ingredientGroups || []));
        let ingredient = {
            name: "",
            price: ""
        }

        if (!updatedGroups[groupIndex]?.ingredients) {
            return false
        }

        // Append a new ingredient while keeping other properties intact
        updatedGroups[groupIndex] = {
            ...updatedGroups[groupIndex],
            ingredients: [
                ...(updatedGroups[groupIndex].ingredients || []),
                ingredient,
            ],
        };

        // Trigger the change handler with the updated data
        handleChange('ingredientGroups')(updatedGroups);
    };

    const addCombo = (groupIndex) => {
        // Deep copy of the combosGroups array to avoid mutating the original data
        const updatedGroups = JSON.parse(JSON.stringify(data?.combosGroups || []));
        let combo = {
            option: "",
            price: ""
        }

        if (!updatedGroups[groupIndex]?.combos) {
            return false
        }

        // Append a new ingredient while keeping other properties intact
        updatedGroups[groupIndex] = {
            ...updatedGroups[groupIndex],
            combos: [
                ...(updatedGroups[groupIndex].combos || []),
                combo,
            ],
        };
        // Trigger the change handler with the updated data
        handleChange('combosGroups')(updatedGroups);
    };

    const addIngredientGroup = () => {
        const updatedGroups = data?.ingredientGroups ? [...data?.ingredientGroups] : []

        // Append a new ingredient group
        updatedGroups.push({
            title: `Ingredients set - ${updatedGroups.length + 1}`,
            min: 1,
            max: 5,
            ingredients: [],
        });
        handleChange('ingredientGroups')(updatedGroups)
    }

    const addCombosGroup = () => {
        const updatedGroups = data?.combosGroups ? [...data?.combosGroups] : []

        // Append a new combo group
        updatedGroups.push({ combos: [] });
        handleChange('combosGroups')(updatedGroups)
    }

    const handleIngredientCount = key => (value, groupIndex) => {
        let tempIngredient = [...data?.ingredientGroups]
        tempIngredient[groupIndex] = {
            ...tempIngredient[groupIndex],
            [key]: value
        }
        let updatedGroups = JSON.parse(JSON.stringify(data?.ingredientGroups || []))
        updatedGroups = tempIngredient
        handleChange('ingredientGroups')(updatedGroups)
    }

    const handleIngredientChange = ({
        groupIndex = 0,
        value
    }) => {
        console.log("value", value, groupIndex)
        let tempGroups = data?.ingredientGroups?.length ? [...data?.ingredientGroups] : []
        console.log("tempGroups", tempGroups, data?.ingredientGroups)
        tempGroups[groupIndex] = value
        console.log("after tempGroups", tempGroups)
        handleChange('ingredientGroups')(tempGroups)
    }

    const deleteIngredientGroup = (index) => {
        let tempGroups = [...data?.ingredientGroups]
        tempGroups = tempGroups?.filter((_, idx) => idx !== index)
        handleChange('ingredientGroups')(tempGroups)
    }

    const deleteIngrdient = (groupIndex, ingredientIndex) => {
        if (data?.ingredientGroups?.[groupIndex]?.ingredients) {
            const updatedData = data
            updatedData?.ingredientGroups?.[groupIndex]?.ingredients?.splice(ingredientIndex, 1)
            handleChange('ingredientGroups')(updatedData?.ingredientGroups)
        }
    }

    const deleteCombos = (groupIndex, comboIndex) => {
        if (data?.combosGroups?.[groupIndex]?.combos) {
            const updatedData = data
            updatedData?.combosGroups?.[groupIndex]?.combos?.splice(comboIndex, 1)
            handleChange('CombosGroups')(updatedData?.combosGroups)
        }
    }

    const deleteIngrdientGroup = (groupIndex) => {
        if (data?.ingredientGroups?.[groupIndex]) {
            const updatedData = data
            updatedData?.ingredientGroups?.splice(groupIndex, 1)
            handleChange('ingredientGroups')(updatedData?.ingredientGroups)
        }
    }

    const deleteCombosGroups = (groupIndex) => {
        if (data?.combosGroups?.[groupIndex]) {
            const updatedData = data
            updatedData?.combosGroups?.splice(groupIndex, 1)
            handleChange('CombosGroups')(updatedData?.combosGroups)
        }
    }

    return (
        <div className="card">
            <div className='justify-content-between d-flex m-2'>
                <h4 className="cate-title m-3">Category Items Details</h4>

                <Button className="me-2 mb-2 align-self-end" variant="info" disabled={!itemUpdated} onClick={() => dispatch({ type: 'addMenu' })}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-save color-save" />
                    </span>
                    Save
                </Button>

                <Button className="me-2 mb-2 align-self-end" variant="danger" onClick={() => dispatch({ type: 'addMenu' })}>
                    <span className="btn-icon-start text-danger">
                        <i className="fa fa-window-close color-danger" />
                    </span>
                    Close
                </Button>
            </div>
            <div className='card-body'>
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
                    data?.timeSlot?.map((slot, index) => {
                        return (

                            <div className='d-flex justify-content-between' key={`time-${index}`}>
                                <div className=" d-flex  ">
                                    <div style={{ marginRight: '2rem' }}>
                                        <label >From: </label>
                                        <div className="row picker-data">
                                            <div className="col-md-6 col-xl-3 col-xxl-6 mb-3">
                                                <div className="color-time-picker style-1">
                                                    <TimePicker value={slot?.from ?? new Date()} format={"HH:m a"} onChange={e => handleSlotTimeChange('from', e, index)} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginRight: '2rem' }}>
                                        <label >To: </label>
                                        <div className="row picker-data">
                                            <div className="col-md-6 col-xl-3 col-xxl-6 mb-3">
                                                <div className="color-time-picker style-1">
                                                    <TimePicker value={slot?.to ?? new Date()} format={"HH:m a"} onChange={e => handleSlotTimeChange('to', e, index)} />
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
                    })}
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
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Custom Ingredients Group</h5>
                {data?.ingredientGroups?.length
                    ? data?.ingredientGroups?.map(({ ingredients, min, max }, idx) => {
                        return <>
                            {/* <label className="form-check-label">
                            <input
                                type="checkbox"
                                className="form-check-input me-3 align-self-center"
                                value=""

                                defaultChecked={false}
                                checked={data?.ingredientsMandatory}
                                onChange={() => handleChange('ingredientsMandatory')(!data?.ingredientsMandatory)}
                            />
                            Ingredient selection mandatory
                        </label> */}
                            <div className='d-flex text-center' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                <h5 style={{ marginBottom: '0px' }}>{`Ingredients set - ${idx + 1}`}</h5>
                                <Button className="me-1" variant="danger" onClick={() => deleteIngrdientGroup(idx)}>
                                    <i className="fa fa-trash color-danger" />
                                </Button>
                            </div>
                            {ingredients?.length ? ingredients?.map((ingredient, index) => {
                                return (
                                    <div style={{ border: '1px solid darkgrey', padding: '10px', marginTop: '10px' }}>
                                        <h5>{`Ingredient - ${index + 1}`}</h5>
                                        <div className='d-flex justify-content-between' key={`vairnat -${index}`}>
                                            <div className="col-xl-7">
                                                <label >Variant Title</label>
                                                <input type="text" className="form-control" id="exampleInputText" value={ingredient?.name} placeholder="" onChange={(e) => handleIngredient(idx, index, e.target.value, 'name')} />
                                            </div>
                                            <div className="col-xl-2">
                                                <label >Item price</label>
                                                <input type="number" className="form-control" id="exampleInputnumber" value={ingredient?.price} onChange={(e) => handleIngredient(idx, index, e.target.value, 'price')} />
                                            </div>
                                            <div className="col-xl-2">
                                                <Button className="me-1" variant="danger" onClick={() => deleteIngrdient(idx, index)} style={{ marginTop: '1.8rem' }}>
                                                    {/* <span className="btn-icon-start text-danger"> */}
                                                    <i className="fa fa-trash color-danger" />
                                                    {/* </span> */}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }) : null}
                            <Button className=" mt-4 me-2 mb-2 align-self-end" variant="link" onClick={() => addIngredient(idx || 0)}>
                                <span className="btn-icon-start text-info">
                                    <i className="fa fa-plus color-info" />
                                </span>
                                Add Ingredients
                            </Button>
                            <div className='d-flex'>
                                <div className="col-xl-4 me-4">
                                    <label >Min. ingredients</label>
                                    <input type="number" className="form-control" id="exampleInputnumber" value={min ?? ""} onChange={(e) => handleIngredientCount('min')(e.target.value, idx)} />
                                </div>
                                <div className="col-xl-4">
                                    <label >Max. ingredients</label>
                                    <input type="number" className="form-control" id="exampleInputnumber" value={max ?? ""} onChange={(e) => handleIngredientCount('max')(e.target.value, idx)} />
                                </div>
                            </div>
                        </>
                    }) : null}

                <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" onClick={addIngredientGroup}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add Ingredients Group
                </Button>
                <hr />
                <h5 className="modal-title mb-2" id="exampleModalLabel" >Custom Combos Group</h5>
                {data?.combosGroups?.length
                    ? data?.combosGroups?.map(({ combos }, idx) => {
                        return <>
                            <div className='d-flex text-center' style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                <h5 style={{ marginBottom: '0px' }}>{`Combos option set - ${idx + 1}`}</h5>
                                <Button className="me-1" variant="danger" onClick={() => deleteCombosGroups(idx)}>
                                    <i className="fa fa-trash color-danger" />
                                </Button>
                            </div>
                            {combos?.length ? combos?.map((combo, index) => {
                                return (
                                    <div style={{ border: '1px solid darkgrey', padding: '10px', marginTop: '10px' }}>
                                        <h5>{`Combo Option - ${index + 1}`}</h5>
                                        <div className='d-flex justify-content-between' key={`vairnat -${index}`}>
                                            <div className="col-xl-7">
                                                <label >Combo option name</label>
                                                <input type="text" className="form-control" id="exampleInputText" value={combo?.option} placeholder="" onChange={(e) => handleCombo(idx, index, e.target.value, 'option')} />
                                            </div>
                                            <div className="col-xl-2">
                                                <label >Additional price</label>
                                                <input type="number" className="form-control" id="exampleInputnumber" value={combo?.price} onChange={(e) => handleCombo(idx, index, e.target.value, 'price')} />
                                            </div>
                                            <div className="col-xl-2">
                                                <Button className="me-1" variant="danger" onClick={() => deleteCombos(idx, index)} style={{ marginTop: '1.8rem' }}>
                                                    {/* <span className="btn-icon-start text-danger"> */}
                                                    <i className="fa fa-trash color-danger" />
                                                    {/* </span> */}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }) : null}
                            <Button className="d-block mt-4 me-2 mb-2 align-self-end" variant="link" onClick={() => addCombo(idx || 0)}>
                                <span className="btn-icon-start text-info">
                                    <i className="fa fa-plus color-info" />
                                </span>
                                Add Combos Option
                            </Button>
                        </>
                    }) : null}

                <Button className=" mt-4 me-2 mb-2 align-self-end" variant="info" onClick={addCombosGroup}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add Combos Group
                </Button>

            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => dispatch({ type: 'addMenu' })}>Close</button>
                <button type="button" className="btn btn-primary">Save changes</button>
            </div>

        </div>
    )
}
