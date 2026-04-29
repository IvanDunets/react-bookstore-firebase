import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Імпорт стилів Swiper
import 'swiper/css';
import 'swiper/css/navigation';

import BookCard from './BookCard';
import SortComponent from './SortComponent';

const BookRow = ({ category, books, onOpenBook, cart }) => {
  const [rowSort, setRowSort] = useState("default");

  // Якщо книг у цій категорії немає — не рендеримо нічого
  if (!books || books.length === 0) return null;

  // Логіка сортування
  const getSortedData = () => {
    let data = [...books];
    switch (rowSort) {
      case "price-asc": return data.sort((a, b) => (a.price || 0) - (b.price || 0));
      case "price-desc": return data.sort((a, b) => (b.price || 0) - (a.price || 0));
      case "title": return data.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
      default: return data;
    }
  };

  // Функція для очищення назви (прибираємо слово "література" та "категорія")
  const getCleanTitle = () => {
    const rawTitle = category?.title || (
      category?.key === 'ukr' ? 'УКРАЇНСЬКА' :
      category?.key === 'foreign' ? 'ЗАРУБІЖНА' :
      category?.key === 'tech' ? 'ТЕХНІЧНА' : ''
    );
    
    return rawTitle
      .replace(/література/gi, '')
      .replace(/категорія/gi, '')
      .replace(/🇺🇦|🌎|💻/g, '') // прибираємо емодзі, якщо вони заважають
      .trim();
  };

  return (
    <div className="category-row-wrapper mb-5 p-4 shadow-sm rounded bg-white">
      <div className="d-flex justify-content-between align-items-end mb-4 px-2 border-bottom pb-3">
        <div className="category-title-container">
          {/* ТІЛЬКИ ЧИСТА НАЗВА ВЕЛИКИМИ БУКВАМИ */}
          <h2 className="m-0 text-uppercase" style={{ 
            fontSize: '3.5rem', 
            letterSpacing: '4px', 
            color: '#212529',
            fontWeight: '900',
            lineHeight: '1'
          }}>
            {getCleanTitle()}
          </h2>
          {/* Жирна жовта лінія */}
          <div className="bg-warning mt-3" style={{ height: '10px', width: '120px', borderRadius: '4px' }}></div>
        </div>
        
        <SortComponent onSortChange={setRowSort} currentSort={rowSort} />
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={25}
        slidesPerView={4}
        navigation={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 4 },
        }}
        className="mySwiper px-2 pt-3"
      >
        {getSortedData().map(book => (
          book && book.id && (
            <SwiperSlide key={book.id}>
              <BookCard 
                item={book} 
                onOpen={onOpenBook} 
                isInCart={cart && cart.includes(book.id)} 
              />
            </SwiperSlide>
          )
        ))}
      </Swiper>
    </div>
  );
};

export default BookRow;