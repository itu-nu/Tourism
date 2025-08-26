import React from 'react';
import Story from '../components/Story';
import Gallery from '../components/Gallery';
import '../styles/aboutus.css';

const AboutUs: React.FC = () => {
    return (
        <div className="about-us">
            <Story />
            <Gallery />
        </div>
    );
};

export default AboutUs;