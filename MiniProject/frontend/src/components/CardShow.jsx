import React, { useState } from 'react';
import FancyCard from './Card';
import ReactPaginate from 'react-paginate';



const CardShow = ({ cards }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 3;

  const offset = currentPage * cardsPerPage;
  const currentCards = cards.slice(offset, offset + cardsPerPage);
  const pageCount = Math.ceil(cards.length / cardsPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div>
      <div className="cards-grid">
        {currentCards.length > 0 ? (
          currentCards.map((card) => (
            <FancyCard key={card.id} data={card} />
          ))
        ) : (
          <p>No applications found.</p>
        )}
      </div>

      <ReactPaginate
        previousLabel={'← Previous'}
        nextLabel={'Next →'}
        pageCount={pageCount}
        onPageChange={handlePageClick}
        containerClassName={'pagination'}
        previousLinkClassName={'pagination__link'}
        nextLinkClassName={'pagination__link'}
        disabledClassName={'pagination__link--disabled'}
        activeClassName={'pagination__link--active'}
      />
    </div>

  );
};

export default CardShow;
