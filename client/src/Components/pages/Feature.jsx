import React from 'react'
import featureMockup from '../../assets/images/feature-mockup.png'
import '../styles/Feature.css'

function Feature() {
  return (
    <>
    <section id="feature" data-stellar-background-ratio="0.5">
          <div class="container">
               <div class="row">

                    <div class="col-md-12 col-sm-12">
                         <div class="section-title">
                              <h1>What you get</h1>
                         </div>
                    </div>

                    <div class="col-md-6 col-sm-6">
                         <ul class="nav nav-tabs" role="tablist">
                              <li class="active"><a href="#tab01" aria-controls="tab01" role="tab" data-toggle="tab">Responsive</a></li>

                              <li><a href="#tab02" aria-controls="tab02" role="tab" data-toggle="tab">Mobile</a></li>

                              <li><a href="#tab03" aria-controls="tab03" role="tab" data-toggle="tab">Support</a></li>
                         </ul>

                         <div class="tab-content">
                              <div class="tab-pane active" id="tab01" role="tabpanel">
                                   <div class="tab-pane-item">
                                        <h2>Beautiful Websites</h2>
                                        <p>With our service, we help you construct the website of your dreams. Just tell our teams about your needs and wants, and we'll work on it right away.</p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>Easy to use</h2>
                                        <p>Our accessibility-first intuitive interface makes it simple for you to use your website, in any device. </p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>Functional</h2>
                                        <p>Our websites are made with your reason and purpose in mind, so rest assured, we'll deliver a product that meets your needs. </p>
                                   </div>
                              </div>


                              <div class="tab-pane" id="tab02" role="tabpanel">
                                   <div class="tab-pane-item">
                                        <h2>Compatible Browsers</h2>
                                        <p>We make sure that your websites that you've requested runs in as much browsers as possible. This includes Chrome, Safari, Firefox, Edge, among others.</p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>Mobile Friendly</h2>
                                        <p>As mentioned, we ensure usability across all devices, including smartphones and tablets.</p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>HTML5, CSS3, React and MongoDB</h2>
                                        <p>We utilize the latest web technologies to ensure that your website is up to date!</p>
                                   </div>
                              </div>

                              <div class="tab-pane" id="tab03" role="tabpanel">
                                   <div class="tab-pane-item">
                                        <h2>Support</h2>
                                        <p>We provide comprehensive support to ensure your website runs smoothly and any issues are resolved promptly.</p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>Collaboration</h2>
                                        <p>Our platform facilitates seamless collaboration between you and our team members, allowing for efficient collaboration throughout the development of your website.</p>
                                   </div>
                                   <div class="tab-pane-item">
                                        <h2>Updates</h2>
                                        <p>When problems arise, we ensure that we both inform you and fix them as quick as we possibly can. </p>
                                   </div>
                              </div>
                         </div>

                    </div>

                    <div class="col-md-6 col-sm-6">
                         <div class="feature-image">
                              <img src={featureMockup} class="img-responsive" alt="Thin Laptop"/>                            
                         </div>
                    </div>

               </div>
          </div>
     </section>
     </>
  )
}

export default Feature
