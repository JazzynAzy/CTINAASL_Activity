import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/SignUp.css";
import API_ENDPOINT from "../config/config";
import axios from "axios";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(""); // feedback text
  const [messageType, setMessageType] = useState(""); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const handle_submit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await axios.post(`${API_ENDPOINT}/users/create`, {
        name,
        email,
        password,
      });

      if (result.data.success) {
        setMessageType("success");
        setMessage(
          result.data.message ||
            "Account created successfully! You can now sign in. \nSUMAKSES NA AKO KASI MAY AFAM NA AKO tapos lahi mongodb wow taray",
        );
        alert(
          `Account created successfully for: \n\nName : ${name}\nEmail : ${email}\nPassword: ${password}`,
        );
      } else {
        setMessageType("error");
        setMessage(result.data.message);
        alert(
          `Account creation failed for: \n\nName : ${name}\nEmail : ${email}\nPassword: ${password}\n\nReason: ${result.data.message || "Failed to create account. Please try again."}`,
        );
      }
      //buti nalang maayos AI ko, hindi gaya kay sir, wala dun may "is a good boy" AHSAHHASASHDUAOSHOFHAOUSOOHAOHASIFASIHFAS
      //^^^ LMFAOOOOOO HAHAHAHA DI KO TALAGA MAKAKALIMUTAN YUN HAHAHAHAAHA
      //message be like: SUMAKSES NA AKO KASI MAY AFAM NA AKO tapos lahi mongodb wow taray
      //reset form to empty values para walang duplicates.
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setMessageType("error");
      setMessage("Unable to connect to the server. Please try again later.");
      console.log("Error during sign-up:", error);
    } finally {
      setLoading(false);
    }
  };

  //andito yung UI. hehe
  return (
    <section className="sign-up-page">
      <h3 className="sign-in-title">Sign Up</h3>

      {message && (
        <div className={`feedback ${messageType}`} role="alert">
          {message}
        </div>
      )}

      <form className="signIn-form" onSubmit={handle_submit}>
        <div>
          <label htmlFor="name">What's your Full Name?</label>
          <input
            id="name"
            className="form-control"
            type="text"
            placeholder="Add your Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email">What's your Email?</label>
          <input
            id="email"
            className="form-control"
            type="email"
            placeholder="Add your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="form-control"
            type="password"
            placeholder="Add your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            className="form-control"
            type="password"
            placeholder="Confirm your Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="sign-up-link">Have an existing account?</p>
      <br></br>
      <Link className="sign-up-button" to="/signin">
        Sign In
      </Link>
    </section>
  );
};
//anteh magulo man tignan, hindi ko alam paano gumawa ng notes dyan. crying crying.

export default SignUp;
