import React, { useState } from 'react'

const Login = () => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleLogin = (e) =>{
        e.preventDefault();
        console.log("Email =====>", email);
        console.log("Password =====>", password);
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <form className="col-6 mx-auto mt-5 p-4" onSubmit={handleLogin}>
                        <h1 className="text-center mb-4">Login Page</h1>
                        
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

export default Login