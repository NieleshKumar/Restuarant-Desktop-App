import React from 'react'
import AddItem from './AddItem'

export default function EditItem({
    cIndex= null, 
    iIndex = null ,
    itemId = null
}) {
  return (
    <AddItem 
    // itemData={null}
    itemId={itemId}
    cIndex={cIndex}
    iIndex={iIndex}/>
  )
}
