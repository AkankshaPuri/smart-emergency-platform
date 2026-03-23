import React from 'react';
import { Container, Row, Col, Button, Ratio } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const VideoSection = () => {
    return (
        <section className="py-5 bg-dark text-white position-relative overflow-hidden">
            <Container className="position-relative z-2">
                <Row className="align-items-center gy-5">
                    <Col lg={6}>
                        <div className="pe-lg-4">
                            <h2 className="display-6 fw-bold mb-4">See How It Works</h2>
                            <p className="lead text-secondary mb-4">
                                Our technology connects you with the nearest specialized mechanic instantly.
                                Watch the video to see our seamless booking and emergency response process in action.
                            </p>
                            <ul className="list-unstyled mb-4">
                                <li className="mb-3 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-success me-3 fs-5"></i>
                                    <span>Instant location tracking</span>
                                </li>
                                <li className="mb-3 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-success me-3 fs-5"></i>
                                    <span>Live mechanic updates</span>
                                </li>
                                <li className="mb-3 d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-success me-3 fs-5"></i>
                                    <span>Secure automated payments</span>
                                </li>
                            </ul>
                            <Button as={Link} to="/register" variant="primary" size="lg" className="rounded-pill px-4">
                                Join Now
                            </Button>
                        </div>
                    </Col>
                    <Col lg={6}>
                        <div className="rounded-4 overflow-hidden shadow-lg border border-secondary p-1 bg-secondary bg-opacity-25">
                            <Ratio aspectRatio="16x9">
                                <iframe
                                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?mute=1"
                                    title="How it works"
                                    allowFullScreen
                                    className="rounded-3"
                                ></iframe>
                            </Ratio>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default VideoSection;
