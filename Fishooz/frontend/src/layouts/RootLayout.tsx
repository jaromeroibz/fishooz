import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import { Notification } from '../components/ui/Notification'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui/Button'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'

const publicNavLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
] as const

const privateNavLinks = [{ to: '/dashboard', label: 'Dashboard' }] as const

function Navigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const linkBase =
    'text-card-foreground hover:text-primary hover:bg-accent/20 px-3 py-2 rounded-md text-sm font-medium transition-colors'
  const activeLink = 'text-primary font-semibold underline underline-offset-4'

  const handleLogout = () => {
    logout()
    navigate('/login')
    setMobileMenuOpen(false)
  }

  return (
    <nav className="bg-card text-card-foreground shadow-sm transition-colors sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-between h-14 sm:h-16 items-center">
          <div className="flex items-center space-x-4 sm:space-x-8">
            <Link to="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
              <img 
                src="https://res.cloudinary.com/doow0mhrm/image/upload/v1766173536/Fishooz_Logo_mxcwuy.png" 
                alt="Fishooz Logo" 
                className="h-8 sm:h-10 w-auto"
              />
            </Link>
            <div className="hidden md:flex space-x-6">
              {publicNavLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={location.pathname === to ? `${linkBase} ${activeLink}` : linkBase}
                >
                  {label}
                </Link>
              ))}
              {isAuthenticated &&
                privateNavLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={location.pathname === to ? `${linkBase} ${activeLink}` : linkBase}
                  >
                    {label}
                  </Link>
                ))}
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button
              variant="ghost"
              className="text-card-foreground hover:text-primary hover:bg-accent/20 p-2"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            <Button
              variant="ghost"
              className="text-card-foreground hover:text-primary hover:bg-accent/20 p-2"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-4 sm:w-5 sm:h-5" />
            </Button>
            <div className="hidden sm:block">
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="text-card-foreground hover:text-primary hover:bg-accent/20 text-sm"
                >
                  Logout
                </Button>
              ) : (
                <Link
                  to="/login"
                  className={location.pathname === '/login' ? `${linkBase} ${activeLink}` : linkBase}
                >
                  Login
                </Link>
              )}
            </div>
            <Button
              variant="ghost"
              className="md:hidden text-card-foreground hover:text-primary hover:bg-accent/20 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card">
            <div className="px-4 py-4 space-y-2">
              {publicNavLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block ${location.pathname === to ? `${linkBase} ${activeLink}` : linkBase}`}
                >
                  {label}
                </Link>
              ))}
              {isAuthenticated &&
                privateNavLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block ${location.pathname === to ? `${linkBase} ${activeLink}` : linkBase}`}
                  >
                    {label}
                  </Link>
                ))}
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full text-left text-card-foreground hover:text-primary hover:bg-accent/20 text-sm"
                >
                  Logout
                </Button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block ${location.pathname === '/login' ? `${linkBase} ${activeLink}` : linkBase}`}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default function RootLayout() {
  const currentYear = new Date().getFullYear()

  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="bg-card text-card-foreground shadow-sm transition-colors mt-auto border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Fishooz</h3>
                <p className="text-muted-foreground text-sm">
                  #showmeyourfish
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Account</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
                  </li>
                  <li>
                    <Link to="/register" className="hover:text-primary transition-colors">Register</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="hover:text-primary transition-colors cursor-pointer">Contact Us</li>
                  <li className="hover:text-primary transition-colors cursor-pointer">FAQ</li>
                  <li className="hover:text-primary transition-colors cursor-pointer">Shipping Info</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-6">
              <p className="text-center text-muted-foreground text-sm">
                © {currentYear} Fishooz. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
        <Notification />
      </div>
    </AppProvider>
  )
}
