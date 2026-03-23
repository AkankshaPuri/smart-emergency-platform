import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.type]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5030/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // Save token
            localStorage.setItem('token', data.token);
            window.dispatchEvent(new Event('auth-change'));

            // Decode token to get role
            try {
                const decoded = jwtDecode(data.token);
                console.log("Decoded Token:", decoded); // Debugging

                // ClaimTypes.Role defaults to this URI, but sometimes it's just 'role'
                const roleClaim = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || decoded["role"];

                if (roleClaim === 'ADMIN') {
                    navigate('/admin-dashboard');
                } else if (roleClaim === 'SERVICE_PROVIDER') {
                    navigate('/provider-dashboard');
                } else {
                    navigate('/user-dashboard');
                }
            } catch (decodeError) {
                console.error("Token decoding failed", decodeError);
                navigate('/user-dashboard'); // Fallback
            }

        } catch (err) {
            setError(err.message || "An error occurred during login.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-5 mt-5 d-flex align-items-center min-vh-100 bg-light">
            <Container>
                <Row className="justify-content-center">
                    <Col md={6} lg={5}>
                        <Card className="shadow-lg border-0 rounded-4">
                            <Card.Body className="p-5">
                                <div className="text-center mb-4">
                                    <h2 className="fw-bold text-primary">Welcome Back</h2>
                                    <p className="text-muted">Login to access your services.</p>
                                </div>
                                {error && <Alert variant="danger">{error}</Alert>}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="name@example.com"
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            required
                                        />
                                    </Form.Group>
                                    <div className="d-flex justify-content-between mb-4">
                                        <Form.Check type="checkbox" label="Remember me" />
                                        <a href="#" className="text-decoration-none small">Forgot Password?</a>
                                    </div>
                                    <div className="d-grid mb-3">
                                        <Button variant="primary" type="submit" size="lg" className="rounded-pill" disabled={loading}>
                                            {loading ? 'Logging in...' : 'Log In'}
                                        </Button>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-muted">
                                            Don't have an account? <Link to="/register" className="text-primary fw-bold text-decoration-none">Sign Up</Link>
                                        </p>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
