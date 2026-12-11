import React from 'react'
import "../styles/reg.css"
const Reg = () => {
  return (
    <div className="reg-container">

              <form className="reg-from">
                <h2>Register</h2>


            <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your full name" required />
            </div>

            <div className="form-group">
                <label>Username</label>
                <input type="text" placeholder="Enter username" required />
            </div>

            <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter phone number" required />
            </div>

            <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter password" required />
            </div>

            <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" placeholder="Confirm password" required />
            </div>

            <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" required />
            </div>

            <div className="form-group">
                <label>Gender</label>

                <div className="radio-group">
                    <label>
                        <input type="radio" name="gender" value="Male" />
                        Male
                    </label>

                    <label>
                        <input type="radio" name="gender" value="Female" />
                        Female
                    </label>

                    <label>
                        <input type="radio" name="gender" value="Other" />
                        Other
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label>Country</label>

                <select required>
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
                <textarea placeholder="Enter your address" rows="3"></textarea>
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
  )
}

export default Reg
