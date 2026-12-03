import { Outlet } from 'react-router-dom'
import { useStore } from '../../hooks/useStore.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import './MainLayout.css'

function MainLayout() {
  const { statusMessage } = useStore()

  return (
    <div className="nova-shell">
      <Header />

      <main className="nova-main">
        <Outlet />
      </main>

      <Footer />

      {statusMessage ? (
        <div className="nova-toast" role="status" aria-live="polite">
          {statusMessage}
        </div>
      ) : null}
    </div>
  )
}

export default MainLayout
