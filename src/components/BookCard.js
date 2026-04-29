import React from 'react';
import { Card, Button } from 'react-bootstrap';

const BookCard = ({ item, onOpen, isInCart }) => {
  return (
    <Card 
      // ДОДАЛИ КЛАС book-card-hover для тіні
      className="h-100 border-0 book-card-hover overflow-hidden" 
      style={{ borderRadius: '15px' }}
    >
      {/* Виправили висоту та масштабування фото */}
      <div style={{ height: '320px', overflow: 'hidden', position: 'relative', backgroundColor: '#f8f9fa' }}>
        <Card.Img 
          variant="top" 
          src={item.img} 
          onClick={() => onOpen(item)} 
          style={{ 
            cursor: 'pointer', 
            height: '100%', 
            width: '100%', 
            // objectFit: 'contain' замість 'cover', щоб фото не обрізалося
            objectFit: 'contain', 
            // Додали падінги, щоб фото не прилипало до країв
            padding: '15px'
          }} 
        />
      </div>
      
      <Card.Body className="d-flex flex-column p-3 bg-white">
        {/* ... існуючий блок назви та автора ... */}
        <div className="mb-3">
          <Card.Title className="fw-bold mb-1 text-dark" style={{ fontSize: '1.1rem', lineHeight: '1.2' }}>
            {item.title}
          </Card.Title>
          <Card.Text className="text-muted small fw-medium text-uppercase" style={{ letterSpacing: '0.5px' }}>
            {item.author}
          </Card.Text>
        </div>
        
        <div className="mt-auto">
          {/* ... існуючий блок ціни та статусу ... */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="fw-bold text-warning fs-4">{item.price} грн</span>
            
            {item.count > 0 ? (
              <span className="small fw-bold text-success d-flex align-items-center">
                <span style={{ fontSize: '1.2rem', marginRight: '4px' }}>•</span> В наявності
              </span>
            ) : (
              <span className="small fw-bold text-danger d-flex align-items-center">
                <span style={{ fontSize: '1.2rem', marginRight: '4px' }}>•</span> Немає
              </span>
            )}
          </div>

          {isInCart ? (
            <div 
              className="text-success fw-bold text-center py-2 border border-success rounded bg-light small"
              style={{ cursor: 'pointer' }}
              onClick={() => onOpen(item)}
            >
               ✓ У КОШИКУ
            </div>
          ) : (
            <Button 
              className="btn-yellow w-100 fw-bold shadow-sm py-2 text-uppercase" 
              onClick={() => onOpen(item)}
              style={{ fontSize: '0.8rem', letterSpacing: '1px' }}
            >
              Детальніше
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;