import { useState } from 'react';
import {setLogin} from "../store/authSlice";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";

const [user, setUser] = useState('');
const [pass, setPass] = useState('');
const dispatch = useDispatch();
const navigate = useNavigate();

export async function handleAuth(user, password, type) {

    if (!user || !password) {
        return "Заполните поля";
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
            // todo update status handling logic
            if (resp.status === 401) return "Неверный логин или пароль";
            else if (resp.status === 409) return "Пользователь уже существует";
            else return "Ошибка сервера: " + resp.status;
        }
    } catch (err) {
        console.error("Ошибка при запросе:", err);
        return "Сервер недоступен";
    }
}

