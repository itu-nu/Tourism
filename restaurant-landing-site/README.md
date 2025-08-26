# Restaurant Landing Site

Welcome to the Restaurant Landing Site project! This project is designed to showcase a restaurant's offerings, including its menu, story, and a gallery of images.

## Project Structure

The project is organized as follows:

```
restaurant-landing-site
├── src
│   ├── components
│   │   ├── HeroSection.tsx       # Displays the restaurant name, tagline, and featured dish image.
│   │   ├── MenuCategory.tsx       # Renders menu categories and items in a styled format.
│   │   ├── Gallery.tsx            # Displays a collection of images in a styled gallery.
│   │   └── Story.tsx              # Presents the restaurant's story and information about the chef.
│   ├── pages
│   │   ├── Home.tsx               # Renders the HeroSection component.
│   │   ├── Menu.tsx               # Utilizes MenuCategory to display different menu categories.
│   │   └── AboutUs.tsx            # Combines Story and Gallery components to present the restaurant's story and images.
│   ├── styles
│   │   ├── hero.css                # Styles specific to the HeroSection component.
│   │   ├── menu.css                # Styles for the menu layout.
│   │   ├── aboutus.css             # Styles for the AboutUs page.
│   │   └── gallery.css             # Styles for the image gallery.
│   └── types
│       └── index.ts                # TypeScript types or interfaces used throughout the project.
├── package.json                    # npm configuration file listing dependencies and scripts.
├── tsconfig.json                   # TypeScript configuration file specifying compiler options.
└── README.md                       # Documentation for the project.
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd restaurant-landing-site
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

## Features

- **Hero Section**: A visually appealing introduction to the restaurant.
- **Menu**: A categorized display of the restaurant's offerings.
- **About Us**: A section that tells the restaurant's story and showcases a gallery of images.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.