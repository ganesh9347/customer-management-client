import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CustomerList from './components/CustomerList';
import RegisterForm from './components/CustomerForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <nav>
        <Link to="/">Customers</Link> |{" "}
        <Link to="/add-customer">Add Customer</Link>
      </nav>
      <Routes>
      <Route path="/" element={<CustomerList/>}/>
      <Route path="/add-customer" element={<RegisterForm/>}/>
      </Routes>
      </BrowserRouter>  
    </div>
  );
}

export default App;
