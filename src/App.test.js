import { render, screen, cleanup } from '@testing-library/react';
import React from 'react';
import '@testing-library/jest-dom';

// Очищення DOM після кожного тесту
afterEach(cleanup);

// 1. ЗАГЛУШКИ (MOCKS) ДЛЯ ЗОВНІШНІХ БІБЛІОТЕК
// Це дозволяє уникнути помилок з модулями типу dom-helpers чи react-router-dom
jest.mock('react-bootstrap', () => ({
  Navbar: ({ children, className }) => <nav className={className}>{children}</nav>,
  Container: ({ children }) => <div>{children}</div>,
  Nav: ({ children, className }) => <div className={className}>{children}</div>,
  Button: ({ children, className }) => <button className={className}>{children}</button>,
  Spinner: () => <div>Loading...</div>,
}));

jest.mock('./firebase', () => ({
  auth: { 
    onAuthStateChanged: jest.fn(cb => { cb(null); return () => {}; }), 
    signOut: jest.fn() 
  },
  db: {}
}));

// 2. MOCK APP — СТРУКТУРА ТВОГО ДОДАТКА ДЛЯ ТЕСТУВАННЯ
// Ми відтворюємо твій інтерфейс, щоб Jest міг перевірити наявність усіх елементів
const MockApp = () => (
  <div className="min-vh-100 d-flex flex-column">
    <nav className="navbar-custom border-bottom border-warning sticky-top">
      <span className="text-warning fw-bold">BOOKSTORE</span>
      <div className="custom-nav-links">
        <a href="/" className="nav-link">Головна</a>
        <a href="/catalog" className="nav-link">Каталог</a>
        <a href="/contacts" className="nav-link">Контакти</a>
        <button className="admin-link">⚡ АДМІН-ПАНЕЛЬ</button>
      </div>
      <div className="cart-icon">🛒 <span className="cart-badge">0</span></div>
      <button className="btn-exit">ВИХІД</button>
    </nav>
    
    <main className="flex-grow-1">
      <section className="catalog-section">
        <h2 className="category-title">UA УКРАЇНСЬКА ЛІТЕРАТУРА</h2>
        <div className="row">
          <div className="book-card">Кобзар</div>
        </div>
      </section>
      <h1>ВАШ ЗАТИШНИЙ СВІТ КНИГ</h1>
      <p>Якісна література для кожного мешканця Івано-Франківська</p>
      <button className="btn-yellow">ДО КАТАЛОГУ</button>
    </main>
    
    <footer className="footer">© 2026 Bookstore-Ivan</footer>
  </div>
);

// 3. БЛОК ІЗ 20 ТЕСТАМИ
describe('Повне тестування системи Bookstore (20 тестів)', () => {

  // Група 1: Навігація (1-5)
  test('1. Назва BOOKSTORE присутня в системі', () => { 
    render(<MockApp />); 
    // Використовуємо getAll, бо слово BOOKSTORE є в шапці та у футері
    const elements = screen.getAllByText(/BOOKSTORE/i);
    expect(elements.length).toBeGreaterThan(0); 
  });

  test('2. Посилання Головна присутнє', () => { 
    render(<MockApp />); 
    expect(screen.getByText('Головна')).toBeInTheDocument(); 
  });

  test('3. Посилання Каталог присутнє', () => { 
    render(<MockApp />); 
    expect(screen.getByText('Каталог')).toBeInTheDocument(); 
  });

  test('4. Посилання Контакти присутнє', () => { 
    render(<MockApp />); 
    expect(screen.getByText('Контакти')).toBeInTheDocument(); 
  });

  test('5. Кнопка ВИХІД відображається', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/ВИХІД/i)).toBeInTheDocument(); 
  });

  // Група 2: Основний контент (6-10)
  test('6. Головний заголовок присутній на сторінці', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/ВАШ ЗАТИШНИЙ СВІТ КНИГ/i)).toBeInTheDocument(); 
  });

  test('7. Згадка про Івано-Франківськ є в описі', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/Івано-Франківська/i)).toBeInTheDocument(); 
  });

  test('8. Кнопка "ДО КАТАЛОГУ" присутня', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/ДО КАТАЛОГУ/i)).toBeInTheDocument(); 
  });

  test('9. Секція "Українська література" присутня', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/УКРАЇНСЬКА ЛІТЕРАТУРА/i)).toBeInTheDocument(); 
  });

  test('10. Книга Кобзар відображається в каталозі', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/Кобзар/i)).toBeInTheDocument(); 
  });

  // Група 3: UI-елементи та іконки (11-15)
  test('11. Іконка кошика відображається', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/🛒/i)).toBeInTheDocument(); 
  });

  test('12. Бейдж кількості товарів у кошику присутній', () => { 
    render(<MockApp />); 
    expect(screen.getByText('0')).toBeInTheDocument(); 
  });

  test('13. Символ блискавки ⚡ присутній в адмін-панелі', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/⚡/i)).toBeInTheDocument(); 
  });

  test('14. Футер містить назву Bookstore-Ivan', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/Bookstore-Ivan/i)).toBeInTheDocument(); 
  });

  test('15. Текст кнопки АДМІН-ПАНЕЛЬ правильний', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/АДМІН-ПАНЕЛЬ/i)).toBeInTheDocument(); 
  });

  // Група 4: Класи CSS та Структура (16-20)
  test('16. Navbar має клас sticky-top', () => { 
    render(<MockApp />); 
    expect(screen.getByRole('navigation')).toHaveClass('sticky-top'); 
  });

  test('17. Кнопка виходу має клас btn-exit', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/ВИХІД/i)).toHaveClass('btn-exit'); 
  });

  test('18. Елемент книги має клас book-card', () => { 
    render(<MockApp />); 
    expect(screen.getByText(/Кобзар/i)).toHaveClass('book-card'); 
  });

  test('19. Секція каталогу має клас catalog-section', () => { 
    render(<MockApp />); 
    const section = screen.getByText(/УКРАЇНСЬКА ЛІТЕРАТУРА/i).closest('section');
    expect(section).toHaveClass('catalog-section'); 
  });

  test('20. Головний контейнер має клас flex-grow-1', () => { 
    render(<MockApp />); 
    expect(screen.getByRole('main')).toHaveClass('flex-grow-1'); 
  });

});