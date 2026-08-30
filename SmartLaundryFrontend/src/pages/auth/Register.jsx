import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { register } from "../../services/authService";
import "../../styles/auth.css";

function Register(){

    const navigate=useNavigate();

    const [form,setForm]=useState({
        name:"",
        email:"",
        phone:"",
        password:"",
        role:"USER"
    });

    function handleChange(e){

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });

    }

    function handleSubmit(e){

        e.preventDefault();

        register(form)

        .then(()=>{

            toast.success("Registration Successful");

            navigate("/");

        })

        .catch(()=>{

            toast.error("Registration Failed");

        });

    }

    return(

        <div className="auth-container">

            <div className="auth-card">

                <h1>Create Account</h1>

                <p>Register to continue</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Name</label>
                        <input name="name" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input name="phone" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" onChange={handleChange} required />
                    </div>

                    <button className="auth-btn">

                        Register

                    </button>

                </form>

                <div className="auth-footer">

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;