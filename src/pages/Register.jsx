import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!formData.fullName.trim()) {
      alert("Full Name is required");
      return;
    }

    if (!formData.phone.trim()) {
      alert("Phone Number is required");
      return;
    }

    if (!formData.email.trim()) {
      alert("Email is required");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    if (!formData.password.trim()) {
      alert("Password is required");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Save user data
    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    // Login user
    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    
    toast.success("Account Created Successfully");

    navigate("/account");
  };

  return (
    <div className="register-container">
      <button
         className="back-btn"
     onClick={() => navigate("/")}
     >
       ← Back
      </button>
      <h1>Create your PopX account</h1>

      <div className="input-group">
        <label>Full Name*</label>
        <input
          type="text"
          name="fullName"
          placeholder="Enter full name"
          value={formData.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Phone number*</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Email address*</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Password*</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Company name</label>
        <input
          type="text"
          name="company"
          placeholder="Enter company name"
          value={formData.company}
          onChange={handleChange}
        />
      </div>

      <p className="agency-text">
        Are you an Agency?*
      </p>

      <div className="radio-group">
        <label>
          <input
            type="radio"
            value="yes"
            checked={formData.agency === "yes"}
            onChange={(e) =>
              setFormData({
                ...formData,
                agency: e.target.value,
              })
            }
          />
          Yes
        </label>

        <label>
          <input
            type="radio"
            value="no"
            checked={formData.agency === "no"}
            onChange={(e) =>
              setFormData({
                ...formData,
                agency: e.target.value,
              })
            }
          />
          No
        </label>
      </div>

      <button
        className="create-account-btn"
        onClick={handleSubmit}
      >
        Create Account
      </button>
    </div>
  );
}

export default Register;