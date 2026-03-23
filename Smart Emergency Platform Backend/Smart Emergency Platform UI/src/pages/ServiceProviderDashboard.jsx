import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const ServiceProviderDashboard = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedJob, setSelectedJob] = React.useState(null);
    const [showDetailsModal, setShowDetailsModal] = React.useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchJobs = async () => {
            try {
                // Fetch ONLY available (unassigned) jobs
                const response = await fetch('http://localhost:5030/api/booking/available', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    const mappedJobs = data.map(booking => ({
                        id: `#${booking.bookingId}`,
                        serviceType: booking.serviceType,
                        location: booking.location || 'N/A',
                        status: booking.status || 'Pending',
                        action: 'Accept', // Only Option for available jobs
                        customerName: booking.user?.fullName || 'Customer',
                        contact: booking.user?.email || 'N/A',
                        notes: booking.notes || 'No notes provided.'
                    }));
                    setJobs(mappedJobs);
                }
            } catch (error) {
                console.error("Error fetching jobs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [navigate]);

    const handleAcceptJob = async (jobId) => {
        // Optimistic update
        const originalJobs = [...jobs];
        setJobs(jobs.map(job => {
            if (job.id === jobId) {
                return { ...job, status: 'Assigned', action: 'View Details' };
            }
            return job;
        }));

        try {
            const token = localStorage.getItem('token');
            const realId = jobId.replace('#', ''); // Extract number from '#123'
            const response = await fetch(`http://localhost:5030/api/booking/${realId}/accept`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to accept job');
            }
            // Success - state already updated optimistically
        } catch (error) {
            console.error("Error accepting job:", error);
            alert("Failed to accept job. Please try again.");
            setJobs(originalJobs); // Revert on error
        }
    };

    const handleCompleteJob = async () => {
        if (!selectedJob) return;
        const jobId = selectedJob.id;

        // Optimistic update
        const originalJobs = [...jobs];
        setJobs(jobs.map(job => {
            if (job.id === jobId) {
                return { ...job, status: 'Resolved', action: 'View Details' };
            }
            return job;
        }));

        try {
            const token = localStorage.getItem('token');
            const realId = jobId.replace('#', '');
            const response = await fetch(`http://localhost:5030/api/booking/${realId}/complete`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to complete job');
            }
            handleCloseModal();
        } catch (error) {
            console.error("Error completing job:", error);
            alert("Failed to complete job.");
            setJobs(originalJobs);
        }
    };

    const handleViewDetails = (job) => {
        setSelectedJob(job);
        setShowDetailsModal(true);
    };

    const handleCloseModal = () => {
        setShowDetailsModal(false);
        setSelectedJob(null);
    };

    return (
        <Container className="py-5 mt-5">
            <Row className="mb-4">
                <Col>
                    <h2 className="mb-4">Service Provider Dashboard</h2>
                    <p className="lead">Manage your assigned jobs and availability.</p>
                </Col>
            </Row>

            <Row className="mb-4">
                <Col md={6} lg={4}>
                    <Card className="bg-success text-white h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>Available Requests</Card.Title>
                            <div className="display-4 fw-bold">{jobs.length}</div>
                            <Card.Text>Jobs open for acceptance</Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <h3 className="mb-3">Available Jobs</h3>
            <Card className="shadow-sm mb-4">
                <Card.Body>
                    {loading ? (
                        <p className="text-center">Loading jobs...</p>
                    ) : jobs.length === 0 ? (
                        <p className="text-center">No jobs found.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Job ID</th>
                                        <th>Service Type</th>
                                        <th>Location</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jobs.map(job => (
                                        <tr key={job.id}>
                                            <td>{job.id}</td>
                                            <td>{job.serviceType}</td>
                                            <td>{job.location}</td>
                                            <td>
                                                <Badge bg={job.status === 'In Progress' ? 'warning' : job.status === 'Completed' ? 'success' : job.status === 'Assigned' ? 'primary' : 'secondary'}>
                                                    {job.status}
                                                </Badge>
                                            </td>
                                            <td>
                                                {job.status === 'Pending' ? (
                                                    <Button size="sm" variant="success" onClick={() => handleAcceptJob(job.id)}>
                                                        Accept
                                                    </Button>
                                                ) : (
                                                    <Button size="sm" variant="outline-primary" onClick={() => handleViewDetails(job)}>
                                                        View Details
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card.Body>
            </Card>

            {/* Job Details Modal */}
            <Modal show={showDetailsModal} onHide={handleCloseModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Job Details: {selectedJob?.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedJob && (
                        <div>
                            <p><strong>Service Type:</strong> {selectedJob.serviceType}</p>
                            <p><strong>Location:</strong> {selectedJob.location}</p>
                            <p><strong>Status:</strong> <Badge bg={selectedJob.status === 'In Progress' ? 'warning' : selectedJob.status === 'Resolved' ? 'success' : 'info'}>{selectedJob.status}</Badge></p>
                            <hr />
                            <h5>Customer Information</h5>
                            <p><strong>Name:</strong> {selectedJob.customerName}</p>
                            <p><strong>Contact:</strong> {selectedJob.contact}</p>
                            <p><strong>Notes:</strong> {selectedJob.notes}</p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseModal}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default ServiceProviderDashboard;
