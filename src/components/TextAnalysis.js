import React from 'react';

export default function TextAnalysis(props) {

    props.lines[0] = "«" + props.lines[0]
    props.lines[props.lines.length -1] = props.lines[props.lines.length -1] + "»"

    return (
        <div className="text-analysis cool-border">
        <div>
        {props.lines.map((line) => {
            if (line != "") {
                return <p className="text-analysis-line" key={line}>{line}</p>
            } else {
                return <p></p>
            };
        })}
        <p className="text-analysis-line-numbers">(vv. {props.lineNumbers[0]}-{props.lineNumbers[1]})</p>
        </div>
        <hr/>
        <div className="text-analysis-translation">
        {props.children}
        </div>
        </div>
    );
}
