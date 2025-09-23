# MedMart - Medical & Wellness E-commerce Platform

> **"TRUSTED WELLNESS STORE SINCE 2014"**

MedMart is a modern, responsive e-commerce platform designed specifically for medical and wellness products. Built with Angular 20 and Bootstrap 5, it provides a seamless shopping experience for healthcare professionals and consumers looking for quality medical supplies, equipment, and wellness products.

## 🌟 Overview

MedMart offers a comprehensive online marketplace for:
- **Medical Equipment**: Stethoscopes, thermometers, surgical instruments
- **Personal Protective Equipment**: Surgical masks, hand gloves, sanitizers
- **Healthcare Supplies**: First aid kits, pill bottles, medical accessories
- **Wellness Products**: Various health and wellness items

The platform features a clean, professional design with intuitive navigation, product categorization, promotional offers, and customer support features.

## 🚀 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Product Showcase**: Organized product categories with high-quality images
- **Promotional System**: Support for discounts, sales badges, and special offers
- **Professional UI**: Clean, medical-themed design with accessibility in mind
- **Component-Based Architecture**: Modular Angular components for easy maintenance
- **Customer Support**: FAQ section and policy information
- **Modern Styling**: SCSS-based styling with Bootstrap integration

## 🛠️ Technologies & Frameworks

### Frontend Framework
- **Angular 20.3.0** - Latest Angular framework for robust web applications
- **TypeScript 5.9.2** - Strongly typed JavaScript for better development experience

### UI & Styling
- **Bootstrap 5.3.8** - Modern CSS framework for responsive design
- **SCSS** - Enhanced CSS with variables, mixins, and nested rules
- **Angular Material Design** - Following Material Design principles

### Development Tools
- **Angular CLI 20.3.2** - Command-line interface for Angular development
- **Prettier** - Code formatting for consistent code style
- **ESLint** - Code linting for maintaining code quality

### Testing Framework
- **Jasmine 5.9.0** - Behavior-driven development framework
- **Karma 6.4.0** - Test runner for Angular applications

### Build & Development
- **Angular Build System** - Modern build system with optimization
- **RxJS 7.8.0** - Reactive programming library

## 📦 Setup Instructions

### Prerequisites
Ensure you have the following installed on your system:
- **Node.js** (version 18.19.0 or higher)
- **npm** (version 10.0.0 or higher)
- **Angular CLI** (version 20.3.2 or higher)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/MaheshVankar/medmart.git
   cd medmart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```
   or
   ```bash
   npm start
   ```

4. **Access the application**
   Open your browser and navigate to `http://localhost:4200/`

### Alternative Commands

- **Development with auto-reload**: `ng serve --open`
- **Development on specific port**: `ng serve --port 4300`
- **Development with production configuration**: `ng serve --configuration production`

## 🏗️ Build & Deployment

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory, ready for deployment to any web server.

### Deployment Options

1. **Static Hosting** (Netlify, Vercel, GitHub Pages)
   - Build the project: `ng build --configuration production`
   - Deploy the `dist/` folder contents

2. **Traditional Web Servers** (Apache, Nginx)
   - Configure the server to serve the `dist/` folder
   - Set up URL rewriting for Angular routing

3. **Cloud Platforms** (AWS S3, Azure Static Web Apps)
   - Upload the build artifacts to your chosen cloud platform
   - Configure appropriate routing rules

### Deployment Details

- **Build Output**: Static files in `dist/` directory
- **Routing**: Client-side routing requires server configuration for SPA
- **Assets**: All images and static files are bundled and optimized
- **Performance**: Production builds include minification and tree-shaking

## 🧪 Testing

### Unit Testing
```bash
ng test
```

### Code Coverage
```bash
ng test --code-coverage
```

### Build Verification
```bash
ng build --configuration production
```

## 📁 Project Structure

```
src/
├── app/
│   ├── album/          # Product image gallery component
│   ├── copywrite/      # Copyright/footer legal component
│   ├── faq/           # Frequently asked questions component
│   ├── footer/        # Main footer component
│   ├── header/        # Navigation header component
│   ├── hero/          # Landing page hero section
│   ├── offer/         # Special offers and promotions
│   ├── policies/      # Terms, privacy, and policy pages
│   └── product/       # Product catalog and listings
├── assets/
│   └── images/        # Product images and UI assets
└── styles.scss        # Global application styles
```

## 💡 Assumptions & Limitations

### Assumptions
- **Target Audience**: Healthcare professionals and health-conscious consumers
- **Geographic Scope**: Designed for English-speaking markets
- **Product Categories**: Focus on medical equipment and wellness products
- **Payment Integration**: UI ready for payment gateway integration
- **Inventory Management**: Frontend-only implementation (backend integration required)

### Current Limitations
- **Backend Integration**: No backend API integration (frontend only)
- **User Authentication**: UI components ready but no authentication logic
- **Payment Processing**: No actual payment gateway implementation
- **Inventory Management**: Static product data (no dynamic inventory)
- **Search Functionality**: Basic UI without search implementation
- **Shopping Cart**: Cart UI present but no persistence logic
- **Order Management**: No order processing or tracking system

### Future Enhancements
- Integration with backend API for dynamic content
- User authentication and account management
- Real-time inventory management
- Payment gateway integration
- Advanced search and filtering
- Order processing and tracking
- Customer reviews and ratings
- Wishlist functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact: [Your Contact Information]

## 🏆 Acknowledgments

- Angular team for the excellent framework
- Bootstrap team for the responsive UI framework
- Healthcare professionals who inspired this project

---

**Repository**: [https://github.com/MaheshVankar/medmart](https://github.com/MaheshVankar/medmart)

Built with ❤️ using Angular & Bootstrap
