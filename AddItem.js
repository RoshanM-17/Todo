import React from 'react'

import { FaPlus } from "react-icons/fa";

const AddItem = ({newItem,setNewItem,handlesubmit}) => {
  return (
    <form className='add-form' onSubmit={handlesubmit}>
        <input
            type="text"
            className='add-input'
            id='additem'    
            autoFocus
            placeholder='Enter a task'
            value={newItem}
            onChange={(e)=> setNewItem(e.target.value)}
            required
        />
        <button type='submit' className='add-button' title='Add Item'>
            <FaPlus />
        </button>
    </form>
  )
}

export default AddItem