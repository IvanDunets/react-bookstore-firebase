import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const cards = [
    { title: "КАТАЛОГ ВИДАНЬ", text: "Весь асортимент нашого книжкового магазину", icon: "📚", link: "/catalog" },
    { title: "МІЙ КОШИК", text: "Перегляньте книги, які ви обрали для покупки", icon: "🛒", link: "/cart" },
    { title: "ЯК НАС ЗНАЙТИ", text: "Адреса: вул. Карпатська, 15", icon: "📍", link: "/contacts" }
  ];

  return (
    <div className="homepage-wrapper">
      <div className="hero-section text-white d-flex align-items-center mb-5" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover', backgroundPosition: 'center', height: '500px',
        }}>
        <Container>
          <div className="border-start border-warning border-5 ps-4 py-2">
            <h1 className="display-3 fw-bold text-uppercase mb-3">Ваш затишний<br />світ книг</h1>
            <p className="fs-5 mb-4 opacity-75">Якісна література для кожного мешканця Івано-Франківська</p>
            <Button as={Link} to="/catalog" className="btn-yellow px-5 py-3 fw-bold text-uppercase border-0 shadow">До каталогу</Button>
          </div>
        </Container>
      </div>

      <Container className="pb-5 mt-n5">
        <Row className="g-4 justify-content-center">
          {cards.map((card, index) => (
            <Col key={index} lg={4} md={6}>
              <Link to={card.link} className="text-decoration-none">
                <Card className="home-feature-card h-100 p-4 text-center border-0 shadow-sm">
                  <div className="display-4 mb-3">{card.icon}</div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold mb-3 text-dark text-uppercase">{card.title}</Card.Title>
                    <Card.Text className="text-muted small mb-4 flex-grow-1">{card.text}</Card.Text>
                    <div className="text-warning fw-bold small text-uppercase mt-auto">Детальніше →</div>
                  </Card.Body>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default HomePage;