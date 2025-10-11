import "./InputField.css"

function InputField({ placeholder, width, hight, iconSearch, onChage }) {
    return (
        <>
            {iconSearch && <img className="input_icon" src="/public/icon_search.svg" alt="" />}
            <input
            className={iconSearch ? "input_field input_field--movie-search" : "input_field"}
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