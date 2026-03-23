import React from 'react';
import { Container, Carousel, Card, Row, Col } from 'react-bootstrap';

const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Regular Commuter",
        text: "I was stuck in the middle of nowhere with a flat tyre at 11 PM. The team arrived within 20 minutes and fixed it incredibly fast. Lifesavers!",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "EV Owner",
        text: "Great to see a service that understands EV needs. My bike ran out of charge, and their emergency charging support got me home safely.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Emily Davis",
        role: "Road Trip Enthusiast",
        text: "Engine started overheating on the highway. Using the app was so easy, and the mechanic was very professional and knowledgeable.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
    }
];

const Testimonials = () => {
    return (
        <section className="py-5 bg-white">
            <Container>
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Trusted by Thousands</h2>
                    <p className="text-muted">See what our customers have to say about our emergency services.</p>
                </div>

                <Row className="justify-content-center">
                    <Col lg={8}>
                        <Carousel indicators={true} controls={false} interval={5000} className="pb-5">
                            {testimonials.map((item) => (
                                <Carousel.Item key={item.id}>
                                    <Card className="text-center border-0 p-4">
                                        <div className="d-flex justify-content-center mb-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="rounded-circle shadow-sm object-fit-cover"
                                                width="100"
                                                height="100"
                                            />
                                        </div>
                                        <Card.Body>
                                            <Card.Text className="fs-5 fst-italic mb-4 text-dark position-relative">
                                                <i className="bi bi-quote fs-1 text-primary opacity-25 position-absolute top-0 start-0 translate-middle"></i>
                                                "{item.text}"
                                            </Card.Text>
                                            <h5 className="fw-bold mb-1">{item.name}</h5>
                                            <small className="text-muted">{item.role}</small>
                                        </Card.Body>
                                    </Card>
                                </Carousel.Item>
                            ))}
                        </Carousel>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Testimonials;
