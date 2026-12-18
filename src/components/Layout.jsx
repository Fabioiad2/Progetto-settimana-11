import { useState } from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar.jsx'
import FakeNavbar from './FakeNavbar.jsx'
import Player from './Player.jsx'
import './Layout.css'

function Layout() {
  const [showMenu, setShowMenu] = useState(false)
  return (
    <>
      <Sidebar show={showMenu} onHide={() => setShowMenu(false)} />
      <FakeNavbar onMenuClick={() => setShowMenu(true)} />
      <main className="app-main">
        <Outlet />
      </main>
      <Player />
    </>
  )
}

export default Layout
