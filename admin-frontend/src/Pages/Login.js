import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'
import axios from 'axios'
import { ToastContainer } from 'react-toastify'

const Form = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields.')
      return
    }
console.log("asdfasdfasdfasdf")
    // Mock API call
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        email,
        password,
      })

      // Simulate token generation
      const token = 'dummy-token'
      setSuccess('Login successful! Token: ' + token)
    } catch (error) {
      setError('Login failed. Please try again.')
    }
  }

  return (
    <>
      <ToastContainer />
      <Container>
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col md={6} className="d-none d-md-block">
            <img
              src="https://via.placeholder.com/500"
              alt="Login Illustration"
              className="img-fluid"
            />
          </Col>
          <Col md={6}>
            <Form onSubmit={handleLogin}>
              <h2 className="mb-4">Login</h2>
              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}
              <Form.Group controlId="formEmail" className="mb-3">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group controlId="formPassword" className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Button variant="primary" type="submit">
                Login
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default LoginForm
