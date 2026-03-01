import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CafePage from './pages/CafePage'
import CafeReceiptPage from './pages/CafeReceiptPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/demo-creator" replace />} />
        <Route path="/:creatorSlug" element={<CafePage />} />
        <Route path="/:creatorSlug/receipt" element={<CafeReceiptPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
