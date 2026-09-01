import { NavLink } from 'react-router-dom'

export function Navigation() {
  return (
    <nav>
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/customers">Customers</NavLink>
      <NavLink to="/transactions">Transactions</NavLink>
    </nav>
  )
}