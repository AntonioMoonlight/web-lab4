export default function PromptField({label, name, type, onChange}) {
    return (
        <input type={type} placeholder={label} name={name} onChange={onChange}/>
    );
}
