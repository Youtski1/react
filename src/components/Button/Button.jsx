import "./Button.css";

function Button({ width, hight, text, onClick }) {

    return (
    <button
    className="button"
    onClick={onClick}
    style={{
        width:width,
        hight:hight
    }}
    >{text}
    </button>
    );
};


export default Button;