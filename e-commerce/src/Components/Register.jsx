import React, { useState } from 'react'

const Register = () => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [phone,setPhone] = useState("")
    const [fullName,setFullName] = useState("")

    const handleRegister = (e) =>{
        e.preventDefault();
        console.log("Email =====>", email);
        console.log("Password =====>", password);
        console.log("Phone =====>", phone);
        console.log("Full Name =====>", fullName);

    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <form className="col-6 mx-auto mt-5 p-4" onSubmit={handleRegister}>
                        <h1 className="text-center mb-4">Register Page</h1>
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input 
                            onChange={(e)=>  setFullName(e.target.value)} type="text" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Phone Number</label>
                            <input onChange={(e)=> setPhone(e.target.value)} type="tel" pattern='[0-9]{10}' className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input onChange={(e)=>  setEmail(e.target.value)} type="email" className="form-control" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input onChange={(e)=>  setPassword(e.target.value)} type="password" className="form-control" required />
                        </div>
                        <button type="submit" className="btn-solid theme-primary">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Register