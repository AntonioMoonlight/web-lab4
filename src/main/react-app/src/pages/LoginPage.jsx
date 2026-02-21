import React, {useEffect, useState} from 'react';
import PromptField from "../components/PromptField";
import Header from "../components/Header";
import ActionButton from "../components/ActionButton";
import {setLogin} from "../store/authSlice";
import {useDispatch} from "react-redux";
import "../style.css";

export default function LoginPage() {
    const dispatch = useDispatch();
    const [errorMsg, setError] = useState("");
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value.toLowerCase() }));
    };

    async function handleAuth(type, formData) {
        setError(null);
        const username = formData.username;
        const password = formData.password;

        if (!username || !password) {
            setError("Логин и пароль не могут быть пустыми.")
            return;
        }

        try {
            const response = await fetch(`api/auth/${type}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({username: username, password: password}),
                credentials: "include"
            });
            if (response.ok) {
                dispatch(setLogin(username));
            }
            return response;
        } catch (e) {
            console.log("error " + e);
            return null;
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        const response = await handleAuth("login", formData);

        if (response.status === 401) {
            setError("Неверное имя пользователя или пароль")
        } else {
            setError("Ошибка сервера.")
        }
    }

    const handleRegister = async (e) => {
        e.preventDefault();
        const response = await handleAuth("register", formData);

        if (response.status === 409) {
            setError("Пользователь с таким именем уже существует.");
        } else {
            setError("Ошибка сервера.");
        }
    }

    return (
        <div className="page-container">
            <Header/>
            <div className="auth-box">
                <h3>Авторизация</h3>
                <form className="auth-form">
                    <PromptField className="prompt" label="Username" name="username" type="text"
                                 value={formData.user} onChange={handleChange}/>
                    <PromptField className="prompt" label="Password" name="password" type="password"
                                 value={formData.pass} onChange={handleChange}/>
                    <div className="auth-button-row">
                        <ActionButton label="Sign in" handleClick={handleLogin}/>
                        <ActionButton label="Sign up" handleClick={handleRegister}/>
                    </div>
                    <span className="login-error-msg">{errorMsg}</span>
                </form>
            </div>
        </div>
    );
}