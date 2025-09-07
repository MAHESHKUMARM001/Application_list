import React from 'react'
import image1 from '../../assets/images/card.jpg';

const DescriptionAbout = ({about}) => {
    return (
        <div className='about-container'>
            <div className='about-project'>
                <h1>About The Project</h1>
                <div className='about-content'>
                    <p>{about[1]}</p>
                    <img src={about[0]} alt=''/>
                </div>
            </div>
        </div>
    )
}

export default DescriptionAbout