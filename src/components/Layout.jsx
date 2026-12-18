import { Outlet } from 'react-router'
import Sidebar from './Sidebar.jsx'
import FakeNavbar from './FakeNavbar.jsx'
import Player from './Player.jsx'

function Layout() {
  return (
    <>
      <FakeNavbar />
      <Sidebar />
      <main>
        <Outlet />
      </main>
      <Player />
    </>
  )
}

export default Layout