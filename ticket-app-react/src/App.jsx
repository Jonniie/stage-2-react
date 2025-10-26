import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { TicketProvider } from './contexts/TicketContext.jsx';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';
import Dashboard from './pages/Dashboard';
import TicketsPage from './pages/TicketsPage';
import TicketForm from './components/Tickets/TicketForm';

function App() {
  return (
    <AuthProvider>
      <TicketProvider>
        <ToastProvider>
          <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth/login" element={<LoginForm />} />
                <Route path="/auth/signup" element={<SignupForm />} />
                
                {/* Protected Routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/tickets" element={
                  <ProtectedRoute>
                    <TicketsPage />
                  </ProtectedRoute>
                } />
                <Route path="/tickets/new" element={
                  <ProtectedRoute>
                    <TicketForm />
                  </ProtectedRoute>
                } />
                <Route path="/tickets/:id/edit" element={
                  <ProtectedRoute>
                    <TicketForm isEdit={true} />
                  </ProtectedRoute>
                } />
                
                {/* Catch all route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
          </Router>
        </ToastProvider>
      </TicketProvider>
    </AuthProvider>
  );
}

export default App;
