import React from 'react'

function Services() {
  return (
    <div className="container my-5">
      {/* Top Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/services.jpg"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
            At <strong>WildLife Wonders</strong>, we are passionate about protecting
            animals and preserving nature. We provide a wide range of services and
            resources to spread awareness, educate communities, and support
            conservation initiatives.
          </p>

          <p className="text-muted">
            Our mission is to inspire people to connect with nature, understand
            wildlife, and take meaningful actions toward creating a greener, safer
            planet for all species.
          </p>

          <button className="btn btn-success mt-3">Explore More</button>
        </div>
      </div>

      
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <img
            src="/imgs/wildlife.jpg"
            alt="WildLife education"
            className="img-fluid mb-3 rounded shadow-sm"
          />
          <h4>WildLife Education</h4>
          <p className="text-muted">
            Wildlife Education is about helping people understand the importance of animals, their habitats, and the role they play in maintaining the balance of nature. Through awareness programs, articles, and interactive activities, we aim to inspire curiosity and responsibility toward protecting biodiversity.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="/imgs/c3.jpg"
            alt="Conservation Awareness"
            className="img-fluid mb-3 rounded shadow-sm"
          />
          <h4>Conservation Awareness</h4>
          <p className="text-muted">
            We run campaigns to protect endangered species and promote eco-friendly practices that safeguard our planet’s biodiversity.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="/imgs/c3.jpg"
            alt="Eco-Friendly Living"
            className="img-fluid mb-3 rounded shadow-sm"
          />
          <h4>Eco-Friendly Living</h4>
          <p className="text-muted">
            Simple lifestyle tips and solutions to reduce waste, save energy, and live in harmony with nature.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Services
