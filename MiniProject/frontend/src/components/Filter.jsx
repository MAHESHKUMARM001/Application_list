import React from 'react'

const Filter = ({ filters, onSearchChange, onCategoryChange, onStatusChange }) => {
    return (
        <div className='filter'>
            <div className='filter-contenter'>
                <p>Filter</p>
                <input
                    type='text'
                    placeholder='Search by Application Name'
                    value={filters.search}
                    onChange={(e) => onSearchChange(e.target.value)}
                />

                <select
                    value={filters.category}
                    onChange={(e) => onCategoryChange(e.target.value)}
                >
                    <option value=''>All Categories</option>
                    <option value='Event Management'>Event Management</option>
                    <option value='Finance'>Finance</option>
                    <option value='Retail'>Retail</option>
                    <option value='Data Science'>Data Science</option>
                    <option value='Security'>Security</option>
                    <option value='DevOps'>DevOps</option>
                </select>




                <select value={filters.status} onChange={(e) => onStatusChange(e.target.value)}>
                    <option value=''>All Status</option>
                    <option value='In Progress'>Todo</option>
                    <option value='Ongoing'>In Progress</option>
                    <option value='Completed'>Completed</option>
                </select>
            </div>
        </div>
    )
}

export default Filter