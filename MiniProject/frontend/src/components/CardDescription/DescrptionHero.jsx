import React from 'react';
import { FaStar, FaLaptopCode } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../../features/CardSlice';

const DescrptionHero = ({ cards, detail }) => {
  const dispatch = useDispatch();

  
  const updatedCard = useSelector((store) =>
    store.cards.cardList.find((card) => card.id === cards.id)
  );

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(updatedCard.id));
  };

  const getProjectStatus = () => {
    const today = new Date();
    const startDate = new Date(updatedCard.startDate);
    const endDate = new Date(updatedCard.endDate);

    if (today < startDate) {
      return { status: 'Todo', class: 'todo' };
    } else if (today >= startDate && today <= endDate) {
      return { status: 'Ongoing', class: 'ongoing' };
    } else {
      return { status: 'Completed', class: 'completed' };
    }
  };

  const status = getProjectStatus();

  return (
    <div className="project-card">
      <div className="project-image">
        <img src={updatedCard.image} alt="Project" />
      </div>

      <div className="project-content">
        <div className="project-first">
          <div>
            <img
              src={updatedCard.logo}
              alt="Company Logo"
              className="company-logo"
            />
          </div>

          <div>
            <div className="meta-info">
              <button className="favorite-btn" onClick={handleToggleFavorite}>
                <FaStar style={{ marginRight: '5px' }} />
                {updatedCard.favorite ? 'Favorited' : 'Add to Favorite'}
              </button>

              <div className={`status ${status.class}`}>
                {status.status}
              </div>
            </div>
          </div>
        </div>

        <div className="project-second">
          <p className="developer-name">
            Team Name <span>{detail.TeamName}</span>
          </p>
          <div>
            <p className="developer-name">Category</p>
            <div className="meta-info">
              <div className="category">
                <FaLaptopCode /> {updatedCard.category}
              </div>
            </div>
          </div>
        </div>

        <div className="project-date">
          <p><strong>Start Date:</strong> {updatedCard.startDate}</p>
          <p><strong>End Date:</strong> {updatedCard.endDate}</p>
        </div>

        <div className="description">
          <h4>Description</h4>
          <p>{updatedCard.description}</p>
        </div>
      </div>
    </div>
  );
};

export default DescrptionHero;
