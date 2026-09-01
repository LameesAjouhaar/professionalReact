import { useEffect, useState } from 'react'
import { getCustomers } from '../../api/customers'
import { CustomerTable } from '../../components/CustomerTable/CustomerTable'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { Loading } from '../../components/Loading/Loading'
import type { Customer } from '../../types/customer'

export function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadCustomers() {
      try {
        setLoading(true)

        const response = await getCustomers()

        setCustomers(response.users)
      } catch {
        setError('Unable to load customers.')
      } finally {
        setLoading(false)
      }
    }

    loadCustomers()
  }, [])

  const filteredCustomers = customers.filter((customer) => {
    const name = `${customer.firstName} ${customer.lastName}`

    return name
      .toLowerCase()
      .includes(search.toLowerCase())
  })

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>Customers</h2>
          <p>Manage and view customer information.</p>
        </div>

        <input
          type="search"
          placeholder="Search customers..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search customers"
        />
      </div>

      <CustomerTable customers={filteredCustomers} />
    </section>
  )
}