import React, { useState } from 'react'
import { Button } from 'react-bootstrap';
import CustomVariation from './CustomVariation';

export default function IngredientGroup({
    groupIndex = 0,
    group = [],
    handleIngredientChange = () => { },
    deleteIngredientGroup = () => { },
    title = 'Ingredients',
    dataKey = 'ingredients'
}) {
    const [expanded, setExpanded] = useState(true);

let min = parseInt(group?.ingredient?.min || group?.min ? group?.ingredient?.min ?? group?.min : "1")
let max = parseInt(group?.ingredient?.max || group?.max ? group?.ingredient?.max ?? group?.max : "1")

    const addIngredient = () => {

        let ingredient = {
            "name": "",
            "price": ""

        }
        let tempGroup = {}
        try {

            tempGroup = { ...group }
        } catch (error) {

        }

        if (tempGroup?.[dataKey]?.length) {
            tempGroup?.[dataKey]?.push(ingredient)
        } else {
            tempGroup[dataKey] = [ingredient]
        }
        handleIngredientChange({
            groupIndex,
            value: tempGroup
        })

    }

    const handleDataChange = (index, text, key) => {
        let tempGroup = { ...group }
        tempGroup[dataKey][index][key] = text
        handleIngredientChange({
            groupIndex,
            value: tempGroup
        })
    }

    const deleteIngrdient = (index) => {
        let tempGroup = { ...group }
        tempGroup[dataKey] = tempGroup?.[dataKey]?.filter((_, idx) => idx !== index)
        handleIngredientChange({
            groupIndex,
            value: tempGroup
        })
    }

    const handleIngredientMandatory = (value) => {
        let tempGroup = { ...group }
        tempGroup = { ...tempGroup, ingredientsMandatory: value }
        handleIngredientChange({
            groupIndex,
            value: tempGroup
        })

    }

    const handleIngredientCount = (key) => (text) => {
        let tempGroup = { ...group }
        tempGroup = { ...tempGroup, [key]: text }
        handleIngredientChange({
            groupIndex,
            value: tempGroup
        })
    }


    return (
        <div>
            

            <div className="card" style={{ padding: '1rem', }}>
                <div className=' d-flex m-2 align-center' style={{alignItems: 'center', justifyContent: 'center'}}>
                    <h6 className="modal-title mb-2 mr-2 align-self-centre" id="exampleModalLabel" >{`${title} set - ${groupIndex + 1}`}</h6>
                    {/* <div className="col-xl-2"> */}
                        <Button className="me-1" variant="danger" onClick={() => deleteIngredientGroup(groupIndex)} style={{marginLeft: '1rem', padding: '0.6rem',}}>
                            {/* <span className="btn-icon-start text-danger"> */}
                            <i className="fa fa-trash color-danger" />
                            {/* </span> */}
                        </Button>
                    {/* </div> */}
                </div>
                <CustomVariation
                    data={group?.[dataKey]}
                    deleteVariant={deleteIngrdient}
                    handleVariant={handleDataChange}
                    label={title}
                    priceTitle={"Additional"}

                />
                <Button className=" mt-4 me-2 mb-2 align-self-center" variant="info" onClick={addIngredient}>
                    <span className="btn-icon-start text-info">
                        <i className="fa fa-plus color-info" />
                    </span>
                    Add {title}
                </Button>
            {group?.[dataKey]?.[0]?.name?.length &&
                group?.[dataKey]?.[0]?.price?.length
                ?
                <>
                    <label className="form-check-label">
                        <input
                            type="checkbox"
                            className="form-check-input me-3 align-self-center"
                            value=""

                            defaultChecked={false}
                            checked={group?.ingredientsMandatory}
                            onChange={() => handleIngredientMandatory(!group?.ingredientsMandatory)}
                        />
                        {title} selection mandatory
                    </label>
                    <div className='d-flex mb-4'>

                        <div className="col-xl-2 me-4">
                            <label >Min. {title}</label>
                            <input type="number" className="form-control" id="exampleInputnumber"  value={min} onChange={(e) => handleIngredientCount('min')(e.target.value)} />
                        </div>
                        <div className="col-xl-2">
                            <label >Max. {title}</label>
                            <input type="number" className="form-control" id="exampleInputnumber"  value={max} onChange={(e) => handleIngredientCount('max')(e.target.value)} />
                        </div>
                    </div>
                </>
                : null}
            </div>

        </div>
    )
}
