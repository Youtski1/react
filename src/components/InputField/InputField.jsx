import "./InputField.css"

function InputField({ placeholder, width, hight }) {
    return (
        <input
        className="input_field"
        placeholder={placeholder}
        type="search"
        style={{
            width:width,
            hight:hight
        }}
        >
        </input>
    );
};

export default InputField;