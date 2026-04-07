# ShopX - Modern E-Commerce Platform

A sleek, futuristic e-commerce application built with React and modern web technologies. Features a dark theme with light blue accents, smooth animations, and fully responsive design for all devices.

## 🎨 Features

- **Modern UI/UX** - Black and light blue theme with glassmorphism effects
- **Product Catalog** - Browse and search products with sorting by price
- **Product Details** - View detailed product information with ratings
- **Shopping Cart** - Add/remove items from cart with real-time totals
- **Wishlist** - Save favorite products for later
- **Smooth Animations** - Framer Motion animations for interactive elements
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- **Futuristic Navbar** - Fixed navbar with glow effects and smooth transitions

## 🛠️ Tech Stack

- **Frontend**: React 19.2.4
- **Build Tool**: Vite 8.0.6
- **Styling**: CSS with responsive design
- **Animations**: Framer Motion 12.38.0
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Forms**: React Hook Form
- **Routing**: React Router DOM
- **Validation**: Yup
- **Linting**: ESLint

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173/`

## 🚀 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── ProductCard.jsx
│   ├── ProductCard.css
│   ├── SearchBar.jsx
│   └── SearchBar.css
├── pages/               # Page components
│   ├── Home.jsx
│   ├── Home.css
│   ├── Products.jsx
│   ├── Products.css
│   ├── ProductDetails.jsx
│   ├── ProductDetails.css
│   ├── Cart.jsx
│   ├── Cart.css
│   ├── Wishlist.jsx
│   ├── Wishlist.css
│   ├── Checkout.jsx
│   └── Checkout.css
├── context/             # React Context for state management
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── services/            # API services
│   └── api.js
├── App.jsx
├── App.css
├── main.jsx
├── index.css
└── index.html
```

## 🎯 Color Scheme

- **Background**: `#000000` (Pure Black)
- **Primary Accent**: `#87ceeb` (Light Blue)
- **Secondary Accent**: `#4682b4` (Steel Blue)
- **Text**: `#ffffff` (White)
- **Delete Action**: Gradient `#ff4d4d` to `#ff1a1a` (Red)
- **Wishlist Action**: Gradient `#ff69b4` to `#ff1493` (Hot Pink)

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px

## ✨ Key Features Explained

### Navbar
- Fixed positioning at the top
- Glassmorphic design with backdrop blur
- Glowing text effects on hover
- Smooth transitions and animations
- Mobile-friendly with hidden links

### Product Cards
- Smooth hover animations with scale effect
- Image preview with proper sizing
- Price and product title display
- "View" button with gradient background
- Responsive grid layout

### Shopping Experience
- Search functionality across products
- Price sorting (Low to High / High to Low)
- Add to cart with cart count
- Add to wishlist with heart icon
- Remove items functionality
- Real-time cart total calculation

## 🔧 Configuration

### ESLint Rules
- No unused variables allowed
- React hooks checked
- Fast refresh enabled for dev

### Vite Configuration
- React plugin enabled
- Fast module hot replacement (HMR)
- Optimized for development and production

## 📦 Dependencies


## 🎨 Styling Approach

- **CSS Modules**: Individual CSS files per component
- **Responsive Design**: Mobile-first approach with media queries
- **Animations**: Framer Motion for interactive elements
- **Glassmorphism**: backdrop-filter and transparency effects
- **Smooth Transitions**: 0.3s ease transitions throughout

## 🚀 Performance Optimizations

- CSS classes instead of inline styles for better rendering
- Hardware-accelerated animations
- Optimized grid layouts
- Lazy loading ready structure
- Clean code separation of concerns

## 📝 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

ShopX Development Team

---

**Happy Shopping! 🛍️**
