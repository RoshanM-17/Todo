import React from 'react';
import { useState } from 'react';
import { BsFillTrashFill } from "react-icons/bs";



const Content = ({items,handlechange,handledelete}) => {
    
  return (
    <main className='todo-content'>
        <div className='todo-box'>
            <h2 className='todo-heading'>My Tasks</h2>
            <ul className='todo-list'>
                {items.map((item)=>(
                    <li className={`todo-item ${item.checked ? 'checked': ''}`} key={item.id}>
                        <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={()=>handlechange(item.id)}
                        />

                        <label onDoubleClick={()=>handlechange(item.id)}>{item.item}</label>

                        <BsFillTrashFill className='delete-icon' tabIndex="0" onClick={()=>handledelete(item.id)}/>
                </li>
                ))}

            </ul>

        </div>
    </main>
  )
}

export default Content