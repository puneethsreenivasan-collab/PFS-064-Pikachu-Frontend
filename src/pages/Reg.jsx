import React, { useState } from "react";
import "../styles/reg.css";
import axios from "axios";
const Reg = () => {
  // 1 store the url/address in the variable
  // 2 create a const [state, setstate] = useState(); for al the inputs
  // 3 using onchange event set the value to the setState() by e.target.value
  // 4 create a object of the user data and validata it using regularExpression
  // 5 create a function to post the data and call the validata function in it and call the post function
  // when the form is submit by using onSubmit={function name }
  // 6 using axios or fetch  we use post method to sent the data to the server
  // 7 and using then and catch or try and catch handle the error and the responce

  // let User_url = "http://localhost:5000/Users";
  let User_url = "https://pfs-064-pikachu-backend.onrender.com/Users";


  const [FullName, setFullName] = useState("");
  const [UserName, setUserName] = useState("");
  const [Email, setEmail] = useState("");
  const [PhoneNo, setPhoneNo] = useState("");
  const [Password, setPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");
  const [Gender, setGender] = useState("");
  const [DateofBirth, setDateofBirth] = useState("");
  const [Country, setCountry] = useState("");
  const [Address, setAddress] = useState("");

  // validate

  // object
  let User = {
    FullName,
    UserName,
    Email,
    PhoneNo,
    Password,
    Gender,
    DateofBirth,
    Country,
    Address,
  };

  const Create_user = () => {
    axios
      .post(User_url, User)
      .then((res) => {
        alert("user created");
      })
      .catch((err) => {
        alert("network error");
      });
  };

  return (
    <div className="reg-container">
      <form className="reg-from" onSubmit={Create_user}>
        <h2>Register</h2>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            onChange={(x) => {
              setFullName(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={(x) => {
              setUserName(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(x) => {
              setEmail(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            onChange={(x) => {
              setPhoneNo(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(x) => {
              setPassword(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            onChange={(x) => {
              setConfirmPassword(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            onChange={(x) => {
              setDateofBirth(x.target.value);
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={(x) => {
                  setGender(x.target.value);
                }}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                onChange={(x) => {
                  setGender(x.target.value);
                }}
                value="Female"
              />
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                onChange={(x) => {
                  setGender(x.target.value);
                }}
                value="Other"
              />
              Other
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Country</label>

          <select
            required
            onChange={(x) => {
              setCountry(x.target.value);
            }}
          >
            <option value="">Select Country</option>
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
            <option>Australia</option>
          </select>
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            placeholder="Enter your address"
            onChange={(x) => {
              setAddress(x.target.value);
            }}
            rows="3"
          ></textarea>
        </div>

        <div className="terms">
          <input type="checkbox" required />
          <span>I agree to the Terms and Conditions</span>
        </div>

        <div className="buttons">
          <button type="submit">Register</button>
          <button type="reset">Reset</button>
        </div>
      </form>
    </div>
  );
};

export default Reg;
