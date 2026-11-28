import React from 'react'
import teamImage1 from '../../assets/images/team-image1.jpg'
import teamImage2 from '../../assets/images/team-image2.jpg'
import '../styles/About.css'

function About() {
  return (
    <>
    <section id="about" data-stellar-background-ratio="0.5">
          <div class="container">
               <div class="row">

                    <div class="col-md-offset-3 col-md-6 col-sm-12">
                         <div class="section-title">
                              <h1>Our Team</h1>
                         </div>
                    </div>

                    <div class="col-md-6 col-sm-6 team-column">
                         <div class="team-thumb">
                              <img src={teamImage1} class="img-responsive" alt="Andrew Orange"/> 
                              <div class="team-info team-thumb-up">
                                    <h2>Joshua Singson</h2>
                                    <small>Front-End Development</small>
                                    <p>Plays around with UI/UX, CSS and HTML</p>
                              </div>
                         </div>
                    </div>

                    <div class="col-md-6 col-sm-6 team-column team-column-reverse-mobile">
                         <div class="team-thumb">
                              <div class="team-info team-thumb-down">
                                    <h2>Jessieca Milan</h2>
                                    <small>Back-End Development</small>
                                    <p>Develops JS functionality and Databases for the website backend</p>
                              </div>
                              <img src={teamImage2} class="img-responsive" alt="Catherine Soft"/> 
                         </div>
                    </div>           
               </div>
          </div>
     </section>
     </>
  )
}

export default About
