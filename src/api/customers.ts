import type {
  Customer,
  CustomerResponse,
} from '../types/customer'

const API_URL = 'https://dummyjson.com'

export async function getCustomers(): Promise<CustomerResponse> {
  const response = await fetch(`${API_URL}/users?limit=30`)

  if (!response.ok) {
    throw new Error('Unable to load customers')
  }

  return response.json()
}

export async function getCustomer(id: string): Promise<Customer> {
  const response = await fetch(`${API_URL}/users/${id}`)

  if (!response.ok) {
    throw new Error('Unable to load customer')
  }

  return response.json()
}

export async function updateCustomer(
  id: number,
  customer: Partial<Customer>,
): Promise<Customer> {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  })

  if (!response.ok) {
    throw new Error('Unable to update customer')
  }

  return response.json()
}