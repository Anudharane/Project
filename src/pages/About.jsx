import React from 'react'

function About() {
  return (
    <div className='container my-5'>
      <div className='row  align-items-center'>
        <div className='col-md-6 mb-4-md-0'>
          <img 
          src='imgs/about.jpg'
          alt='About Us'
          className="img-fluid rounded shadow"
          />
        </div>

        <div className='col-md-6 '>
         <h2 className ='mb-3'>About Us</h2>
         <p className ="text-muted">
          Welcome to Wild life website, a space dedicated to celebrating the beauty of animals and nature. Our mission is to spread awareness, knowledge, and love for the natural world around us.
We believe every creature, from the tiniest insect to the largest elephant, plays a vital role in maintaining the balance of our planet. Through engaging content, facts, images, and stories, we aim to inspire curiosity, compassion, and responsibility towards wildlife and the environment.
          </p>
          <p className ="text-muted">
            What We Do :-
Share fascinating facts and information about animals and their habitats.
Highlight the importance of conservation and protecting endangered species.
Promote eco-friendly living and respect for nature.
Encourage learning for children and adults through interactive content.
          </p>

          <button className ='btn btn-primary mt-3'>Learn More</button>
          </div>
        </div>
  <div className='row mt-5'>
    <div className='col-md-4 text-center'>
      <h4>Our Mission</h4>
      <p className='text-muted'>Our mission is to educate, inspire, and connect people with the wonders of animals and nature.
         We are dedicated to promoting awareness about wildlife and their habitats,
          encouraging conservation efforts, and fostering compassion and responsibility towards all living beings. 
          Through our platform, we aim to spread knowledge, share stories, and inspire eco-friendly practices that protect the planet.
           At the heart of our mission is the belief that when we care for nature, we care for ourselves and create a better world for future generations.</p>
    </div>


      <div className='col-md-4 text-center'>
      <h4>Our Vision</h4>
      <p className='text-muted'>
     Our vision is to create a world where people live in harmony with animals and nature, 
     recognizing the importance of protecting biodiversity and preserving the environment. 
     We aspire to be a source of knowledge and inspiration that motivates individuals to care for wildlife, adopt sustainable practices, 
     and contribute to a healthier planet. By fostering awareness and compassion, we envision a 
     future where every species thrives, and nature is cherished for generations to come.</p>
   
    </div>
    <div className='col-md-4 text-center'>
      <h4>Our Values</h4>
      <p className='text-muted'>
      Our values are rooted in respect for all living beings, care for the environment, and commitment to conservation. We believe in spreading awareness through knowledge and inspiring people to act responsibly towards nature. Together, we strive to create a world where animals and humans coexist in harmony
      </p>
   
    </div>
  </div>
    
    </div>
  )
}

export default About
