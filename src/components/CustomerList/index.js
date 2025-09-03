import {Component} from "react";
import './index.css';

class CustomerList extends Component{

    render() {
        return (
            <div className="main-container">
                <div className="search-container">
                <h1>Customers List</h1>
                <input placeholder="enter firstname" className="search-box" type="search" />
                </div>
                <div className="customer-container">
                <div className="heading">
                    <h1 className="customer-heading">firstname</h1>
                    <h1 className="customer-heading">Lastname</h1>
                    <h1 className="customer-heading">phonenumber</h1>
                    <h1 className="customer-heading">Adresses</h1>
                </div>
                <li className="heading">
                    <p className="customer">polu</p>
                    <p className="customer">ganesh</p>
                    <p className="customer">9347573627</p>
                    <p className="customer">View Adresses</p>
                </li>
                </div>
            </div>
        )
    }
};

export default CustomerList;




























/* import { useEffect , useState } from "react";
import "./index.css"

const CustomerList = () => {
    const [customers,setCustomers] = useState([]);



    const getcustomers = async () => {
        try {
      const response = await fetch("http://localhost:3000/customers/");
      const data = await response.json();
      console.log(data);
      setCustomers(data); // store data in state
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  }; 



    useEffect(() => {
        getcustomers()
    }, []); 


    return (
        <div className="main-container">
            <div>
                <h1>All Customers</h1>
                <div>
                    <
                </div>
            </div>
        </div>
    )
}

export default CustomerList;  
*/