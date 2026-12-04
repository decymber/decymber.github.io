import React from 'react';
import useSolutions from '../hooks/useSolutions';

// CSS
import "../styles/Solutions.css";

function Solutions() {
    const solutions = useSolutions();

    return (
        <div className='Block solutionsBlock' id='solutions'>
            <div className="sectionHead">
                <p className='subHead'>Services</p>
                <p className="heading blockHeading" style={{ maxWidth: "420px" }}>A clear scope. Practical outcomes.</p>
                <p className="desc blockDesc" style={{ maxWidth: "520px" }}>Choose a focused assessment or implementation engagement, with agreed deliverables, evidence and review.</p>
            </div>

            <div className="solutions">
                {solutions.map((solution, index) => (
                    <div className="solution" key={index}>
                        <img src={solution.img} alt={solution.title} style={{ width: "100%" }} />
                        <p className="featureHead solutionHead">{solution.title}</p>
                        <p className="featureDesc">{solution.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Solutions;
