import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const ContactsPage = () => {
  const contactCards = [
    {
      title: "НАША АДРЕСА",
      text: "м. Івано-Франківськ, вул. Карпатська, 15",
      subText: "Головний корпус ІФНТУНГ",
      icon: "📍"
    },
    {
      title: "ГРАФІК РОБОТИ",
      text: "Пн-Пт: 09:00 - 18:00, Сб: 10:00 - 16:00",
      subText: "Неділя — вихідний",
      icon: "⏰"
    },
    {
      title: "ЗВ'ЯЗОК З НАМИ",
      text: "bookstore@nung.edu.ua",
      subText: "+38 (097) 123-45-67",
      icon: "📞"
    }
  ];

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-5 section-title text-uppercase">ЯК НАС ЗНАЙТИ</h2>

      <Row className="g-4 mb-5">
        {contactCards.map((item, index) => (
          <Col key={index} lg={4}>
            <Card className="home-feature-card h-100 p-4 text-center border-0 shadow-sm">
              <div className="display-4 mb-3">{item.icon}</div>
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold mb-3 text-dark text-uppercase">{item.title}</Card.Title>
                <Card.Text className="text-muted mb-4 flex-grow-1">
                  {item.text}
                </Card.Text>
                <div className="text-warning fw-bold small text-uppercase mt-auto">
                  {item.subText}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="category-row-wrapper p-2 shadow-sm" style={{ height: '500px', borderRadius: '20px', overflow: 'hidden' }}>
        <iframe 
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.722634351363!2d24.708811876884393!3d48.92067719632837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4730c10f39137945%3A0x686c58440bc273eb!2z0LLRg9C70LjRhtGPINCa0LDRgNC_0LDRgtGB0YzQutCwLCAxNSwg0IbQstCw0L3Qvi3QpNGA0LDQvdC60ZbQstGB0YzQuiwg0IbQstCw0L3Qvi3QpNGA0LDQvdC60ZbQstGB0YzQutCwINC-0LHQu9Cw0YHRgtGMLCA3NjAwMA!5e0!3m2!1suk!2sua!4v1713950000000!5m2!1suk!2sua"
          width="100%" 
          height="100%" 
          style={{ border: 0, borderRadius: '15px' }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </div>
    </Container>
  );
};

export default ContactsPage;