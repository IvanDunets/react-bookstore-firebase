import React from 'react';
import { Container, Table, Button, Row, Col, Card, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CartPage = ({ cart, books, onRemove, onUpdateQty }) => {
  const cartItems = cart.map(item => {
    const book = books.find(b => b.id === item.id);
    return { ...book, quantity: item.quantity };
  }).filter(item => item.id !== undefined);

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center min-vh-100 d-flex flex-column justify-content-center">
        <div className="display-1 mb-4">🛒</div>
        <h2 className="fw-bold mb-4">ВАШ КОШИК ПОРОЖНІЙ</h2>
        <p className="text-muted mb-5">Ви ще не обрали жодної книги для покупки.</p>
        <Button as={Link} to="/catalog" className="btn-yellow px-5 py-3 fw-bold mx-auto">ПЕРЕЙТИ ДО КАТАЛОГУ</Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-5 section-title text-uppercase">ОФОРМЛЕННЯ ЗАМОВЛЕННЯ</h2>
      <Row className="g-4">
        <Col lg={8}>
          <div className="category-row-wrapper p-4 mb-4 shadow-sm">
            <Table responsive borderless align="middle" className="m-0">
              <thead>
                <tr className="text-muted small text-uppercase border-bottom">
                  <th className="pb-3">Товар</th>
                  <th className="pb-3 text-center">Ціна</th>
                  <th className="pb-3 text-center">Кількість</th>
                  <th className="pb-3 text-center">Сума</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id} className="border-bottom">
                    <td className="py-4">
                      <div className="d-flex align-items-center">
                        <img src={item.img} alt="" style={{width: '70px', height: '100px', objectFit: 'cover', borderRadius: '8px'}} className="me-3 shadow-sm" />
                        <div>
                          <div className="fw-bold text-dark fs-5">{item.title}</div>
                          <div className="small text-muted">{item.author}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center fw-bold">{item.price} грн</td>
                    <td className="text-center">
                      <div className="d-flex align-items-center justify-content-center">
                        <Button variant="outline-warning" size="sm" className="fw-bold" onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}>-</Button>
                        <span className="mx-3 fw-bold fs-5">{item.quantity}</span>
                        <Button variant="outline-warning" size="sm" className="fw-bold" onClick={() => onUpdateQty(item.id, Math.min(item.count || 99, item.quantity + 1))}>+</Button>
                      </div>
                    </td>
                    <td className="text-center fw-bold text-warning fs-5">{item.price * item.quantity} грн</td>
                    <td className="text-end">
                      <Button variant="link" className="text-danger p-0 fs-4 text-decoration-none" onClick={() => onRemove(item.id)}>✕</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm p-4 sticky-top" style={{borderRadius: '20px', border: '2px solid var(--accent-yellow)', top: '100px'}}>
            <h4 className="fw-bold mb-4 text-uppercase text-center border-bottom pb-3">Підсумок</h4>
            <div className="d-flex justify-content-between fs-5 mb-2">
              <span className="text-muted">Кількість товарів:</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="d-flex justify-content-between fs-4 mb-4 fw-bold border-top pt-3">
              <span>До сплати:</span>
              <span className="text-warning">{totalPrice} грн</span>
            </div>
            
            <Form className="mt-2">
              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-muted text-uppercase">Спосіб оплати</Form.Label>
                <Form.Select className="py-3 border-warning border-opacity-25 shadow-none" style={{borderRadius: '10px'}}>
                  <option>💳 Карткою (Visa/Mastercard)</option>
                  <option>📦 При отриманні</option>
                  <option>📱 Google Pay / Apple Pay</option>
                </Form.Select>
              </Form.Group>
              <Button className="btn-yellow w-100 py-3 fw-bold text-uppercase shadow" style={{fontSize: '1.1rem'}} onClick={() => alert('Дякуємо! Ваше замовлення прийнято в роботу.')}>
                Підтвердити замовлення
              </Button>
              <div className="text-center mt-3 small text-muted">
                Гарантія повернення протягом 14 днів
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;