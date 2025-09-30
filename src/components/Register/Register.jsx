
import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../context/AuthContext';


const Register = () => {
    const handleRegister = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(name,email,password);
        createUser(email,password)
        .then(result =>{
         console.log(result.user) ;
         e.target.email.value = " ";
         e.target.name.value = " ";
         e.target.password.value = " ";
        })
        .catch(error =>{
          console.log(error.message)
        })
    }
    const {createUser} = use(AuthContext);
    
    return (
        <div>
            <h2 className='text-2xl font-semibold text-center'>Please Register Here</h2>
          <div className="hero  ">
            
  <div className="hero-content flex-col lg:flex-row-reverse">
   
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input" placeholder="Name" name='name' />
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name='email' />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" name='password' />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p className='text-xs'>Already Have An Account? Please <Link to={"/login"} className='underline'>Login</Link> Here</p>
        </fieldset>
        </form>
      </div>
    </div>
  </div>
</div> 
        </div>
    );
};

export default Register;