import React from "react";
import "../styles/Home.css";
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <section id="home" data-stellar-background-ratio="0.5">
        <div class="overlay"></div>
        <div class="container">
          <div class="row">
            <div class="col-md-offset-3 col-md-6 col-sm-12">
              <div class="home-info">
                <h3>welcome to soft landing</h3>
                <h1 class="home-welcome-text">We help towards your website's success.</h1>
                  <div class="home-button">
                    <Link className="start" to="/signup">
                      Get started
                    </Link>
                     <Link className="sign-in" to="/signin">
                       Sign In 
                    </Link>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
