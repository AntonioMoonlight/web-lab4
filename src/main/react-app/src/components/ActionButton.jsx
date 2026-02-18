export default function({label, handleClick}) {
    return (
        <button type="button" onClick={handleClick}>
            {label}
        </button>
    )
}