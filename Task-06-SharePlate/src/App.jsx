import { BrowserRouter } from 'react-router-dom';
import { RolePreviewProvider } from './context/RolePreviewContext';
import { SharePlateProvider } from './context/SharePlateContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <SharePlateProvider>
        <RolePreviewProvider>
          <AppRoutes />
        </RolePreviewProvider>
      </SharePlateProvider>
    </BrowserRouter>
  );
}

export default App;
