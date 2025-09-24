import { Link } from 'react-router-dom';
import './style/Home.css';

function Home() {
    return (
        <div className="home">
            {/* Hero Section */}
            <div className="hero">
                <h1>Welcome to ABC School</h1>
                <p className="hero-text">
                    Nurturing Tomorrow's Leaders Through Quality Education
                </p>
                <div className="hero-buttons">
                    <button className="cta-button">Learn More</button>
                    <Link to="/login" className="cta-button login-button">Login</Link>
                </div>
            </div>

            {/* Features Section */}
            <div className="features">
                <h2>Our Programs</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <h3>Primary Education</h3>
                        <p>Strong foundation for young learners</p>
                    </div>
                    <div className="feature-card">
                        <h3>Secondary Education</h3>
                        <p>Comprehensive academic excellence</p>
                    </div>
                    <div className="feature-card">
                        <h3>Extra Curricular</h3>
                        <p>Sports, arts, and cultural activities</p>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="about">
                <h2>About Us</h2>
                <p>
                    ABC School is committed to quality education, nurturing students to become global leaders.
                    With our experienced faculty and modern facilities, we provide a conducive environment
                    for learning and growth.
                </p>
            </div>

            {/* Contact Section */}
            <div className="contact">
                <h2>Contact Us</h2>
                <div className="contact-info">
                    <div className="contact-item">
                        <h4>Location</h4>
                        <p>Dhaka, Bangladesh</p>
                    </div>
                    <div className="contact-item">
                        <h4>Phone</h4>
                        <p>+8801306726612</p>
                    </div>
                    <div className="contact-item">
                        <h4>Email</h4>
                        <p>info@abcschool.edu</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;