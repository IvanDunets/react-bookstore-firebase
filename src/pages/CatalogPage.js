import React, { useState, useEffect } from 'react';
import { Container, Modal, Button, Badge, Row, Col, Form, InputGroup, Spinner } from 'react-bootstrap';
import BookRow from '../components/BookRow';
import StarRating from '../components/StarRating';
import { db } from '../firebase'; 
import { ref, onValue } from "firebase/database"; 

const CatalogPage = ({ cart, onAddToCart, onRemoveFromCart }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const booksRef = ref(db, 'books');
    const unsubscribe = onValue(booksRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const booksList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        // Фільтруємо приховані та перевіряємо наявність заголовка (title)
        const validBooks = booksList.filter(b => b && !b.isDeleted && b.title);
        setBooks(validBooks);
      } else {
        setBooks([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const categories = [
    { key: "ukr", title: "🇺🇦 УКРАЇНСЬКА ЛІТЕРАТУРА" },
    { key: "foreign", title: "🌎 ЗАРУБІЖНА ЛІТЕРАТУРА" },
    { key: "tech", title: "💻 ТЕХНІЧНА ЛІТЕРАТУРА" }
  ];

  const handleOpenBook = (book) => {
    if (!book) return;
    setSelectedBook(book);
    setQuantity(1);
    setShowModal(true);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center text-dark">
        <Spinner animation="border" variant="warning" />
        <h5 className="mt-3">Отримання даних із хмари...</h5>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4 px-4 bg-white shadow-sm my-4 rounded border-top border-warning border-4 text-dark">
      <h2 className="fw-bold mb-5 mx-3 section-title text-uppercase">КАТАЛОГ МАГАЗИНУ</h2>

      {categories.map((cat) => {
        // Ретельна фільтрація книг для кожної категорії
        const categoryBooks = books.filter(b => b && b.category === cat.key);
        
        // КРИТИЧНИЙ ЗАХИСТ: якщо книг немає або масив некоректний, взагалі не малюємо рядок
        if (!categoryBooks || categoryBooks.length === 0) return null;

        return (
          <div key={cat.key} className="mb-5">
            <h4 className="category-header mb-4 ps-3 border-start border-warning border-4 fw-bold text-muted small">
              {cat.title}
            </h4>
            <BookRow 
              books={categoryBooks} 
              onOpenBook={handleOpenBook} 
              cart={cart || []}
            />
          </div>
        );
      })}

      {selectedBook && (
        <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
          <Modal.Header closeButton className="border-0"></Modal.Header>
          <Modal.Body className="p-0 text-dark">
            <Row className="g-0">
              <Col md={5} className="p-5 bg-light d-flex align-items-center justify-content-center">
                <img src={selectedBook.img} alt="" className="shadow-lg rounded w-100" style={{maxHeight:'480px', objectFit:'contain'}} />
              </Col>
              <Col md={7} className="p-5">
                <div className="mb-3">
                    {selectedBook.count > 0 ? (
                        <Badge bg="success" className="px-3 py-2 text-uppercase">В наявності ({selectedBook.count} шт.)</Badge>
                    ) : (
                        <Badge bg="danger" className="px-3 py-2 text-uppercase">Немає в наявності</Badge>
                    )}
                </div>
                <h2 className="fw-bold">{selectedBook.title}</h2>
                <h4 className="text-muted mb-3 h5 font-italic">{selectedBook.author}</h4>
                <StarRating rating={selectedBook.rating || 0} />
                <p className="text-secondary mt-3 small" style={{lineHeight:'1.7'}}>{selectedBook.description}</p>

                {(!cart || !cart.includes(selectedBook.id)) && selectedBook.count > 0 && (
                    <div className="mt-4" style={{maxWidth: '150px'}}>
                        <Form.Label className="small fw-bold text-muted text-uppercase">Кількість:</Form.Label>
                        <InputGroup className="shadow-sm">
                            <Button variant="outline-dark" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</Button>
                            <Form.Control className="text-center fw-bold" value={quantity} readOnly />
                            <Button variant="outline-dark" onClick={() => setQuantity(Math.min(selectedBook.count, quantity + 1))}>+</Button>
                        </InputGroup>
                    </div>
                )}

                <div className="d-flex justify-content-between align-items-center border-top mt-5 pt-4">
                   <div className="d-flex flex-column">
                        <span className="fw-bold fs-1 text-warning">{(selectedBook.price || 0) * quantity} грн</span>
                        {quantity > 1 && <span className="small text-muted">({selectedBook.price} грн за шт.)</span>}
                   </div>
                   
                   {cart && cart.includes(selectedBook.id) ? (
                     <Button variant="outline-danger" className="px-5 py-3 fw-bold" onClick={() => { onRemoveFromCart(selectedBook.id); setShowModal(false); }}>
                       ПОВЕРНУТИ З КОШИКА
                     </Button>
                   ) : (
                     <Button className="btn-yellow px-5 py-3 fw-bold shadow" disabled={selectedBook.count <= 0} onClick={() => { onAddToCart(selectedBook.id, quantity); setShowModal(false); }}>
                       {selectedBook.count > 0 ? 'У КОШИК' : 'ПІД ЗАМОВЛЕННЯ'}
                     </Button>
                   )}
                </div>
              </Col>
            </Row>
          </Modal.Body>
        </Modal>
      )}
    </Container>
  );
};

export default CatalogPage;