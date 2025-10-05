import React from 'react'
import './UpdateUser.css'
import { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

function UpdateUser() {
   
  const {id}=useParams();
  const navigate=useNavigate();

    const [formData,setFormData]=useState({
     name:"",
    email:"",
    phone:"",
    department:""
    });

    const handleChange=(e)=>{
const {name,value}=e.target;
setFormData({
    ...formData,
    [name]:value,
})
}

useEffect(()=>{
  const fetchEmployee=async()=>{
    try{
      const fetchEmployee=await fetch(`http://localhost:8080/api/employee/${id}`);
      const data=await response.json();
      setFormData(data);
    }catch(error){
      console.error("Error fetching employee:",error.message);
    }
  }
  fetchEmployee();
},[id])

const handleSubmit=async(e)=>{
e.preventDefault();
try{
  const response=await fetch(`http://localhost:8080/api/employee/${id}`,{
    method:"PATCH",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify(formData),

  })
  const data=await response.json();
  console.log("Employee updated successfully:",data);
  navigate(`/`);
} catch(error){
  console.error("Error updating employee:",error.message);
}
}

  return (
    <div className='centered-form'>
      <h1>Edit Employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formBasicName'>
          <Form.Control
            type='text'
            name='name'
            placeholder='Enter Name'
            value={formData.name}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId='formBasicName'>
          <Form.Control
            type='email'
            name='email'
            placeholder='Enter Email'
            value={formData.email}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId='formBasicName'>
            <Form.Control
            type='text'
            name='phone'
            placeholder='Enter Phone'
            value={formData.phone}
            onChange={handleChange}
            />
        </Form.Group>

        <Form.Group controlId='formBasicName'>
            <Form.Control
            type='text'
            name='department'
            placeholder='Enter Department'
            value={formData.department}
            onChange={handleChange}
            />
         </Form.Group>

         <Button variant='primary' type='submit' className='w-100'>
          Edit Employee
          </Button>
      </Form>
    </div>
  )
}

export default UpdateUser
