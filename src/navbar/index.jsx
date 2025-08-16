import { NavLink } from 'react-router-dom'
import styles from './styles.module.css'

function Navbar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : undefined)}>
        Home
      </NavLink>

    
      <NavLink to="/blog" className={({ isActive }) => (isActive ? styles.active : undefined)}>
        Blog List
      </NavLink>
    </nav>
  )
}

export default Navbar;