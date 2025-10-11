import "./ButtonLink.css";

function ButtonLink({ children }) {

    return (
        <a className="button_link">
            {children}
        </a>
    );
}

export default ButtonLink;