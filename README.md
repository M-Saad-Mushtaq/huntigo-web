# Huntigo - AR Treasure Hunt Platform

**Huntigo** is an innovative web platform that combines augmented reality (AR) and location-based treasure hunts to drive foot traffic to local businesses. By transforming discounts and coupons into collectible treasures hidden across real-world locations, Huntigo bridges digital engagement with physical store visits through gamified marketing.

**Made by InvenXen** - Innovative solutions for the digital age.

## Project Info

**URL**: https://lovable.dev/projects/35d72d2e-6e25-40e5-9b0c-c0d1a7c1b727  
**Version**: 2.1  
**Status**: Phase 1 Enhanced - Complete Web Platform  
**Next Phase**: Mobile Development with AR Integration

## 📋 Project Documentation

- **[Product Requirements Document (PRD)](docs/PRD.md)** - Complete project requirements and implementation status
- **[React Web Tasks](docs/TASKS_REACT_WEB.md)** - Detailed task tracking for web platform development
- **[Component Structure](docs/COMPONENT_STRUCTURE.md)** - Component organization and architecture
- **[Dashboard System](docs/DASHBOARD_SYSTEM.md)** - Dashboard architecture and features
- **[Mesh Gradients](docs/MESH_GRADIENTS.md)** - Design system documentation

## 🌐 Enhanced Web Platform

### Live Routes

#### **Landing & Showcase**

- **`/`** - Comprehensive landing page with AR experience showcase
- **`/gradients`** - Mesh gradient design system showcase
- **`/custom-ui`** - Custom UI components demonstration

#### **Dashboard System**

- **`/dashboard`** - Enhanced unified dashboard with notifications and profile management
- **`/dashboard/overview`** - Dashboard overview with key metrics and analytics
- **`/dashboard/merchants`** - Complete merchant management system
- **`/dashboard/brands`** - Brand management with merchant relationships
- **`/dashboard/coupons`** - 8-tier coupon system with QR codes and tracking
- **`/dashboard/treasures`** - AI-powered treasure management with AR features
- **`/dashboard/campaigns`** - Campaign creation and management with wizard
- **`/dashboard/analytics`** - Enhanced analytics with engagement metrics
- **`/dashboard/locations`** - Location-based campaign management
- **`/dashboard/settings`** - System configuration and preferences

## 🚀 Key Features

### ✅ **Complete Merchant Ecosystem**

- **Merchant Management** - Comprehensive profiles and analytics
- **Brand System** - One-to-many merchant-brand relationships
- **8-Tier Coupon System** - Common → Uncommon → Rare → Epic → Legendary → Mythic → Exotic → Supreme
- **AI Treasure Detection** - 8 treasure types with AR integration ready

### ✅ **Enhanced Dashboard System**

- **Real-time Notifications** - Badge counters and rich notification cards
- **Professional Profile Management** - Settings, help & support, logout
- **Campaign Wizard** - 4-step guided campaign creation
- **Advanced Analytics** - Engagement metrics and top performer tracking
- **Global Leaderboard** - Rankings and competition system

### ✅ **Professional UI/UX**

- **Glassmorphic Design** - Modern aesthetic with backdrop blur effects
- **Mesh Gradient System** - Orange/blue gradient combinations with 8-tier color coding
- **Responsive Design** - Optimized for all devices and screen sizes
- **Interactive Components** - Hover effects, animations, and smooth transitions

### ✅ **Technical Excellence**

- **Component Architecture** - Organized, scalable structure with clean imports
- **TypeScript Integration** - Full type safety and development experience
- **Performance Optimized** - Fast loading with modern build tools
- **Accessibility Ready** - WCAG compliant design patterns

## 🎯 Business Value

### **For Merchants**

- Complete brand and coupon management system
- Real-time analytics and performance tracking
- Campaign creation with guided wizard
- Notification system for campaign updates

### **For Consumers** (Mobile Phase)

- Gamified treasure hunting with AR technology
- 8-tier reward system with increasing rarity
- Location-based discovery and exploration
- Social competition through leaderboards

### **For Administrators**

- Comprehensive ecosystem management
- Real-time notifications and alerts
- Advanced analytics and insights
- Scalable merchant relationship system

## 🛠️ How to Edit This Code

### **Use Lovable (Recommended)**

Simply visit the [Lovable Project](https://lovable.dev/projects/35d72d2e-6e25-40e5-9b0c-c0d1a7c1b727) and start prompting. Changes made via Lovable will be committed automatically to this repo.

### **Local Development**

Requirements: Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd huntigo-react-web

# Install dependencies
npm install

# Start development server
npm run dev
```

### **GitHub Options**

- **Direct File Editing** - Click "Edit" button on any file
- **GitHub Codespaces** - Full development environment in browser

## 🚀 Getting Started

### Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn
- Supabase account (for authentication and database)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/huntigo-react-web.git
   cd huntigo-react-web
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the environment variables with your Supabase credentials and other configuration

### Development

To start the development server:

```bash
# Start the frontend development server
npm run dev

# In a separate terminal, start the backend server
npm run dev:server

# Or run both concurrently
npm run dev:all
```

The application will be available at:
- Frontend: http://localhost:3000
- API Server: http://localhost:4000

### Building for Production

```bash
# Build both frontend and backend
npm run build

# Start the production server
npm start
```

## 📂 Project Structure

```
huntigo-react-web/
├── src/                    # Frontend source code
│   ├── components/         # Reusable React components
│   ├── pages/              # Page components
│   ├── lib/                # Utility functions and configurations
│   └── ...
├── server/                 # Backend server code
│   ├── lib/                # Server utilities and configurations
│   ├── middleware/         # Express middleware
│   ├── routes/             # API route handlers
│   └── index.ts            # Server entry point
├── public/                # Static files
├── .env.example           # Example environment variables
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## 💻 Technology Stack

### **Frontend**
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible UI components

### **Backend**
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **Supabase** - Authentication and database

### **Development Tools**
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Jest** - Testing

- **React 18** with TypeScript for type-safe development
- **Vite** for fast development and optimized builds
- **React Router v6** for comprehensive navigation

### **UI/UX Libraries**

- **Tailwind CSS** for utility-first styling
- **Shadcn/ui** component library with custom enhancements
- **Lucide React** for consistent iconography
- **Custom Design System** with glassmorphic components

### **Development Tools**

- **ESLint & Prettier** for code quality
- **TypeScript Strict Mode** for enhanced type checking
- **Path Aliases** for clean imports (@/components, @/lib)
- **React Query** for state management

## 🚀 Deployment

### **Quick Deploy**

Open [Lovable](https://lovable.dev/projects/35d72d2e-6e25-40e5-9b0c-c0d1a7c1b727) and click **Share → Publish**

### **Custom Domain**

For custom domains, we recommend using Netlify. Visit our docs: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)

## 📈 Project Status

### **Phase 1 Enhanced - Complete ✅**

- ✅ Complete web platform with 9 dashboard pages
- ✅ Merchant ecosystem (Merchants → Brands → Coupons → Treasures)
- ✅ Notification system with real-time alerts
- ✅ Professional profile management
- ✅ Enhanced analytics with engagement tracking
- ✅ 8-tier rarity system implementation
- ✅ AI-powered treasure detection system

### **Phase 2 - Mobile Development 🚧**

- 🚧 React Native or Flutter mobile app
- 🚧 AR integration with camera and location services
- 🚧 Backend API development (Node.js + PostgreSQL)
- 🚧 Real-time push notifications
- 🚧 Location-based treasure hunting

### **Phase 3 - Scale & Launch 🔮**

- 🔮 Multi-merchant campaign collaborations
- 🔮 White-labeling for agencies
- 🔮 Advanced gamification features
- 🔮 Beacon integration for indoor accuracy

## 🤝 Contributing

This project is actively developed by **InvenXen**. For contributions or inquiries, please use the Lovable platform or contact through the repository.

## 📄 License

This project is proprietary software developed by InvenXen.

---

**Made with ❤️ by InvenXen** - Transforming digital experiences through innovative technology solutions.
