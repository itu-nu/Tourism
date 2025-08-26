import React from 'react';
import './menu.css';

interface MenuCategoryProps {
    categoryName: string;
    items: Array<{ name: string; description: string; price: string }>;
}

const MenuCategory: React.FC<MenuCategoryProps> = ({ categoryName, items }) => {
    return (
        <div className="menu-category">
            <h2 className="category-name">{categoryName}</h2>
            <div className="menu-items">
                {items.map((item, index) => (
                    <div key={index} className="menu-item">
                        <h3 className="item-name">{item.name}</h3>
                        <p className="item-description">{item.description}</p>
                        <span className="item-price">{item.price}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MenuCategory;