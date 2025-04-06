import React from 'react'
import { Button } from 'react-bootstrap'

export default function CustomVariation({
    data = null,
    deleteVariant = () => { },
    handleVariant = () => { },
    label = "Variant",
    priceTitle = null
}) {
    const dataKey = label?.toLowerCase()
  return (
    <div>
        {
                    data?.map((variant, idx) => {
                        return (
                            <div className='d-flex justify-content-between' key={`vairnat -${idx}`}>
                                <div className="col-xl-7">
                                    <label >{label} Title</label>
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
    </div>
  )
}
