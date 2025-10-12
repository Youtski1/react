import "./CardMovie.css";
import RatingButton from "../RatingButton/RatingButton";
import { useState } from "react";

function CardMovie({ title, cover, grade_movie }) {

    const [grade, setGrade] = useState(grade_movie);

    return (
        <div className="card_movie">
            <div className="card_movie__cover">
                <div className="rating-button-container"> 
                        <RatingButton grade={grade} setGrade={setGrade} />
                </div>
                <img className="card_movie__img" src={`/public/covers/${cover}.png`} alt="обложка"/>
            </div>
            <p className="card_movie__title">{title}</p>
            <a className="card_movie__button">В избранное</a>
        </div>
    )
}

export default CardMovie;