import { AppRoutes } from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { NavigationBar } from './components/NavigationBar'
import { Footer } from './components/Footer'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app-shell">
          <NavigationBar />
          <main className="app-content">
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
