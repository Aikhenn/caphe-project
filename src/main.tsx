import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import MenuPage from './pages/Menu.tsx';
import Layout from './components/layout.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<App />} />
                <Route path="/menu" element={<MenuPage />} />
            </Routes>
          </Layout>
    </BrowserRouter>
  </StrictMode>,
)
