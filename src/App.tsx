import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation/Navigation'
import { Dashboard } from './pages/Dashboard/Dashboard'
import { Customers } from './pages/Customers/Customers'
import { CustomerDetails } from './pages/CustomerDetails/CustomerDetails'
import { Transactions } from './pages/Transactions/Transactions'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header>
          <h1>Customer Operations</h1>
          <Navigation />
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route
              path="/customers/:id"
              element={<CustomerDetails />}
            />
            <Route
              path="/transactions"
              element={<Transactions />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App