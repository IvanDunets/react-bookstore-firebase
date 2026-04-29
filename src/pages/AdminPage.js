import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Form, Col, Badge, Row, Card, InputGroup } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import { db } from '../firebase'; 
import { ref, onValue, remove, push, update, get, set } from "firebase/database"; 
import { initialUsers, booksData as initialBooks } from '../models/mockData';

const AdminPage = ({ user }) => {
  const ADMIN_EMAIL = "ivan.dunets-ip234@nung.edu.ua";
  
  const [dbUsers, setDbUsers] = useState([]);
  const [dbBooks, setDbBooks] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [taskFilter, setTaskFilter] = useState("all");

  const [searchTerm, setSearchTerm] = useState("");
  const [newBook, setNewBook] = useState({ 
    title: "", author: "", price: "", category: "ukr", img: "", rating: 5, description: "", count: 1 
  });

  // --- 1. ПОВНА СИНХРОНІЗАЦІЯ (Користувачі + Книги) ---
  useEffect(() => {
    const syncData = async () => {
      const usersRef = ref(db, 'users');
      const userSnap = await get(usersRef);
      const existingEmails = userSnap.val() ? Object.values(userSnap.val()).map(u => u.email) : [];

      initialUsers.forEach(u => {
        if (!existingEmails.includes(u.email)) {
          push(usersRef, { ...u, role: u.email === ADMIN_EMAIL ? "ADMIN" : "USER", registeredAt: Date.now() });
        }
      });

      const booksRef = ref(db, 'books');
      const bookSnap = await get(booksRef);
      const existingBookTitles = bookSnap.val() ? Object.values(bookSnap.val()).map(b => b.title) : [];

      initialBooks.forEach(b => {
        if (!existingBookTitles.includes(b.title)) {
          push(booksRef, { ...b, isDeleted: false, createdAt: Date.now() });
        }
      });
    };
    syncData();
  }, []);

  // --- 2. ПІДПИСКА НА FIREBASE (Realtime) ---
  useEffect(() => {
    const unsubUsers = onValue(ref(db, 'users'), (snap) => {
      const data = snap.val();
      setDbUsers(data ? Object.keys(data).map(k => ({ id: k, ...data[k] })) : []);
    });

    const unsubBooks = onValue(ref(db, 'books'), (snap) => {
      const data = snap.val();
      setDbBooks(data ? Object.keys(data).map(k => ({ id: k, ...data[k] })) : []);
    });

    const unsubTasks = onValue(ref(db, 'tasks'), (snap) => {
      const data = snap.val();
      setTasks(data ? Object.keys(data).map(k => ({ id: k, ...data[k] })) : []);
    });

    return () => { unsubUsers(); unsubBooks(); unsubTasks(); };
  }, []);

  if (!user) return <Container className="py-5 text-center"><div className="spinner-border text-warning"></div></Container>;
  if (user.email !== ADMIN_EMAIL) return <Navigate to="/" />;

  const handleAddBook = (e) => {
    e.preventDefault();
    push(ref(db, 'books'), { ...newBook, isDeleted: false, createdAt: Date.now() });
    alert("Книгу додано до бази!");
    setNewBook({ title: "", author: "", price: "", category: "ukr", img: "", rating: 5, description: "", count: 1 });
  };

  const toggleBookStatus = (id, current) => update(ref(db, `books/${id}`), { isDeleted: !current });
  const deleteBookPermanent = (id) => { if(window.confirm("Видалити книгу назавжди?")) remove(ref(db, `books/${id}`)); };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;
    push(ref(db, 'tasks'), { title: taskInput, completed: false, createdAt: Date.now() });
    setTaskInput("");
  };

  const toggleTaskStatus = (id, current) => update(ref(db, `tasks/${id}`), { completed: !current });
  const deleteTask = (id) => remove(ref(db, `tasks/${id}`));

  const getCategoryLabel = (cat) => {
    const cats = { ukr: 'Українська', foreign: 'Зарубіжна', tech: 'Технічна' };
    return cats[cat] || 'Інша';
  };

  return (
    <Container fluid className="py-4 px-4 bg-light min-vh-100 text-dark">
      <h2 className="section-title mb-4 text-uppercase fw-bold border-start border-warning border-5 ps-3">
        Панель адміністратора (Full Cloud)
      </h2>
      
      <Row className="g-4">
        {/* --- 1. ДОДАВАННЯ КНИГИ --- */}
        <Col lg={12}>
          <Card className="shadow-sm border-0 border-top border-warning border-5 overflow-hidden">
            <Row className="g-0">
              <Col lg={7} className="p-4 bg-white">
                <h5 className="fw-bold mb-4 text-uppercase small text-muted">Додати нове видання</h5>
                <Form onSubmit={handleAddBook}>
                  <Row className="g-3">
                    <Col md={12}><Form.Control required placeholder="Назва книги" value={newBook.title} onChange={(e)=>setNewBook({...newBook, title:e.target.value})}/></Col>
                    <Col md={6}><Form.Control required placeholder="Автор" value={newBook.author} onChange={(e)=>setNewBook({...newBook, author:e.target.value})}/></Col>
                    <Col md={6}>
                      <Form.Select value={newBook.category} onChange={(e)=>setNewBook({...newBook, category:e.target.value})}>
                        <option value="ukr">Українська література</option>
                        <option value="foreign">Зарубіжна література</option>
                        <option value="tech">Технічна література</option>
                      </Form.Select>
                    </Col>
                    <Col md={4}><Form.Control type="number" required placeholder="Ціна" value={newBook.price} onChange={(e)=>setNewBook({...newBook, price:e.target.value})}/></Col>
                    <Col md={4}><Form.Control type="number" required placeholder="Кількість" value={newBook.count} onChange={(e)=>setNewBook({...newBook, count:e.target.value})}/></Col>
                    <Col md={4}>
                      <Form.Control 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) setNewBook({ ...newBook, img: URL.createObjectURL(file) });
                        }}
                      />
                    </Col>
                    <Col md={12}><Form.Control as="textarea" rows={2} placeholder="Анотація..." value={newBook.description} onChange={(e)=>setNewBook({...newBook, description:e.target.value})}/></Col>
                    <Col md={12}><Button type="submit" className="btn-yellow w-100 fw-bold shadow-sm">ЗАПИСАТИ В БАЗУ</Button></Col>
                  </Row>
                </Form>
              </Col>
              <Col lg={5} className="bg-white d-flex align-items-center justify-content-center border-start p-4">
                {newBook.img ? <img src={newBook.img} style={{maxHeight: '200px'}} className="shadow rounded" alt="preview"/> : <div className="text-muted small">ПРЕВ'Ю</div>}
              </Col>
            </Row>
          </Card>
        </Col>

        {/* --- 2. ПЛАН РОБОТИ --- */}
        <Col lg={12}>
          <Card className="p-4 shadow-sm border-0 bg-white" style={{ borderRadius: "15px" }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0 text-uppercase small">📝 План роботи (Firebase)</h5>
              <div className="d-flex gap-2">
                {['all', 'active', 'completed'].map(f => (
                  <Button key={f} variant={taskFilter === f ? "warning" : "outline-warning"} size="sm" className="fw-bold" onClick={()=>setTaskFilter(f)}>
                    {f === 'all' ? 'Всі' : f === 'active' ? 'Активні' : 'Виконані'}
                  </Button>
                ))}
              </div>
            </div>
            <Form onSubmit={handleAddTask} className="mb-4">
              <InputGroup><Form.Control placeholder="Нове завдання..." value={taskInput} onChange={(e)=>setTaskInput(e.target.value)} /><Button type="submit" className="btn-yellow px-4 fw-bold">OK</Button></InputGroup>
            </Form>
            <div className="task-list">
              {tasks.filter(t => taskFilter === "all" ? true : taskFilter === "active" ? !t.completed : t.completed).map(task => (
                <div key={task.id} className="d-flex align-items-center justify-content-between p-2 border-bottom">
                  <div className="d-flex align-items-center gap-3">
                    <Form.Check type="checkbox" checked={task.completed} onChange={() => toggleTaskStatus(task.id, task.completed)} />
                    <span className={task.completed ? "text-decoration-line-through text-muted" : "fw-bold"}>{task.title}</span>
                  </div>
                  <Button variant="link" className="text-danger p-0" onClick={() => deleteTask(task.id)}>🗑️</Button>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* --- 3. СКЛАД КНИГ --- */}
        <Col lg={12}>
          <Card className="p-4 shadow-sm border-0 border-top border-primary border-5">
            <div className="d-flex justify-content-between mb-3 align-items-center">
              <h5 className="fw-bold m-0 text-uppercase small">📚 Книги у хмарі</h5>
              <Form.Control size="sm" placeholder="Пошук за назвою..." style={{maxWidth:'250px'}} onChange={(e)=>setSearchTerm(e.target.value)}/>
            </div>
            <Table hover responsive className="align-middle small">
              <thead className="table-light text-uppercase">
                <tr><th>Фото</th><th>Назва / Автор</th><th>Категорія</th><th>Кількість</th><th>Статус</th><th>Дія</th></tr>
              </thead>
              <tbody>
                {dbBooks.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase())).map(b => (
                  <tr key={b.id} className={b.isDeleted ? "opacity-50" : ""}>
                    <td><img src={b.img} width="40" height="55" className="rounded shadow-sm" style={{objectFit:'cover'}} alt=""/></td>
                    <td><div className="fw-bold">{b.title}</div><div className="text-muted small">{b.author}</div></td>
                    <td><Badge bg="light" text="dark" className="border">{getCategoryLabel(b.category)}</Badge></td>
                    <td><Badge bg={b.count > 0 ? "info" : "danger"}>{b.count} шт.</Badge></td>
                    <td><Badge bg={b.isDeleted ? "secondary" : "success"}>{b.isDeleted ? "Приховано" : "Активна"}</Badge></td>
                    <td className="text-end">
                      <Button variant={b.isDeleted ? "outline-success" : "outline-warning"} size="sm" onClick={()=>toggleBookStatus(b.id, b.isDeleted)} className="me-2 fw-bold">
                        {b.isDeleted ? 'ВІДНОВИТИ' : 'ПРИХОВАТИ'}
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={()=>deleteBookPermanent(b.id)} className="fw-bold">ВИДАЛИТИ</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Col>

        {/* --- 4. КОРИСТУВАЧІ --- */}
        <Col lg={12} className="mb-5">
          <Card className="p-4 shadow-sm border-0 border-top border-info border-5">
            <h5 className="fw-bold mb-4 text-uppercase small">👥 Клієнти (Firebase)</h5>
            <Table hover responsive className="align-middle small">
              <thead className="table-light text-uppercase">
                <tr><th>Ім'я</th><th>Email</th><th>Роль</th><th>Дія</th></tr>
              </thead>
              <tbody>
                {dbUsers.map(u => (
                  <tr key={u.id}>
                    <td className="fw-bold">{u.name}</td>
                    <td>{u.email}</td>
                    <td><Badge bg={u.email === ADMIN_EMAIL ? "warning" : "light"} text="dark" className="border">{u.email === ADMIN_EMAIL ? "ADMIN" : "USER"}</Badge></td>
                    <td className="text-end">
                      <Button variant="outline-danger" size="sm" disabled={u.email === ADMIN_EMAIL} onClick={() => { if(window.confirm("Видалити користувача?")) remove(ref(db, `users/${u.id}`)); }}>Видалити</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminPage;