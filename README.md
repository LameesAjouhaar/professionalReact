# Customer Operations Dashboard

A React application used throughout the **Professional React: Architecture, Testing & Performance** course.

The application represents a customer operations dashboard where users can view customers, manage customer information and monitor transactions.

The codebase starts as a working React application and is progressively improved throughout the course as we explore professional development practices.

---

## About the Project

This project is intentionally designed to grow throughout the course.

Rather than building a new application for every topic, we will continuously revisit the same codebase and improve it as new requirements and engineering challenges are introduced.

Throughout the course we will explore:

- Application architecture
- Project structure
- Component design
- TypeScript
- State and data management
- Testing
- End-to-end testing
- Debugging
- React performance
- Refactoring
- Production practices
- Engineering trade-offs

---

## Application Features

The current application includes:

- Dashboard overview
- Customer listing
- Customer search
- Customer details
- Customer editing
- Transaction listing
- Transaction search
- Transaction status filtering
- API-driven data
- Loading states
- Error handling
- Redux state management

---

## Technology Stack

- React
- TypeScript
- Vite
- React Router
- Redux Toolkit
- React Redux
- ESLint
- DummyJSON API

Testing and additional tooling will be introduced throughout the course.

---

## Project Structure

```text
src/
├── api/
│   ├── customers.ts
│   └── transactions.ts
│
├── components/
│   ├── CustomerForm/
│   ├── CustomerTable/
│   ├── ErrorMessage/
│   ├── Loading/
│   ├── Navigation/
│   └── StatCard/
│
├── pages/
│   ├── Dashboard/
│   ├── Customers/
│   ├── CustomerDetails/
│   └── Transactions/
│
├── store/
│   ├── store.ts
│   └── transactionFilterSlice.ts
│
├── types/
│   ├── customer.ts
│   └── transaction.ts
│
├── App.tsx
├── main.tsx
└── styles.css

```
---


## Getting Started

Before running the project, make sure you have:

- Node.js installed
- npm installed
- Git installed
- A code editor such as VS Code

You can verify your installation with:

- node --version
- npm --version
- git --version
- Clone the repository
- git clone https://github.com/LameesAjouhaar/professionalReact.git

Navigate into the project:

cd customer-operations-dashboard
Install dependencies
npm install
Start the development server
npm run dev

Vite will provide a local URL, typically:

http://localhost:5173

Open the URL in your browser.

Verify the project

Once the application is running, you should be able to:

Open the Dashboard
View customers
Search customers
View customer details
Edit a customer
View transactions
Search transactions
Filter transactions by status
Run the checks

Before making changes to the project, it's useful to verify that the baseline is working:

npm run lint

and:

npm run build

Both should complete successfully.
