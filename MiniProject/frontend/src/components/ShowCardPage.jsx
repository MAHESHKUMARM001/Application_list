import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import CardShow from './CardShow';
import Filter from './Filter';
import { parseISO, isBefore, isAfter } from 'date-fns';
import Header from './Header';

const ShowCardPage = () => {
  const cards = useSelector((state) => state.cards.cardList);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
  });


  const getStatusFromDates = (start, end) => {
    const today = new Date();
    const startDate = parseISO(start);
    const endDate = parseISO(end);

    if (isBefore(today, startDate)) return "Todo";
    if (isAfter(today, endDate)) return "Completed";
    return "Ongoing";
  };

  const enrichedCards = cards.map((card) => ({
    ...card,
    status: getStatusFromDates(card.startDate, card.endDate)
  }));


  const filteredCards = enrichedCards.filter((card) => {
    const matchSearch = card.title.toLowerCase().includes(filters.search.toLowerCase());
    const matchCategory = filters.category ? card.category === filters.category : true;
    const matchStatus = filters.status ? card.status === filters.status : true;
    return matchSearch && matchCategory && matchStatus;
  });


  const favoriteCards = filteredCards.filter((card) => card.favorite);


  const handleSearchChange = (value) => {
    setFilters((prev) => ({ ...prev, search: value }));
  };

  const handleCategoryChange = (value) => {
    setFilters((prev) => ({ ...prev, category: value }));
  };

  const handleStatusChange = (value) => {
    setFilters((prev) => ({ ...prev, status: value }));
  };

  return (
    <div className="showcard-container">
      {/* <h2 className="page-title">🚀 Application Showcase</h2> */}

      <Header />



      <Filter
        filters={filters}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onStatusChange={handleStatusChange}
      />

      <div className='Cards-section'>
        {favoriteCards.length > 0 && (
          <>
            <h3 className="section-heading">Favorite Applications</h3>
            <CardShow cards={favoriteCards} />
          </>
        )}

        <h3 className="section-heading">All Applications</h3>
        <CardShow cards={filteredCards} />
      </div>

    </div>
  );
};

export default ShowCardPage;
