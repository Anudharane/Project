import React, { useState } from "react";

function Login() {
  const [forms, setForms] = useState({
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
      alert("Login Successful");
      // 👉 send form data to backend here
    }
  };

  const handleClear = () => {
    setForms({ email: "", password: "" });
    setErrors({});
  };

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Left Side Image */}
        <div className="col-md-6 mb-3 mb-md-0">
          <img
            src="imgs/login.jpg" // 👉 replace with your image path
            className="img-fluid img-thumbnail shadow"
            alt="login"
          />
        </div>

        {/* Right Side Form */}
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h3 className="text-center text-muted mb-4">Login</h3>
            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Enter email"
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
                  id="password"
                  className={`form-control ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  placeholder="Enter password"
                  value={forms.password}
                  onChange={handleChange}
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password}</div>
                )}
              </div>

              {/* Buttons */}
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
              <button
                type="button"
                className="btn btn-secondary w-100 mt-2"
                onClick={handleClear}
              >
                Clear
              </button>
            </form>

            {/* Already Account? */}
            <p className="text-center mt-3">
              Don’t have an account?{" "}
              <a href="/register" className="text-primary fw-bold">
                Register here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
