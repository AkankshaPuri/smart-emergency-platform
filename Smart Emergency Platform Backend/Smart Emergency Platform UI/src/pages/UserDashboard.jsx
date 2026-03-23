import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Table, Alert } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';

const UserDashboard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Basic check for authentication
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        window.scrollTo(0, 0);
    }, [navigate]);

    const scrollToDashboard = () => {
        const element = document.getElementById('dashboard-operations');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="home-page fade-in">
            <HeroSection>
                <Button
                    variant="danger"
                    size="lg"
                    className="px-5 rounded-pill fw-bold"
                    href="/services"
                >
                    Request Help
                </Button>
            </HeroSection>



            <Services />
            <Testimonials />
        </div>
    );
};

export default UserDashboard;
