import React from 'react'
import '../styles/Footer.css'
import logo from "../../assets/images/icon-full.png"

// Render the footer logo, attribution link and the repository
function Footer() {
  return (
    <>
    <footer id="footer" data-stellar-background-ratio="0.5">
          <div class="container">
               <div class="row">

                    <div className="col-md-6 col-sm-6 footer-content">
                         <div className="footer-content-inner">
                              <p className="smallText">THIS WEBSITE IS MADE BY</p>
                              <p className="madeBy">Jessica Milan and Joshua Singson</p>
                              <p className="smallText">FOR INFORMATION SECURITY AND ASSURANCE SUBJECT</p>
                              <br></br>
                              <p><a className="linky" rel="nofollow" href="http://tooplate.com">Templated design from Tooplate, modified for CTINASSL Activity 1</a></p>
                              <p><a className="linky" rel="nofollow" href="https://github.com/JazzynAzy/CTINAASL_Activity">Link to Github Repository</a></p>
                         </div>

                         </div><div className="col-md-6 col-sm-6 footer-logo">
                              <img src={logo} alt="Logo" />
                         </div>



               </div>
          </div>
     </footer>
    </>
  )
}

export default Footer
