import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setLogin } from '../store/authSlice';

export default function LoginPage() {
    const [user, setUser] = useState('');
    const [pass, setPass] = useState('');
    const [msg, setMsg] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleAuth = async (e, type) => {
        if (e) e.preventDefault();

        if (!user || !pass) {
            setMsg("Заполните поля");
            return;
        }

        try {
            const resp = await fetch(`api/auth/${type}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass }),
                credentials: 'include'
            });

            if (resp.ok) {
                dispatch(setLogin(user));
                console.log("Успешный вход, переходим на /main");
                navigate('/main');
            } else {
                if (resp.status === 401) setMsg("Неверный логин или пароль");
                else if (resp.status === 409) setMsg("Пользователь уже существует");
                else setMsg("Ошибка сервера: " + resp.status);
            }
        } catch (err) {
            console.error("Ошибка при запросе:", err);
            setMsg("Сервер недоступен");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={(e) => handleAuth(e, 'login')}>
                <h3>Авторизация</h3>
                <input
                    type="text"
                    value={user}
                    onChange={e => setUser(e.target.value)}
                    placeholder="Логин"
                />
                <input
                    type="password"
                    value={pass}
                    onChange={e => setPass(e.target.value)}
                    placeholder="Пароль"
                />

                <button type="submit">Войти</button>

                <button type="button" onClick={(e) => handleAuth(e, 'register')}>
                    Регистрация
                </button>
            </form>

            {msg && <p style={{color: 'red'}}>{msg}</p>}
        </div>
    );
}