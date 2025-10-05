import React, { useEffect, useState } from 'react';
import { Col, Container, Row, Button } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [employees, setEmployees]=useState([]);
  const navigate=useNavigate();
  useEffect(()=>{
    const fetchEmployees=async()=>{
      try{
        const response=await fetch("http://localhost:8080/api/employees");
        const data=await response.json();
        setEmployees(data);
      }
      catch(error){
       console.error("Error fetching employees:",error.message);
      }
    }
    fetchEmployees();
  },[])
  
  const handleDelete=async(Id)=>{
    try{
      const response=await fetch(`http://localhost:8080/api/delete/${Id}`,{
        method:'DELETE',
    })
    if(response.ok){
      setEmployees((prevEmployees)=>prevEmployees.filter((employee)=>employee.id!==Id));

    }
    console.log(`Employee with ID ${Id} deleted successfully`);
    }catch(error){
      console.error("Error deleting employee:",error.message);
    }

  }

  const handleUpdate=(Id)=>{
    navigate(`/employee/${Id}`);
  }
  return (
    <>
   <Container className='mt-5'>
     <Row>
      <Col>
      <h1 className='text-center'>Employees</h1>
       <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead> 
         <tbody>
        {employees.map((employee)=>(
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.email}</td>
            <td>{employee.phone}</td>
            <td>{employee.department}</td>
            <td>
              <Button variant='outline-secondary' onClick={()=>handleUpdate(employee.id)}>Update</Button>
              <Button variant='outline-danger' onClick={()=>handleDelete(employee.id)}>Delete</Button>
            </td>
          </tr>
        ))}
          </tbody>
        </Table>
      </Col>
     </Row>
    </Container>
    </>
  )
}

export default Dashboard
