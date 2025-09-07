import React from 'react'

const DescriptionHeader = ({cards}) => {
    return (
        <div className='Description'>
            <div className='description-container'>
                <div className='description-content'>
                    <h1 >{cards.title}</h1>
                    <p>{cards.description}</p>
                </div>
            </div>
        </div>
    )
}

export default DescriptionHeader