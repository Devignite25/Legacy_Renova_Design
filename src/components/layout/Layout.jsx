import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import './Layout.css'

/**
 * Layout Component
 *
 * Main layout wrapper that includes Header and Footer
 * Uses React Router's Outlet for page content
 */

const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
