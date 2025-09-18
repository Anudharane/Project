import React, { useState } from "react";

function Register() {
  const [forms, setForms] = useState({
    name: "",
    contact: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForms({ ...forms, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Validation rules
  const validate = () => {
    let newErrors = {};

    if (!forms.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!forms.contact) {
      newErrors.contact = "Contact number is required";
    } else if (!/^[0-9]{10}$/.test(forms.contact)) {
      newErrors.contact = "Enter a valid 10-digit mobile number";
    }

    if (!forms.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(forms.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!forms.password) {
      newErrors.password = "Password is required";
    } else if (forms.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Registration Successful");
      // 👉 send form data to backend here
    }
  };

  const handleClear = () => {
    setForms({ name: "", contact: "", email: "", password: "" });
    setErrors({});
  };

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Side Image */}
        <div className="col-md-6 mb-4 mb-md-0 text-center">
          <img
            src="imgs/register.jpg"
            alt="Register"
            className="img-fluid rounded shadow"
            style={{ maxHeight: "420px", objectFit: "cover" }}
          />
        </div>

        {/* Right Side Form */}
        <div className="col-md-6">
          <h2 className="mb-4 text-muted">Register</h2>
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Enter Name
              </label>
              <input
                type="text"
                name="name"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                id="name"
                placeholder="Enter name here"
                autoComplete="off"
                value={forms.name}
                onChange={handleChange}
              />
              {errors.name && (
                <div className="invalid-feedback">{errors.name}</div>
              )}
            </div>

            {/* Contact */}
            <div className="mb-3">
              <label htmlFor="contact" className="form-label">
                Contact
              </label>
              <input
                type="text"
                name="contact"
                className={`form-control ${errors.contact ? "is-invalid" : ""}`}
                id="contact"
                placeholder="Enter mobile number here"
                value={forms.contact}
                onChange={handleChange}
              />
              {errors.contact && (
                <div className="invalid-feedback">{errors.contact}</div>
              )}
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Enter Email address
              </label>
              <input
                type="email"
                name="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                id="email"
                placeholder="Enter email address here"
                value={forms.email}
                onChange={handleChange}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                name="password"
                className={`form-control ${
                  errors.password ? "is-invalid" : ""
                }`}
                id="password"
                placeholder="Enter your password"
                value={forms.password}
                onChange={handleChange}
              />
              {errors.password && (
                <div className="invalid-feedback">{errors.password}</div>
              )}
            </div>

            {/* Buttons */}
            <button type="submit" className="btn btn-primary w-100">
              Register
            </button>
            <button
              type="button"
              className="btn btn-secondary w-100 mt-2"
              onClick={handleClear}
            >
              Clear
            </button>
          </form>

          {/* Already have account? */}
          <p className="text-center mt-3">
            Already have an account?{" "}
            <a href="/login" className="text-primary fw-bold">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
