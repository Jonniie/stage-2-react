# TicketApp - React Implementation

A modern, responsive ticket management system built with React, JavaScript, and Tailwind CSS. This application provides a complete CRUD interface for managing tickets with authentication, dashboard analytics, and a beautiful user interface following Vercel's design system.

## 🚀 Features

### Core Functionality
- **Landing Page**: Beautiful hero section with wavy background and decorative elements
- **Authentication**: Secure login/signup with localStorage simulation
- **Dashboard**: Statistics overview with ticket metrics and quick actions
- **Ticket Management**: Full CRUD operations with real-time validation
- **Responsive Design**: Mobile-first approach with tablet and desktop adaptations

### Technical Features
- **React Router**: Client-side routing with protected routes
- **Context API**: State management for authentication and tickets
- **Form Validation**: Real-time validation with error handling
- **Local Storage**: Persistent data storage and session management
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation

## 🛠️ Tech Stack

- **Frontend**: React 18 + JavaScript
- **Styling**: Tailwind CSS with custom design system
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Font**: Inter (Google Fonts)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ticket-app-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔐 Authentication


### Authentication Flow
1. Users can sign up with a new account
2. Authentication is simulated using localStorage with key `ticketapp_session`
3. Protected routes automatically redirect to login if not authenticated
4. Session expires after 24 hours

## 📱 Pages & Routes

### Public Routes
- `/` - Landing page with hero section and features
- `/auth/login` - Login form with validation
- `/auth/signup` - Registration form with validation

### Protected Routes (Requires Authentication)
- `/dashboard` - Statistics overview and quick actions
- `/tickets` - Ticket listing with search and filters
- `/tickets/new` - Create new ticket form
- `/tickets/:id/edit` - Edit existing ticket

## 🎨 Design System

### Color Palette
- **Primary**: Black (#000000)
- **Secondary**: White (#ffffff)
- **Status Colors**:
  - Open: Green (#10b981)
  - In Progress: Amber (#f59e0b)
  - Closed: Gray (#6b7280)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Layout
- **Max Width**: 1440px (centered)
- **Responsive Breakpoints**: Mobile, Tablet, Desktop
- **Grid System**: CSS Grid and Flexbox

## 🧩 Components Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.jsx
│   │   └── SignupForm.jsx
│   ├── Dashboard/
│   │   └── StatsCard.jsx
│   ├── Layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Container.jsx
│   ├── Landing/
│   │   ├── Hero.jsx
│   │   └── Features.jsx
│   ├── Tickets/
│   │   ├── TicketCard.jsx
│   │   └── TicketForm.jsx
│   ├── ProtectedRoute.jsx
│   └── Toast.jsx
├── contexts/
│   ├── AuthContext.jsx
│   └── TicketContext.jsx
├── pages/
│   ├── LandingPage.jsx
│   ├── Dashboard.jsx
│   └── TicketsPage.jsx
└── App.jsx
```

## 🔧 State Management

### Authentication Context
- User session management
- Login/logout functionality
- Protected route authentication
- Session persistence

### Ticket Context
- CRUD operations for tickets
- Local storage persistence
- Real-time statistics
- Error handling

## 📊 Data Validation

### Ticket Validation Rules
- **Title**: Required field
- **Status**: Must be one of: `open`, `in_progress`, `closed`
- **Description**: Optional, max 1000 characters
- **Priority**: Optional, values: `low`, `medium`, `high`

### Form Validation
- Real-time validation feedback
- Inline error messages
- Toast notifications for success/error states
- Accessibility-compliant error handling

## 🎯 Key Features Implementation

### Landing Page
- Wavy SVG background with CSS clip-path
- Decorative circles with opacity effects
- Responsive hero section
- Feature showcase cards
- Call-to-action buttons

### Dashboard
- Statistics cards with trend indicators
- Recent activity feed
- Quick action buttons
- Responsive grid layout

### Ticket Management
- Grid and list view modes
- Search and filter functionality
- Status-based color coding
- CRUD operations with confirmation
- Real-time updates

## 🔒 Security Features

- Protected routes with authentication checks
- Session token validation
- Automatic logout on session expiry
- Input sanitization and validation
- XSS protection through React's built-in escaping

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (stacked layout)
- **Tablet**: 768px - 1024px (2-column grid)
- **Desktop**: > 1024px (3-column grid)

### Mobile Features
- Collapsible navigation menu
- Touch-friendly buttons
- Optimized form layouts
- Swipe gestures support

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Color contrast compliance (WCAG AA)
- Screen reader compatibility

## 🚀 Performance Optimizations

- Code splitting with React.lazy
- Memoized components
- Efficient re-renders
- Optimized bundle size
- Lazy loading for images

## 🧪 Testing

### Manual Testing Checklist
- [ ] Authentication flow (login/signup/logout)
- [ ] Protected route access
- [ ] Ticket CRUD operations
- [ ] Form validation
- [ ] Responsive design
- [ ] Accessibility features

## 🐛 Known Issues

- None currently identified

## 🔄 Future Enhancements

- Real-time notifications
- File attachments
- User roles and permissions
- Advanced filtering options
- Export functionality
- Dark mode support

## 📄 License

This project is part of the HNG Frontend Stage 2 challenge.

## 🤝 Contributing

This is a challenge submission. For questions or feedback, please contact the development team.

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies.**