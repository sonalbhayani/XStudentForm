import { useState } from 'react'


function App() {
  const [formData, setFormData] = useState({
    name:"",
    username:"",
    college:"",
    email:"",
    password:"",
    address:"",

  });
  const [error,setError]=useState({});
  const handleChange=(e)=>{
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }
  const vaildateForm=()=>{
    const newErrors={};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    
    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    }else if(formData.username !== formData.username.toLowerCase()){
      newErrors.username = "Username must be lowercase only.";
    }
    if (!formData.college.trim()) {
      newErrors.college = "College is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    }else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    }else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  const handleSubmit=(e)=>{
    e.preventDefault();
     console.log(formData);
    if (vaildateForm()) {
      
      alert("Form submitted successfully!");
      console.log(formData);
    }
  }

  return (
   <div className='bg-gray-400 w-full h-[100vh] flex justify-center place-items-center'>
    <div className='bg-white p-3 rounded w-[20%] place-items-center'>
      <h1 className='font-bold text-3xl text-center'>Student Registration Form</h1>
      <form className='w-full' onSubmit={(e)=>handleSubmit(e)}>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.name}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="username">Username</label>
        <input type="text" name="username" id="username"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.username}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="college">College</label>
        <input type="text" name="college" id="college"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.college}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.email}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.password}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <label htmlFor="address">Address</label>
        <input type="text" name="address" id="address"  
        className='border border-gray-300 p-1 rounded' onChange={(e)=>handleChange(e)}/>
        <span className='text-red-500'>{error.address}</span>
      </div>
      <div className='mt-2 flex flex-col w-full'>
        <button type='submit' className='bg-blue-600 p-2 text-white rounded cursor-pointer hover:bg-blue-900'>Register</button>
      </div>
      </form>
    </div>
   </div>
  )
}

export default App
