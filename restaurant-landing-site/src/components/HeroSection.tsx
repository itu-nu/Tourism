import React from 'react';
import './hero.css';

const HeroSection: React.FC = () => {
    return (
        <div className="hero-section">
            <h1 className="restaurant-name">Delicious Bites</h1>
            <p className="tagline">Savor the Flavor of Authentic Cuisine</p>
            <img src="/path/to/featured-dish.jpg" alt="Featured Dish" className="featured-dish" />
        </div>
    );
};

export default HeroSection;