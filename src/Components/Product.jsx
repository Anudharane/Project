import React from 'react'

function Products(props) {
  return (
    <div>
      <div className="card" style={{ width: "18rem" }}>
        <img 
          src={props.imgSrc} 
          className="card-img-top" 
          alt={props.title} 
          style={{ height: "200px", objectFit: "cover" }} 
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{props.title}</h5>
          <p className="card-text">{props.text}</p>
          <a href="#" className="btn btn-primary mt-auto">{props.btnText}</a>
        </div>
      </div>
    </div>
  )
}

export default Products
