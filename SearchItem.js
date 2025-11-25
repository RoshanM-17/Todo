import React from 'react'

import {FaSearch} from "react-icons/fa";

const SearchItem = ({SearchItem, setSearchItem}) => {
    return (
        <form className='search-form' onSubmit={(e)=> e.preventDefault()}>
        <input
            type="text"
            className='search-input'
            placeholder='Search'
            autoFocus
            value={SearchItem}
            onChange={(e)=> setSearchItem(e.target.value)}
        />  
            <button type="submit" className="search-button" title="Search" disabled>
            <FaSearch />
            </button>
        </form>
    )
}

export default SearchItem