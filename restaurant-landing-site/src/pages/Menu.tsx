import React from 'react';
import MenuCategory from '../components/MenuCategory';
import './menu.css';

const Menu = () => {
    const menuCategories = [
        {
            name: 'Appetizers',
            items: ['Spring Rolls', 'Garlic Bread', 'Bruschetta']
        },
        {
            name: 'Main Courses',
            items: ['Grilled Salmon', 'Steak Frites', 'Vegetable Stir Fry']
        },
        {
            name: 'Desserts',
            items: ['Chocolate Lava Cake', 'Tiramisu', 'Cheesecake']
        },
        {
            name: 'Beverages',
            items: ['Red Wine', 'White Wine', 'Craft Beer', 'Soda']
        }
    ];

    return (
        <div className="menu">
            <h1>Our Menu</h1>
            {menuCategories.map((category, index) => (
                <MenuCategory key={index} name={category.name} items={category.items} />
            ))}
        </div>
    );
};

export default Menu;