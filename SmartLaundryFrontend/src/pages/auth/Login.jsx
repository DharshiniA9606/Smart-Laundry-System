import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../../services/authService";
import "../../styles/auth.css";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email:"",
        password:""
    });

    function handleChange(e){
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    }

    function handleSubmit(e){

        e.preventDefault();

        login(form)

        .then((res)=>{

            const user=res.data;

            localStorage.setItem("userId",user.id);
            localStorage.setItem("userName",user.name);
            localStorage.setItem("role",user.role);

            toast.success("Login Successful");

            if(user.role==="ADMIN"){
                navigate("/admin/dashboard");
            }else{
                navigate("/user/dashboard");
            }

        })

        .catch(()=>{

            toast.error("Invalid Email or Password");

        });

    }

    return(

        <div className="auth-container">

            <div className="auth-card">

                <h1>Smart Laundry</h1>

                <p>Welcome Back</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button className="auth-btn">

                        Login

                    </button>

                </form>

                <div className="auth-footer">

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Login;