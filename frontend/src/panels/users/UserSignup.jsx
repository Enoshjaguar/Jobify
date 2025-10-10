import React, { useState } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useNavigate, Link } from 'react-router-dom'

const UserSignup = () => {
    const navigate = useNavigate()
    const [formdata,setFormData] = useState({
        fullname:'',
        email:'',
        mobile:'',
        careerLevel:'',
        password:'',
        confirmpassword:''
    })

    const handleChange = (e)=>{
        setFormData({...formdata,[e.target.name]:e.target.value})
    }

    const handlesubmit = async(e)=>{
        e.preventDefault();
        if(formdata.password !== formdata.confirmpassword){
            alert("Passwords do not match");
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(formdata.email)) {
                alert("Enter a valid email");
                return;
            }
            const mobilePattern = /^[0-9]{10}$/;
            if (!mobilePattern.test(formdata.mobile)) {
                alert("Enter a valid 10-digit mobile number");
                return;
            }
            return;
        }
        try {
            const response = await axios.post(`http://localhost:3000/user/signup`,formdata)
            console.log(response)
            if(response.status===200){
                alert("signup successfull")
                navigate('/login')
            }
        } catch (error) {
            if(error.response.status===400){
                alert("user already exists please login")
            }
            console.error("error signup user",error)
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg">
                        <div className="card-header bg-primary text-white text-center">
                            <h2>User Signup</h2>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handlesubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Full Name</label>
                                    <input 
                                        type="text" 
                                        name='fullname' 
                                        onChange={handleChange} 
                                        placeholder='Enter full name'
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input 
                                        type="email" 
                                        name='email' 
                                        onChange={handleChange} 
                                        placeholder='Enter email'
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Mobile</label>
                                    <input 
                                        type="text" 
                                        name='mobile' 
                                        onChange={handleChange} 
                                        placeholder='Enter mobile'
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Career Level</label>
                                    <select 
                                        name="careerLevel" 
                                        onChange={handleChange} 
                                        className="form-select"
                                    >
                                        <option value="">Select your career level</option>
                                        <option value="student">Student</option>
                                        <option value="fresher">Fresher</option>
                                        <option value="experienced">Experienced</option>
                                        <option value="recruiter">Recruiter</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input 
                                        type="password" 
                                        name='password' 
                                        onChange={handleChange} 
                                        placeholder='Enter password'
                                        className="form-control"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Confirm Password</label>
                                    <input 
                                        type="password" 
                                        name='confirmpassword' 
                                        onChange={handleChange} 
                                        placeholder='Confirm password'
                                        className="form-control"
                                    />
                                </div>
                                <button 
                                    
                                    className="btn btn-primary w-100"
                                >
                                    Signup
                                </button>
                            </form>
                            <div className="text-center">
                    <p className="mb-0">Already have an account? <Link to="/login" className="btn btn-outline-secondary btn-sm ms-2">Login</Link></p>
                </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserSignup
