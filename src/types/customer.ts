export type Customer = {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  image: string
  company: {
    name: string
    title: string
  }
}

export type CustomerResponse = {
  users: Customer[]
  total: number
  skip: number
  limit: number
}