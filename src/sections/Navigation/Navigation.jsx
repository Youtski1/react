import "./Navigation.css";
import ButtonLink from "../../components/ButtonLink/ButtonLink";

function Navigation() {

    return (
        <nav className="navigation">
            <ul className="navigation__list">
                <li className="navigation__element">
                    <ButtonLink>
                        <img src="/public/bookmark.svg" alt="" />
                    </ButtonLink>
                </li>
                <li className="navigation__element">
                    <ButtonLink>
                        Поиск фильмов
                    </ButtonLink>
                </li>
                <li className="navigation__element">
                    <ButtonLink>
                        Мои фильмы
                    </ButtonLink>
                </li>
                <li className="navigation__element">
                    <ButtonLink>
                        Войти
                    </ButtonLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;