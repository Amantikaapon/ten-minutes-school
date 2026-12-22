import Signup from './components/Signup'
import { useState } from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
 if (showLogin) {
  return (
    <div>
      <button onClick={() => setShowLogin(false)}>
        Back to Home
      </button>
      <Login onSignupClick={() => {
        setShowLogin(false)
        setShowSignup(true)
      }} />
    </div>
  )
}
if (showSignup) {
  return (
    <div>
      <button onClick={() => setShowSignup(false)}>
        Back to Home
      </button>
      <Signup />
    </div>
  )
}
  return (
    <div>
      <Navbar onLoginClick={() => setShowLogin(true)} />

      <section className="hero">
        <div className="hero-content">
          <h1>ঘরে বসেই পড়াশোনা হোক সেরা</h1>
          <p>
            বাংলাদেশের সবচেয়ে বড় অনলাইন এডুকেশন প্ল্যাটফর্ম।
            শেখার যাত্রা শুরু হোক 10 Minute School-এর সাথে।
          </p>
          <button>Explore Courses</button>
        </div>
      </section>

      <section className="courses">
        <h2>Explore Our Courses</h2>
        <p>Choose your learning path and start today.</p>

        <div className="course-container">
          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500" alt="Class 5-12" />
            <h3>Class 5-12</h3>
            <p>Academic courses for school students.</p>
            <button>Explore</button>
          </div>

          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500" alt="English" />
            <h3>English</h3>
            <p>Improve your English communication skills.</p>
            <button>Explore</button>
          </div>

          <div className="course-card">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500" alt="Skills" />
            <h3>Skills</h3>
            <p>Develop skills for your future career.</p>
            <button>Explore</button>
          </div>
        </div>
      </section>
      <section className="popular">
  <h2>Our Popular Courses</h2>
  <p>Start learning with our most popular programs.</p>

  <div className="popular-container">

    <div className="popular-card">
      <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500" alt="Programming" />
      <h3>Programming for Beginners</h3>
      <p>Learn coding from scratch.</p>
      <button>View Course</button>
    </div>

    <div className="popular-card">
      <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=500" alt="Web Development" />
      <h3>Web Development</h3>
      <p>Build your own websites.</p>
      <button>View Course</button>
    </div>

    <div className="popular-card">
      <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500" alt="Digital Skills" />
      <h3>Digital Skills</h3>
      <p>Develop skills for the digital world.</p>
      <button>View Course</button>
    </div>

  </div>
</section>
<section className="why-us">
  <h2>Why Choose 10 Minute School?</h2>

  <div className="features-container">
    <div className="feature">
      <h3>Expert Teachers</h3>
      <p>Learn from experienced and qualified instructors.</p>
    </div>

    <div className="feature">
      <h3>Learn Anywhere</h3>
      <p>Access your courses anytime, from anywhere.</p>
    </div>

    <div className="feature">
      <h3>Affordable Learning</h3>
      <p>Quality education at an affordable price.</p>
    </div>

    <div className="feature">
      <h3>Lifetime Access</h3>
      <p>Revisit your learning materials whenever you need.</p>
    </div>
  </div>
</section>
<section className="testimonials">
  <h2>What Our Students Say</h2>
  <p>Hear from our learners.</p>

  <div className="testimonial-container">

    <div className="testimonial-card">
      <p>"The courses are easy to understand. I can learn at my own pace."</p>
      <h3>Rahim Ahmed</h3>
      <span>University Student</span>
    </div>

    <div className="testimonial-card">
      <p>"The teachers explain everything clearly. It has helped me improve."</p>
      <h3>Nusrat Jahan</h3>
      <span>School Student</span>
    </div>

    <div className="testimonial-card">
      <p>"A great platform for learning new skills from home."</p>
      <h3>Tanvir Hasan</h3>
      <span>Online Learner</span>
    </div>

  </div>
</section>
<footer className="footer">
  <div className="footer-container">

    <div className="footer-about">
      <h2>10 Minute School</h2>
      <p>Making quality education accessible to everyone.</p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#">Home</a>
      <a href="#">Courses</a>
      <a href="#">English</a>
      <a href="#">Skills</a>
    </div>

    <div className="footer-contact">
      <h3>Contact Us</h3>
      <p>Email: support@10minuteschool.com</p>
      <p>Bangladesh</p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 10 Minute School. All rights reserved.</p>
  </div>
</footer>
<button
  className="back-to-top"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  ↑
</button>
    </div>
  )
}

export default App