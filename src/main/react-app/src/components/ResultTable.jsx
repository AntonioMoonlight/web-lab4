import {useSelector} from "react-redux";

export default function() {

    const results = useSelector(state => state.points.results)

    if (!Array.isArray(results)) {
        return null;
    }

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>X</th>
                        <th>Y</th>
                        <th>R</th>
                        <th>Попадание</th>
                        <th>Время запроса</th>
                    </tr>
                </thead>
                <tbody>
                {results.length === 0 ?
                    <div className="no-data">Данных пока нет.</div> :
                    results.map(res =>
                        <tr key={res.id}>
                            <td>{res.x}</td>
                            <td>{res.y}</td>
                            <td>{res.r}</td>
                            <td className={res.hit ? "hit-yes" : "hit-no"}>
                                {res.hit ? "Да" : "Нет"}
                            </td>
                            <td>{res.queryTime}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}