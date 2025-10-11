import "./Paragraph.css"


function Paragraph( {height, width, text } ) {

    return (
        <p
        className="paragraph"
        style={{
            width:width,
            height:height
        }}
        >
        {text}
        </p>
    );
};

export default Paragraph;