import React from 'react'
import Header from './Components/Header'
import Slider from './Components/Slider'
import Footer from './Components/Footer'
import Product from './Components/Product'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import PageNotFound from "./Components/PageNotFound"
import Login from "./pages/Login";
import Register from './pages/Register'
function App() {
  return (
    <Router>
      <div className="container-fluid">
       
        <div className="row">
          <div className="col-12">
            <Header />
          </div>
        </div>

        
        <Routes>
        
          <Route
            path="/"
            element={
              <>
                <div className="row">
                  <div className="col-12">
                    <Slider />
                  </div>
                </div>

                <div className="container my-2 gap-5">
                  <div className="row mb-2">
                    <div className="col-sm-6 col-md-6 col-lg-3">
                      <Product
                        imgSrc="/imgs/lion.jpg"
                        title="Lion"
                        text="The lion is known as the 'King of the Jungle'. It lives in groups called prides and is one of the strongest big cats."
                        btnText="Explore"
                      />
                    </div>
                    <div className="col-sm-6 col-md-6 col-lg-3">
                      <Product
                        imgSrc="/imgs/elphant.jpg"
                        title="Elephant"
                        text="Elephants are the largest land animals. They have long trunks, big ears, and are highly intelligent and social."
                        btnText="Explore"
                      />
                    </div>
                    <div className="col-sm-6 col-md-6 col-lg-3">
                      <Product
                        imgSrc="/imgs/rabbit.webp"
                        title="Rabbit"
                        text="Rabbits are small mammals with long ears. They are gentle, fast, and known for burrowing and eating vegetables."
                        btnText="Explore"
                      />
                    </div>
                    <div className="col-sm-6 col-md-6 col-lg-3">
                      <Product
                        imgSrc="/imgs/deer.webp"
                        title="Deer"
                        text="Deer are graceful animals with antlers (in males). They are herbivores and are found in forests and grasslands."
                        btnText="Explore"
                      />
                    </div>
                  </div>
                </div>
              </>
            }
          />

      
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>

        {/* Footer */}
        <div className="row">
          <div className="col-12">
            <Footer />
          </div>
        </div>
      </div>
    </Router>
  )
}

export default App
