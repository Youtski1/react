import style from "./InputField.module.css"
import cn from "classnames";

function InputField({ placeholder, width, hight, iconSearch, onChage }) {
    return (
        <>
            {iconSearch && <img className={style["input_icon"]} src="/public/icon_search.svg" alt="" />}
            <input
            className={cn(style['input_field'], {[style["input_field--movie-search"]]: iconSearch})}
            placeholder={placeholder}
            type="search"
            onChange={onChage}
            style={{
                width:width,
                hight:hight
            }}
            />
        </>
    );
};

export default InputField;