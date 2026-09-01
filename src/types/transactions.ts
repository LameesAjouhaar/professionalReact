export type TransactionStatus =
  | 'Completed'
  | 'Pending'
  | 'Failed'

export type Transaction = {
  id: number
  customerId: number
  amount: number
  status: TransactionStatus
  date: string
  description: string
}