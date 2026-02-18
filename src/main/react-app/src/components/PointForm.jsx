import {useDispatch, useSelector} from "react-redux";
import {addResult, setResults} from "../store/pointsSlice";
import {store} from "../store/store";

export default function({children, disableFlag}) {

    const dispatch = useDispatch();
    const currentX = useSelector(state => state.points.currentX);
    const currentY = useSelector(state => state.points.currentY);
    const currentR = useSelector(state => state.points.currentR);

    async function handleSubmit(e) {
        e.preventDefault()

        const data = {x: currentX, y: currentY, r: currentR}

        try {
            const response = await fetch("api/results", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data),
                credentials: "include"
            });
            if (response.ok) {
                const result = await response.json();
                console.log(result)
                dispatch(addResult(result))
            } else {
                console.log("Ошибка обработки точки")
            }
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="auth-box">
            {children}
            <button type="submit" disabled={disableFlag}>Проверить</button>
        </form>
    )
}