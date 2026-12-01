import React, { useState } from "react";
import "../styles/Contact.css";
import API_ENDPOINT from "../config/config";
import axios from "axios";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(`${API_ENDPOINT}/contacts/create`, {
        name,
        email,
        message,
      });

      if (result.data.success) {
        setFeedback("Message sent successfully.");
        setFeedbackType("success");
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => setFeedback(""), 3000);
      } else {
        setFeedback("Failed to send message. Please try again.");
        setFeedbackType("error");
      }
    } catch (error) {
      setFeedback("Unable to connect to the server.");
      setFeedbackType("error");
    }
  };

  return (
    <>
      <section id="contact" data-stellar-background-ratio="0.5">
        <div class="container">
          <div class="row">
            <div class="col-md-offset-1 col-md-10 col-sm-12">
              <form id="contact-form" role="form" onSubmit={handleSubmit}>
                <div class="section-titleContact">
                  <h1>Contact Us</h1>
                </div>
                {feedback && <p className={`contact-feedback ${feedbackType}`}>{feedback}</p>}
                <div class="col-md-4 col-sm-4">
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Full name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required=""
                  />
                </div>
                <div class="col-md-4 col-sm-4">
                  <input
                    type="email"
                    class="form-control"
                    placeholder="Email address"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required=""
                  />
                </div>
                <div class="col-md-4 col-sm-4">
                  <input
                    type="submit"
                    class="form-control"
                    name="send message"
                    value="Send Message"
                  />
                </div>
                <div class="col-md-12 col-sm-12">
                  <textarea
                    class="form-control"
                    rows="8"
                    placeholder="Your message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required=""
                  ></textarea>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
