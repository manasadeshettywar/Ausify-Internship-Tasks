import { StoreProvider } from './context/StoreContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  )
}

export default App
