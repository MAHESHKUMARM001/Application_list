import React from 'react';
import image1 from "../../assets/images/card.jpg"
import image2 from "../../assets/images/card.jpg"
import image3 from "../../assets/images/card.jpg"
import image4 from "../../assets/images/card.jpg"
import image5 from "../../assets/images/card.jpg"
import image6 from "../../assets/images/card.jpg"
import image7 from "../../assets/images/card.jpg"
import image8 from "../../assets/images/card.jpg"



const DescrptionGallary = () => {

    const images = [ image1, image2, image3, image4, image5, image6, image7, image8]



    if (!images || images.length === 0) {
        return <p className="no-gallery">No gallery images found.</p>;
    }

    return (
        <div className="gallery-container">
            <h1>Project Gallery</h1>
            <div className="gallery-grid">
                {images.map((img, index) => (
                    <div className="gallery-item" key={index}>
                        <img src={img} alt={`Gallery ${index + 1}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DescrptionGallary