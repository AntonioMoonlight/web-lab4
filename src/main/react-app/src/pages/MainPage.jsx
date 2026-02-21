import {setLogout} from "../store/authSlice";
import {addResult, setR, setResults, setX, setY} from "../store/pointsSlice";
import {useDispatch, useSelector} from "react-redux";
import React, {useEffect, useState} from "react";
import ButtonList from "../components/ButtonList";
import TextField from "../components/TextField";
import PointForm from "../components/PointForm";
import ResultTable from "../components/ResultTable";
import {persistor} from "../store/store";
import GraphCanvas from "../components/Canvas";

export default function() {
    const dispatch = useDispatch();
    const username = useSelector(state => state.auth.username);
    const currentR = useSelector(state => state.points.currentR)
    const currentX = useSelector(state => state.points.currentX)
    const currentY = useSelector(state => state.points.currentY)
    const [radiusMessage, setRadiusMessage] = useState("");

    useEffect(() => {
        fetchResults();
    }, []);

    useEffect(() => {
        if (currentR < 0) {
            setRadiusMessage("Введите положительный радиус!")
        } else {setRadiusMessage("")}

    }, [currentR])

    async function fetchResults() {
        try {
            const response = await fetch("api/results", {
                method: "GET",
                credentials: "include"
            });
            if (response.ok) {
                const data = await response.json();
                dispatch(setResults(data))
            } else {
                console.log("Ошибка загрузки истории результатов")
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function logout() {
        const response = await fetch("api/auth/logout", {
            method: "POST",
            credentials: "include"
        });
        if (response.ok) {
            dispatch(setLogout());
            await persistor.purge();
        }
    }

    async function handleCanvasSubmit(x, y) {
        const requestData = {x: x, y: y, r: currentR}
        console.log(`data from canvas: ${x}, ${y}`);

        try {
            const response = await fetch("api/results", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(requestData),
                credentials: "include"
            });
            if (response.ok) {
                const result = await response.json();
                console.log("added point:", result)
                dispatch(addResult(result));
            }
        } catch (err) {
            console.log("canvas click error: " + err);
        }
    }

    return (
        <div className="main-page-container">
            <h1>Hello, {username}</h1>
            <button onClick={logout}>Вернуться</button>

            <div className="canvas-form-container">
                <GraphCanvas currentR={currentR} onCanvasClick={handleCanvasSubmit}/>

                <PointForm className="point-form" disableFlag={currentR <= 0 || (currentY < -3) || (currentY > 5)}>

                    <ButtonList label="Выберите X:" lowerBound={-5} upperBound={3} value={currentX}
                                onClick={(val) => dispatch(setX(val))}/>

                    <TextField label={"Введите Y:"} lowerBound={-3} upperBound={5} value={currentY}
                               changeState={(val) => dispatch(setY(val))}/>

                    <ButtonList label={"Выберите R:"} lowerBound={-5} upperBound={3} value={currentR}
                                onClick={(val) => dispatch(setR(val))}/>
                    <div className="input-error-msg">{radiusMessage}</div>
                </PointForm>
            </div>

            <ResultTable className="result-table"/>
        </div>
    )
}