import {useState} from "react";
import {useDispatch} from "react-redux";
import "../style.css"

export default function({label, lowerBound, upperBound, value, changeState}) {

    const [errorMsg, setErrorMsg] = useState("")
    const dispatch = useDispatch();

    const handleChange = (e) => {
        const newValue = e.target.value;
        changeState(newValue);

        if (isNaN(newValue)) {
            setErrorMsg("Введите число!")
        }
        else if (newValue < lowerBound || newValue > upperBound) {
            setErrorMsg(`Введите число от ${lowerBound} до ${upperBound}!`)
        } else {
            setErrorMsg("")
        }
    };

    return (
        <div>
            <label className="text-field">
                {label}
                <input type={"text"} onChange={handleChange} placeholder={`число от ${lowerBound} до ${upperBound}`}/>
            </label>
            <div className="textField-error-msg">{errorMsg}</div>
        </div>
    )
}