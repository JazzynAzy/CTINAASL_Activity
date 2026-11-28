import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/SignUp.css";

const SignUp = () => {
  //SIGN UP FUNCTION
  //AI-assisted. Code reviewed and all notes here are made by hand. sorry, but i got a bit carried away.
  //array of states for form inputs and feedback messages

  //names
  const [name, setName] = useState("");

  //email
  const [email, setEmail] = useState("");

  //password
  const [password, setPassword] = useState("");

  //password - confirm
  const [confirmPassword, setConfirmPassword] = useState("");

  //feedback messages
  const [message, setMessage] = useState(""); // feedback text

  //boolean to indicate if the message is a success or error
  const [messageType, setMessageType] = useState(""); // 'success' | 'error'

  //boolean to indicate if the form is being submitted
  const [loading, setLoading] = useState(false);

  //function to handle the submission of the form
  const handle_submit = async (event) => {
    //prevent default browser behavior
    event.preventDefault();

    //message reset
    setMessage("");

    //if the password does not match the confirm password value, return an error.
    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match.");
      return;
    }

    //set loading to true to indicate that the form is being submitted
    setLoading(true);

    //try - catch block to handle form submission so we dont have headaches later
    try {
      //send POST request to server to make a new one
      const response = await fetch("http://localhost:8000/api/users/create", {
        //POST method, which is "CREATE"
        method: "POST",
        //headers to indicate that the request is JSON
        headers: { "Content-Type": "application/json" },
        //put it into JSON format for sending!
        body: JSON.stringify({ name, email, password }),
      });

      //parse this shiny response to json so the server can understand it.. i think.
      const data = await response.json();

      //if the response is not ok or the data is not successful, return an error message.
      if (!response.ok || !data.success) {
        setMessageType("error");
        setMessage(
          data.message || "Unable to create your account. Please try again.",
        );
        return;
      }

      //buti nalang maayos AI ko, hindi gaya kay sir, wala dun may "is a good boy" AHSAHHASASHDUAOSHOFHAOUSOOHAOHASIFASIHFAS
      //^^^ LMFAOOOOOO HAHAHAHA DI KO TALAGA MAKAKALIMUTAN YUN HAHAHAHAAHA

      //if the response is amazingly ok and data is successful, it will return this success message.
      //message be like: SUMAKSES NA AKO KASI MAY AFAM NA AKO tapos lahi mongodb wow taray
      setMessageType("success");
      setMessage(data.message || "Account created. You can now sign in.");

      //reset form to empty values para walang duplicates.
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      //catch this shiny error if the server is down or something else went wrong, and return an error message.
    } catch (error) {
      setMessageType("error");
      setMessage("Unable to connect to the server. Please try again later.");

      //finally, set loading to false to indicate that the form submission is complete.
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
