import { useState } from 'react'
import Header from './Header'
import Sidebar from './components/sidebar'
import Home from './pages/Home'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />

      {/* 🔥 IMPORTANT WRAPPER */}
      <div className="flex h-[calc(100vh-64px)]">
        
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-[2px_0_8px_rgba(0,0,0,0.05)]">
          <Sidebar />
        </div>

        {/* Home */}
        <Home />

      </div>
    </>
  )
}

export default App
