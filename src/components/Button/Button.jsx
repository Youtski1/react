import "./Button.css";

function Button({ width, hight, text }) {

    return (
    <button
    className="button"
    style={{
        width:width,
        hight:hight
    }}
    >{text}
    </button>
    );
};


export default Button;