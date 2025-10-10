import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Login = () => {
    const navigate = useNavigate()
    const [formdata,setFormData] = useState({
        email:'',
        password:''
    })

    const handleChange = (e)=>{
        setFormData({...formdata,[e.target.name]:e.target.value})
    }

    const handlesubmit = async(e)=>{
        e.preventDefault();
        try {
            const response = await axios.post(`http://localhost:3000/user/login`,formdata)
            console.log(formdata)
            if(response.status===200){
                console.log("login succ")
                navigate('/')
            }
        } catch (error) {
            console.error('error logging in',error.message)
            alert("error logging in")
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: '#f8f9fa' }}>
            <div className="card shadow-lg p-4" style={{ width: '400px', borderRadius: '10px' }}>
                <h2 className="text-center mb-4">Login</h2>
                <form onSubmit={handlesubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input 
                            type="text" 
                            name='email' 
                            id="email"
                            className="form-control" 
                            onChange={handleChange} 
                            placeholder='Enter email' 
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input 
                            type="password" 
                            name='password' 
                            id="password"
                            className="form-control" 
                            onChange={handleChange} 
                            placeholder='Enter password' 
                            required
                        />
                    </div>
                    <button type='submit' className="btn btn-primary w-100 mb-3">Login</button>
                </form>
                <div className="text-center">
                    <p className="mb-0">Don't have an account? <Link to="/signup" className="btn btn-outline-secondary btn-sm ms-2">Signup</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Login
