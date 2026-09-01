import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getCustomer } from '../../api/customers'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { Loading } from '../../components/Loading/Loading'
import type { Customer } from '../../types/customer'
import { updateCustomer } from '../../api/customers'
import { CustomerForm } from '../../components/CustomerForm/CustomerForm'

export function CustomerDetails() {
  const { id } = useParams<{ id: string }>()

  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    async function loadCustomer() {
      if (!id) {
        setError('Customer ID is missing.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const data = await getCustomer(id)

        setCustomer(data)
      } catch {
        setError('Unable to load customer.')
      } finally {
        setLoading(false)
      }
    }

    loadCustomer()
  }, [id])

  if (loading) {
    return <Loading />
  }

  if (error || !customer) {
    return (
      <ErrorMessage
        message={error ?? 'Customer not found.'}
      />
    )
  }

  async function handleSave(
  updates: Partial<Customer>,
) {
  if (!customer) {
    return
  }

  const updatedCustomer = await updateCustomer(
    customer.id,
    updates,
  )

  setCustomer({
    ...customer,
    ...updatedCustomer,
  })

  setEditing(false)
}

  return (
  <section>
    <Link to="/customers">← Back to Customers</Link>

    <div className="customer-details">
      {!editing ? (
        <>
          <div className="customer-details-header">
            <img
              src={customer.image}
              alt={`${customer.firstName} ${customer.lastName}`}
            />

            <div>
              <h2>
                {customer.firstName} {customer.lastName}
              </h2>

              <p>{customer.company.title}</p>
            </div>

            <button
              type="button"
              onClick={() => setEditing(true)}
            >
              Edit Customer
            </button>
          </div>

          <div className="customer-details-grid">
            <div>
              <h3>Contact Information</h3>

              <p>
                <strong>Email:</strong> {customer.email}
              </p>

              <p>
                <strong>Phone:</strong> {customer.phone}
              </p>
            </div>

            <div>
              <h3>Company</h3>

              <p>
                <strong>Name:</strong>{' '}
                {customer.company.name}
              </p>

              <p>
                <strong>Role:</strong>{' '}
                {customer.company.title}
              </p>
            </div>
          </div>
        </>
      ) : (
        <CustomerForm
          customer={customer}
          onSave={handleSave}
          onCancel={() => setEditing(false)}
        />
      )}
    </div>
  </section>
)
}