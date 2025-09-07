// import React from 'react';
// import { useLocation, useNavigate, useParams } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { toggleFavorite } from '../features/CardSlice';
// import { parseISO, isBefore, isAfter } from 'date-fns';
// import { FaHeart, FaRegHeart } from 'react-icons/fa';

// const getStatus = (start, end) => {
//   const today = new Date();
//   const startDate = parseISO(start);
//   const endDate = parseISO(end);

//   if (isBefore(today, startDate)) return 'Todo';
//   if (isAfter(today, endDate)) return 'Completed';
//   return 'Ongoing';
// };

// const CardDetails = () => {
//   const { state } = useLocation(); // Fast path
//   const { id } = useParams(); // Fallback
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // Hybrid: Use state or fallback to Redux by ID
//   const fallbackCard = useSelector((store) =>
//     store.cards.cardList.find((c) => c.id === parseInt(id))
//   );

//   const card = state || fallbackCard;

//   if (!card) {
//     return (
//       <div className="card-details">
//         <p>❌ Card not found. It may not exist or the state was not passed properly.</p>
//         <button onClick={() => navigate(-1)} className="back-button">← Go Back</button>
//       </div>
//     );
//   }

//   const status = getStatus(card.startDate, card.endDate);

//   const handleToggleFavorite = () => {
//     dispatch(toggleFavorite(card.id));
//   };

//   return (
//     <div className="card-details">
//       <button onClick={() => navigate(-1)} className="back-button">← Back</button>

//       <div className="details-content">
//         <div className="image-section">
//           <img src={card.image} alt={card.title} />
//           <div className="heart-icon" onClick={handleToggleFavorite}>
//             {card.favorite ? <FaHeart color="red" /> : <FaRegHeart />}
//           </div>
//         </div>

//         <div className="info-section">
//           <h2>{card.title}</h2>
//           <p>{card.description}</p>
//           <div className="card-meta">
//             <div><strong>Category:</strong> {card.category}</div>
//             <div><strong>Start Date:</strong> {card.startDate}</div>
//             <div><strong>End Date:</strong> {card.endDate}</div>
//             <div>
//               <strong>Status:</strong>{' '}
//               <span className={`status-tag ${status.toLowerCase()}`}>{status}</span>
//             </div>
//             <div><strong>Favorite:</strong> {card.favorite ? 'Yes' : 'No'}</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CardDetails;



import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
    FaCalendar,
    FaUser,
    FaClock,
    FaLaptopCode,
    FaArrowLeft,
    FaHeart,
    FaRegHeart
} from 'react-icons/fa';
import { toggleFavorite } from '../features/CardSlice';


const CardDetailPage = () => {

    const { state } = useLocation(); // Fast path
    const { id } = useParams(); // Fallback
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Hybrid: Use state or fallback to Redux by ID
    const fallbackCard = useSelector((store) =>
        store.cards.cardList.find((c) => c.id === parseInt(id))
    );

    const card = state || fallbackCard;


    useEffect(() => {
        if (!card) {
            navigate('/');
        }
    }, [card, navigate]);

    if (!card) {
        return <div>Card not found</div>;
    }

    const handleToggleFavorite = () => {
        dispatch(toggleFavorite(card.id));
    };

    const handleGoBack = () => {
        navigate(-1);
    };

    // Calculate project status based on dates
    const getProjectStatus = () => {
        const today = new Date();
        const startDate = new Date(card.startDate);
        const endDate = new Date(card.endDate);

        if (today < startDate) {
            return { status: 'Todo', class: 'todo' };
        } else if (today >= startDate && today <= endDate) {
            return { status: 'Ongoing', class: 'ongoing' };
        } else {
            return { status: 'Completed', class: 'completed' };
        }
    };


    const calculateDays = () => {
        const start = new Date(card.startDate);
        const end = new Date(card.endDate);
        const diffTime = Math.abs(end - start);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const projectStatus = getProjectStatus();
    const totalDays = calculateDays();

    const techIcons = {
        'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    };

    return (
        <div className="card-detail-container">
            <button className="back-button" onClick={handleGoBack}>
                <FaArrowLeft /> Back
            </button>

            <div className="card-detail">
                <div className="detail-header">
                    <div className="app-icon-large">
                        <img src={card.logo} alt={card.title} />
                    </div>
                    <div className="title-section">
                        <h1>{card.title}</h1>
                        <p className="category">
                            <FaLaptopCode className="tag-icon" />
                            {card.category}
                        </p>
                    </div>
                    <button
                        className="favorite-button-large"
                        onClick={handleToggleFavorite}
                    >
                        {card.favorite ? <FaHeart color="red" /> : <FaRegHeart />}
                    </button>
                </div>

                <div className="detail-content">
                    <div className="detail-image">
                        <img src={card.image} alt={card.title} />
                        <div className={`status-badge ${projectStatus.class}`}>
                            {projectStatus.status}
                        </div>
                    </div>

                    <div className="detail-info">
                        <div className="info-section">
                            <h3>Description</h3>
                            <p>{card.fullDescription || card.description}</p>
                        </div>

                        <div className="info-grid">
                            <div className="info-item">
                                <FaCalendar className="info-icon" />
                                <div>
                                    <span className="info-label">Start Date</span>
                                    <span className="info-value">{card.startDate}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <FaCalendar className="info-icon" />
                                <div>
                                    <span className="info-label">End Date</span>
                                    <span className="info-value">{card.endDate}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <FaClock className="info-icon" />
                                <div>
                                    <span className="info-label">Duration</span>
                                    <span className="info-value">{totalDays} days</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <FaUser className="info-icon" />
                                <div>
                                    <span className="info-label">Developed By</span>
                                    <span className="info-value">{card.DevelopedBy}</span>
                                </div>
                            </div>
                        </div>

                        <div className="info-section">
                            <h3>Tech Stack</h3>
                            <div className="tech-stack">
                                {(card.TechStack || []).map((tech, index) => (
                                    <div key={index} className="tech-item">
                                        <img
                                            src={techIcons[tech] || 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/code/code-original.svg'}
                                            alt={tech}
                                            className="tech-icon"
                                        />
                                        <span>{tech}</span>
                                    </div>
                                ))}


                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardDetailPage;
