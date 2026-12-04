import React from 'react';
import useFeatures from '../hooks/useFeatures';
import "../styles/Features.css";

function Features() {
    const features = useFeatures();

    return (
        <div className='Block featuresBlock' id='features'>
            <center><p className='subHead'>Solutions</p></center>
            <center><h1 className="heading blockHeading">Security for cloud, identity and AI.</h1></center>
            <center>
              <p className="desc blockDesc">Decymber brings security architecture, assessment and practical implementation to your digital systems. Start with a clear question and a defined scope.</p>
            </center>

            <div className="features">
                {features.map((feature, index) => (
                    <div className="feature" key={index}>
                        <div>
                            <p className="featureHead">{feature.title}</p>
                            <p className="featureDesc">{feature.description}</p>
                        </div>
                        <div className="featureImg">
                            <img src={feature.image} alt={feature.title} style={{ width: "100%" }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Features;
