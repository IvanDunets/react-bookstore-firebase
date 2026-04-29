import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set, get } from "firebase/database"; 
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isReg, setIsReg] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Функція для створення/оновлення запису в Realtime Database
  const saveUserToDatabase = async (userId, userEmail, userName) => {
    await set(ref(db, 'users/' + userId), {
      name: userName || "Користувач",
      email: userEmail,
      role: "user",
      createdAt: new Date().toISOString()
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isReg) {
        try {
          // Спроба реєстрації нового акаунта
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          await saveUserToDatabase(userCredential.user.uid, email, name);
          alert("Реєстрація успішна!");
        } catch (err) {
          // Якщо акаунт в Auth вже є, просто оновлюємо дані в базі (твій сценарій)
          if (err.code === 'auth/email-already-in-use') {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            await saveUserToDatabase(userCredential.user.uid, email, name);
            alert("Ваш профіль відновлено!");
          } else {
            throw err;
          }
        }
      } else {
        // --- ЛОГІКА ВХОДУ ---
        try {
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          
          // ПЕРЕВІРКА: чи є юзер у базі?
          const userRef = ref(db, `users/${userCredential.user.uid}`);
          const snapshot = await get(userRef);
          
          if (!snapshot.exists() && email !== "ivan.dunets-ip234@nung.edu.ua") {
            // Юзер є в Auth, але його видалив адмін з бази
            setError("Вам спочатку слід зареєструватися");
            return;
          }
        } catch (err) {
          setError("Помилка: перевірте пошту та пароль");
          return;
        }
      }
      navigate('/');
    } catch (err) { 
      console.error(err);
      setError("Виникла помилка при авторизації"); 
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center vh-100">
      <Card className="p-4 shadow border-0" style={{ width: "400px", borderRadius: "15px" }}>
        <h2 className="text-center fw-bold mb-4">{isReg ? 'Реєстрація' : 'Вхід'}</h2>
        
        {/* ВИВОДИТЬ ТВОЮ ПОМИЛКУ */}
        {error && <Alert variant="danger" className="small py-2 text-center fw-bold">{error}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          {isReg && (
            <Form.Group className="mb-3">
              <Form.Control 
                type="text" 
                placeholder="Ваше ім'я" 
                value={name} 
                onChange={(e)=>setName(e.target.value)} 
                required 
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Control 
              type="email" 
              placeholder="Пошта" 
              value={email} 
              onChange={(e)=>setEmail(e.target.value)} 
              required 
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Control 
              type="password" 
              placeholder="Пароль" 
              value={password} 
              onChange={(e)=>setPassword(e.target.value)} 
              required 
            />
          </Form.Group>

          <Button className="btn-yellow w-100 fw-bold py-2 mb-3 shadow-sm" type="submit">
            {isReg ? 'ЗАРЕЄСТРУВАТИСЯ' : 'УВІЙТИ'}
          </Button>

          <div className="text-center small">
            <span className="text-muted">{isReg ? 'Вже є акаунт?' : 'Немає акаунту?'}</span> 
            <Button 
              variant="link" 
              className="p-0 ms-2 text-warning fw-bold text-decoration-none" 
              onClick={()=>{ setIsReg(!isReg); setError(''); }}
            >
              {isReg ? 'Увійти' : 'Створити'}
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
};

export default AuthPage;