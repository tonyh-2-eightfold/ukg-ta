import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import App from './App.tsx'
import AppNavbar from './components/AppNavbar.tsx'
import DesignSystemPage, { DesignSystemIndex } from './components/DesignSystemPage.tsx'
import DesignSystemButtonsPage from './components/DesignSystemButtonsPage.tsx'
import DesignSystemColorTokensPage from './components/DesignSystemColorTokensPage.tsx'
import DesignSystemTypographyPage from './components/DesignSystemTypographyPage.tsx'
import DesignSystemComponentsPage from './components/DesignSystemComponentsPage.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import './index.css'

function RootLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <AppNavbar onLogoClick={() => navigate('/')} />
      <div className="app-content">
        {children}
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <React.StrictMode>
      <BrowserRouter>
        <RootLayout>
          <Routes>
            <Route path="/design-system" element={<DesignSystemPage />}>
              <Route index element={<DesignSystemIndex />} />
              <Route path="buttons" element={<DesignSystemButtonsPage />} />
              <Route path="colors" element={<DesignSystemColorTokensPage />} />
              <Route path="typography" element={<DesignSystemTypographyPage />} />
              <Route path="components" element={<DesignSystemComponentsPage />} />
            </Route>
            <Route path="/positions/:positionId" element={<App />} />
            <Route path="*" element={<App />} />
          </Routes>
        </RootLayout>
      </BrowserRouter>
    </React.StrictMode>
  </ErrorBoundary>,
)
