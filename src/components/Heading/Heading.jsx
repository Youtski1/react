import "./Heading.css"


function Heading({ text, width, height}) {

    return (
        <h2 
        className="heading"
        style={{
            width:width,
            height:height
        }}
        >
            {text}
        </h2>
    );
};

export default Heading;