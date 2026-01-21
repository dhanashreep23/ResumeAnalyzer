import React, { useEffect, useState } from 'react'
import { getAllUsers } from '../Service/UserService';
import {
  Alert,
  Col,
  Container,
  Row,
  Table,
} from "react-bootstrap";

export function Users() {
    const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
}

    useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container className=" mt-4" >
      <Row>
        <Col lg={8} style={{maxWidth:"860px",alignContent:"center", marginLeft:"auto", marginRight:"auto"}}>
          <Alert variant="success" className=" text-center">
            View all the users here
          </Alert>
        </Col>
      </Row>
      {users.length === 0 ? (
        <h3>
          <Alert variant="warning" className="text-center">
            No users found
          </Alert>{" "}
        </h3>
      ) : (
        <Table
          bordered
          hover
          responsive
          className="mt-3 text-center align-middle"

          style={{maxWidth:"860px",alignContent:"center", marginLeft:"auto", marginRight:"auto"}}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.score}%</td>
                  
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
      
    </Container>
  );
}
