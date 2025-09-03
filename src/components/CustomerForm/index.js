import {Component} from 'react';
import './index.css' 


class RegisterForm extends Component{
    render() {
        return (
            <div>
                <div>
                <h1>Register Customer</h1>
                <div className="register-form">
                    <div className="form">
                    <label>FisrName</label>
                    <input  />
                    <label>LastName</label>
                    <input /> 
                    <label>Phone Number</label>
                    <input />  
                    <label>Adress</label> 
                    <input /> 
                    <button>create</button>
                    </div> 
                </div>
                </div>
            </div>
        )
    }
}


export default RegisterForm;

