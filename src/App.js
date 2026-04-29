import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Navbar, Container, Nav, Button, Spinner } from 'react-bootstrap';
import { auth, db } from './firebase'; // Додано db
import { onAuthStateChanged, signOut } from "firebase/auth";
import { ref, onValue, push, update, remove } from "firebase/database"; // Додано методи Firebase
import './App.css';
import './Responsive.css';

// Сторінки
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';
import ContactsPage from './pages/ContactsPage';

const ADMIN_EMAIL = "ivan.dunets-ip234@nung.edu.ua";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState([]); // Порожній масив на початку
  const [cart, setCart] = useState([]);

  // 1. ПІДКЛЮЧЕННЯ ДО FIREBASE ДЛЯ ОТРИМАННЯ КНИГ
  useEffect(() => {
    const booksRef = ref(db, 'books');
    const unsubscribeBooks = onValue(booksRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const booksList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setBooks(booksList);
      } else {
        setBooks([]);
      }
    });

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCart([]); 
      setLoading(false);
    });

    return () => {
      unsubscribeBooks();
      unsubscribeAuth();
    };
  }, []);

  const isAdmin = user && user.email.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase().trim();

  // Функції кошика
  const handleAddToCart = (bookId, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === bookId);
      if (existing) return prev.map(item => item.id === bookId ? { ...item, quantity } : item);
      return [...prev, { id: bookId, quantity }];
    });
  };

  const handleRemoveFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const handleUpdateCartQty = (id, q) => setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));

  // 2. ФУНКЦІЇ АДМІНКИ ТЕПЕР ПРАЦЮЮТЬ З БАЗОЮ
  const handleAddBook = (nb) => {
    const booksRef = ref(db, 'books');
    push(booksRef, { ...nb, isDeleted: false });
  };

  const handleToggleStatus = (id) => {
    const book = books.find(b => b.id === id);
    if (book) {
      update(ref(db, `books/${id}`), { isDeleted: !book.isDeleted });
    }
  };

  const handlePermanentDelete = (id) => {
    if (window.confirm("Видалити книгу назавжди з бази даних?")) {
      remove(ref(db, `books/${id}`));
    }
  };

  if (loading) return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-dark text-warning">
      <Spinner animation="border" />
    </div>
  );

  return (
    <Router>
      <div className="min-vh-100 d-flex flex-column">
        <Navbar bg="dark" variant="dark" expand="lg" className="py-3 sticky-top border-bottom border-warning navbar-custom">
          <Container fluid>
            <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 brand-logo">
              <span className="text-warning">BOOK</span>STORE
            </Navbar.Brand>
            <Navbar.Toggle />
            <Navbar.Collapse>
              <Nav className="me-auto ms-3 custom-nav-links">
                <Nav.Link as={Link} to="/">Головна</Nav.Link>
                <Nav.Link as={Link} to="/catalog">Каталог</Nav.Link>
                <Nav.Link as={Link} to="/contacts">Контакти</Nav.Link>
                {isAdmin && (
                  <Nav.Link as={Link} to="/admin" className="admin-link">
                    <span className="lightning">⚡</span> АДМІН-ПАНЕЛЬ
                  </Nav.Link>
                )}
              </Nav>
              <Nav className="align-items-center">
                <Nav.Link as={Link} to="/cart" className="me-4 position-relative cart-icon">
                   <span className="fs-4">🛒</span>
                   {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
                </Nav.Link>
                {user ? (
                  <>
                    <span className="text-white-50 small me-3 d-none d-md-inline">{user.email}</span>
                    <Button variant="outline-warning" size="sm" className="fw-bold px-3 btn-exit" onClick={() => signOut(auth)}>ВИХІД</Button>
                  </>
                ) : (
                  <Button as={Link} to="/auth" className="btn-yellow btn-sm fw-bold px-3">УВІЙТИ</Button>
                )}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* ТУТ ТЕПЕР ПЕРЕДАЄМО КНИГИ, ЯКІ ПРИЙШЛИ З БАЗИ */}
            <Route path="/catalog" element={user ? <CatalogPage books={books.filter(b => !b.isDeleted)} cart={cart.map(i => i.id)} onAddToCart={handleAddToCart} onRemoveFromCart={handleRemoveFromCart} /> : <Navigate to="/auth" />} />
            <Route path="/cart" element={user ? <CartPage cart={cart} books={books} onRemove={handleRemoveFromCart} onUpdateQty={handleUpdateCartQty} /> : <Navigate to="/auth" />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/admin" element={<AdminPage user={user} books={books} onAddBook={handleAddBook} onToggleStatus={handleToggleStatus} onPermanentDelete={handlePermanentDelete} />} />
            <Route path="/auth" element={!user ? <AuthPage /> : <Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;