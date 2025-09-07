import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleFavorite } from '../features/CardSlice';
import { FaHeart, FaRegHeart, FaLaptopCode } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const FancyCard = ({ data }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleToggleFavorite = (e) => {
        e.stopPropagation();
        dispatch(toggleFavorite(data.id));
    };
    const handleClick = () => {
        navigate(`/cards/${data.id}`, { state: data });
    };
    return (
        <div className="fancy-card" onClick={handleClick}>
            <div className="card-image">
                <img src={data.image} alt="cover" />
                <div className="app-icon">
                    <img src={data.logo} alt="logo" />
                </div>
                <div className="favorite-icon" onClick={handleToggleFavorite}>
                    {data.favorite ? <FaHeart color="red" /> : <FaRegHeart />}
                </div>
            </div>

            <div className="card-body">
                <h3>{data.title}</h3>
                <p>{data.description}</p>
                <div className="card-tags">
                    <span className="category">
                        <FaLaptopCode className="tag-icon" />
                        {data.category}
                    </span>
                    <span className={`status ${data.status.toLowerCase()}`}>
                        {data.status}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default FancyCard;

