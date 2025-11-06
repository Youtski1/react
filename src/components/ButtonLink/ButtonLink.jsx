import style from "./ButtonLink.module.css";

function ButtonLink({ children }) {

    return (
        <a className={style["button_link"]}>
            {children}
        </a>
    );
}

export default ButtonLink;