import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.tsx'
import DesignSystemPage, { DesignSystemIndex } from './components/DesignSystemPage.tsx'
import DesignSystemButtonsPage from './components/DesignSystemButtonsPage.tsx'
import DesignSystemColorTokensPage from './components/DesignSystemColorTokensPage.tsx'
import DesignSystemTypographyPage from './components/DesignSystemTypographyPage.tsx'
import DesignSystemComponentsPage from './components/DesignSystemComponentsPage.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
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
    </BrowserRouter>
  </React.StrictMode>,
)
