import {useState} from "react";
import "../style.css"

export default function({label, lowerBound, upperBound, onClick, value}) {

    const range = [...Array(upperBound - lowerBound + 1).keys()].map(i => i + lowerBound);

    return (
        <div className="button-list">
            <span>{label}</span>
            <div className = "button-row">
                {range.map((num) => (
                    <input className={value === num ? "active-button" : "default-button" }
                           key={num.toString()}
                           type="button"
                           value={num.toString()}
                           onClick={() => {
                               onClick(num);
                           }}
                    />
                ))}
            </div>
        </div>
    )
}