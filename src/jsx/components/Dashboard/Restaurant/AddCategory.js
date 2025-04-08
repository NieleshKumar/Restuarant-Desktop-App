import React, { useEffect, useState } from 'react'
import { Modal } from 'react-bootstrap'
import { useMenuContext } from '../../../../context/menu'

export default function AddCategory() {
    const {
        editedCatgeory, 
        setEditedCatgeory,
        setShowCategoryDialog,
        handleUpdateCategories,
        handleDeleteCategory,
        savingMenu,
        showCategoryDialog
    } = useMenuContext()
    const add = editedCatgeory?.type === 'add'
    const [value, setValue] = useState(editedCatgeory?.value)

    const handleChange = (text) => {
        setEditedCatgeory({...editedCatgeory, value: text})
        setValue(text)
    }

    const handleSave = () => {
        if(savingMenu)return
        handleUpdateCategories()
    }
    const handleCancel = () => {
        setShowCategoryDialog(false)
    }

    

    const handleDelete = () => {

        swal({
            title: 'Are you sure ? ',
            text:
                'All items listed in this category will be deleted!!',
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then((willDelete) => {
            if (willDelete) {
                handleDeleteCategory()
            }
        })
    }
    return (
        <Modal
            className="modal fade"
            show={showCategoryDialog}
            onHide={handleCancel}
            fullscreen={"xl-down"}
            backdrop={'static'}
            centered
            onEscapeKeyDown={(e) => e.preventDefault()}
        >
            
            <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel" >{add ? 'Add' : 'Edit'} Category</h5>
                <button type="button" className="btn-close" onClick={handleCancel}></button>
            </div>
            <div className="modal-body">
                <div className="row">
                    <div className="col-xl-12">
                        <form>
                            <h5 className="modal-title mb-2" id="exampleModalLabel" >Category title</h5>

                            <div className="modal-inside">
                                <input type="text" className="form-control"  value={editedCatgeory?.value} onChange={(e) => handleChange(e.target.value)} placeholder="" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
                {!add ? <button type="button" className="btn btn-danger" onClick={handleDelete}>Delete</button> : null}
                <button type="button" className="btn btn-primary" onClick={handleSave}>Save</button>
            </div>

        </Modal>
    )
}
