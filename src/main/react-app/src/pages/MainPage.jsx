import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLogout } from '../store/authSlice';

export default function MainPage() {
    const [results, setResults] = useState([]);
    const [x, setX] = useState(0);
    const [y, setY] = useState('');
    const [r, setR] = useState(1);
    const [error, setError] = useState('');

    const username = useSelector(state => state.auth.username);
    const dispatch = useDispatch();

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const resp = await fetch('api/results', { credentials: 'include' });
            if (resp.ok) {
                const data = await resp.json();
                setResults(data);
            }
        } catch (e) {
            console.error("Ошибка загрузки истории");
        }
    };

    const validate = () => {
        const yNum = parseFloat(y.replace(',', '.'));
        if (y === '' || isNaN(yNum)) {
            setError("Y должен быть числом");
            return false;
        }
        if (yNum <= -3 || yNum >= 5) {
            setError("Y должен быть в диапазоне (-3 ... 5)");
            return false;
        }
        if (r <= 0) {
            setError("R должен быть положительным для проверки области");
        }
        setError("");
        return true;
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();

        if (!validate()) return;

        const payload = {
            x: x,
            y: parseFloat(y.replace(',', '.')),
            r: r
        };

        try {
            const resp = await fetch('api/results', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                credentials: 'include'
            });

            if (resp.ok) {
                const newPoint = await resp.json();
                setResults(prev => [...prev, newPoint]);
            } else {
                alert("Ошибка сервера: " + resp.status);
            }
        } catch (err) {
            alert("Сервер недоступен");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span>Пользователь: <b>{username}</b></span>
                <button onClick={() => dispatch(setLogout())}>Выйти</button>
            </div>

            <hr />

            <form onSubmit={handleSubmit}>
                <div style={{ margin: '15px 0' }}>
                    <label>Координата X: </label>
                    {['-5', '-4', '-3', '-2', '-1', '0', '1', '2', '3'].map(val => (
                        <button
                            key={val}
                            type="button"
                            onClick={() => setX(parseInt(val))}
                            style={{
                                margin: '2px',
                                backgroundColor: x === parseInt(val) ? '#add8e6' : ''
                            }}
                        >
                            {val}
                        </button>
                    ))}
                </div>

                {/* Ввод Y */}
                <div style={{ margin: '15px 0' }}>
                    <label>Координата Y (-3 ... 5): </label>
                    <input
                        type="text"
                        value={y}
                        onChange={(e) => setY(e.target.value)}
                        placeholder="Введите число..."
                    />
                    {error && <div style={{ color: 'red', fontSize: '12px' }}>{error}</div>}
                </div>

                {/* Выбор R */}
                <div style={{ margin: '15px 0' }}>
                    <label>Радиус R: </label>
                    {['-5', '-4', '-3', '-2', '-1', '0', '1', '2', '3'].map(val => (
                        <button
                            key={val}
                            type="button"
                            onClick={() => setR(parseInt(val))}
                            style={{
                                margin: '2px',
                                backgroundColor: r === parseInt(val) ? '#add8e6' : ''
                            }}
                        >
                            {val}
                        </button>
                    ))}
                </div>

                <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Проверить
                </button>
            </form>

            <hr />

            {/* Таблица результатов */}
            <table border="1" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ backgroundColor: '#f2f2f2' }}>
                    <th>X</th>
                    <th>Y</th>
                    <th>R</th>
                    <th>Результат</th>
                    <th>Время запроса</th>
                </tr>
                </thead>
                <tbody>
                {results.map((res, i) => (
                    <tr key={i} style={{ textAlign: 'center' }}>
                        <td>{res.x}</td>
                        <td>{res.y}</td>
                        <td>{res.r}</td>
                        <td style={{ color: res.hit ? 'green' : 'red' }}>
                            {res.hit ? "Попал" : "Мимо"}
                        </td>
                        <td>{res.queryTime}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}