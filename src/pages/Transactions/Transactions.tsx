import { useEffect, useState } from 'react'
import { getTransactions } from '../../api/transactions'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { Loading } from '../../components/Loading/Loading'
import type { Transaction } from '../../types/transactions'
import { getCustomers } from '../../api/customers'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import {
  setSearch,
  setStatus,
} from '../../store/transactionFilterSlice'

export function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
 const dispatch = useDispatch()
const { search, status } = useSelector(
  (state: RootState) => state.transactionFilter,
)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [customerNames, setCustomerNames] = useState<Record<number, string>>({})

  useEffect(() => {
  async function loadData() {
    try {
      setLoading(true)
      setError(null)

      const [transactionData, customerData] =
        await Promise.all([
          getTransactions(),
          getCustomers(),
        ])

      setTransactions(transactionData)

      const names: Record<number, string> = {}

      customerData.users.forEach((customer) => {
        names[customer.id] =
          `${customer.firstName} ${customer.lastName}`
      })

      setCustomerNames(names)
    } catch {
      setError('Unable to load transaction data.')
    } finally {
      setLoading(false)
    }
  }

  loadData()
}, [])


  const filteredTransactions = transactions.filter(
    (transaction) => {
      const matchesSearch =
        transaction.description
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        transaction.customerId.toString().includes(search)

      const matchesStatus =
        status === 'All' ||
        transaction.status === status

      return matchesSearch && matchesStatus
    },
  )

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
          <h2>Transactions</h2>
          <p>
            Monitor customer transactions and payment activity.
          </p>
        </div>

        <div className="filters">
         <input
            type="search"
            placeholder="Search transactions..."
            value={search}
            onChange={(event) =>
              dispatch(setSearch(event.target.value))
            }
            aria-label="Search transactions"
          />

         <select
              value={status}
              onChange={(event) =>
                dispatch(setStatus(event.target.value))
              }
              aria-label="Filter transactions by status"
            >
            <option value="All">All statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Transaction</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.description}</td>

              <td>
                {customerNames[transaction.customerId] ??
                  `Customer #${transaction.customerId}`}
              </td>

              <td>
                ${transaction.amount.toFixed(2)}
              </td>

              <td>{transaction.date}</td>

              <td>
                <span className="status">
                  {transaction.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredTransactions.length === 0 && (
        <p>No transactions found.</p>
      )}
    </section>
  )
}