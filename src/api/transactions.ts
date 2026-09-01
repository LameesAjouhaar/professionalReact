import type { Transaction } from '../types/transactions'

const transactions: Transaction[] = [
  {
    id: 1001,
    customerId: 1,
    amount: 1250.5,
    status: 'Completed',
    date: '2026-08-28',
    description: 'Subscription payment',
  },
  {
    id: 1002,
    customerId: 2,
    amount: 845.0,
    status: 'Pending',
    date: '2026-08-29',
    description: 'Account payment',
  },
  {
    id: 1003,
    customerId: 3,
    amount: 2300.75,
    status: 'Completed',
    date: '2026-08-29',
    description: 'Subscription payment',
  },
  {
    id: 1004,
    customerId: 4,
    amount: 450.0,
    status: 'Failed',
    date: '2026-08-30',
    description: 'Account payment',
  },
  {
    id: 1005,
    customerId: 5,
    amount: 1799.99,
    status: 'Completed',
    date: '2026-08-30',
    description: 'Subscription payment',
  },
]

export async function getTransactions(): Promise<Transaction[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  return transactions
}