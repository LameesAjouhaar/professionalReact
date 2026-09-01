import { useEffect, useState } from 'react'
import { getCustomers } from '../../api/customers'
import { getTransactions } from '../../api/transactions'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { Loading } from '../../components/Loading/Loading'
import { StatCard } from '../../components/StatCard/StatCard'
import type { Customer } from '../../types/customer'
import type { Transaction } from '../../types/transactions'

export function Dashboard() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>(
    [],
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true)
        setError(null)

        const [customerData, transactionData] =
          await Promise.all([
            getCustomers(),
            getTransactions(),
          ])

        setCustomers(customerData.users)
        setTransactions(transactionData)
      } catch {
        setError('Unable to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  const completedTransactions = transactions.filter(
    (transaction) => transaction.status === 'Completed',
  ).length

  const pendingTransactions = transactions.filter(
    (transaction) => transaction.status === 'Pending',
  ).length

  const totalTransactionValue = transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  )

  const recentTransactions = transactions.slice(0, 5)

  return (
    <section>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>Overview of customer operations.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Customers"
          value={customers.length}
        />

        <StatCard
          label="Transactions"
          value={transactions.length}
        />

        <StatCard
          label="Completed"
          value={completedTransactions}
        />

        <StatCard
          label="Pending"
          value={pendingTransactions}
        />

        <StatCard
          label="Transaction Value"
          value={`$${totalTransactionValue.toFixed(2)}`}
        />
      </div>

      <div className="dashboard-section">
        <h3>Recent Transactions</h3>

        <table>
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentTransactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.description}</td>
                <td>
                  Customer #{transaction.customerId}
                </td>
                <td>
                  ${transaction.amount.toFixed(2)}
                </td>
                <td>{transaction.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}