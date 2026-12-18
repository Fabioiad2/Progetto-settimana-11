import { useState } from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import Sidebar from './Sidebar.jsx'
import FakeNavbar from './FakeNavbar.jsx'
import Player from './Player.jsx'
import './Layout.css'

function Layout() {
  const [showMenu, setShowMenu] = useState(false)
  const hasSong = useSelector((s) => Boolean(s.player.queue[s.player.index]))
  return (
    <>
      <Sidebar show={showMenu} onHide={() => setShowMenu(false)} />
      <FakeNavbar onMenuClick={() => setShowMenu(true)} />
      <main className={`app-main${hasSong ? ' has-player' : ''}`}>
        <Outlet />
      </main>
      {hasSong && <Player />}
    </>
  )
}

export default Layout
