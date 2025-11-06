import style from "./Button.module.css";

function Button({ width, hight, text, onClick }) {

    return (
    <button
    className={style.button}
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