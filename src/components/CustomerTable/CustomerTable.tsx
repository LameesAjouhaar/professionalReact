import { Link } from 'react-router-dom'
import type { Customer } from '../../types/customer'

type CustomerTableProps = {
  customers: Customer[]
}

export function CustomerTable({
  customers,
}: CustomerTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Email</th>
          <th>Company</th>
          <th>Role</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {customers.map((customer) => (
          <tr key={customer.id}>
            <td>
              {customer.firstName} {customer.lastName}
            </td>

            <td>{customer.email}</td>

            <td>{customer.company.name}</td>

            <td>{customer.company.title}</td>

            <td>
              <Link to={`/customers/${customer.id}`}>
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}