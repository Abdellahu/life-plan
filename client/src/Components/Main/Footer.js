import React from 'react'

function Footer() {
  return (
    <section className="footer">
      <div className="footerWrapper">
        <div className="mottoFoot">
          <p className="foot-realMotto">
            Plan Your <a className="lifeFoot">Life</a> and Analyze Your Progress
            Here!
          </p>
        </div>
        <p className="contactUsFoot-text">Contact Developers</p>
        <div className="flexedFoot">
          <div className="socialIcons">
            <a href="">Facebook</a>
            <a href="">YouTube</a>
            <a href="">Telegram</a>
            <a href="">TikTok</a>
          </div>
          <div className="adressFoot">
            <p className="footPhone">
              Call Us: <a href="tel: +251975278886">+251 97 527 8886</a>
            </p>
            <p className="footEmail">
              Send Us Message:
              <a href="mailto: abdellahShemsu747@gmail.com"
                >abdellahShemsu747@gmail.com</a
              >
            </p>
          </div>
        </div>

        <hr />
        <div className="copyRight">
          <p className="copy">&copy; Noon.et 2025 All rights reserved</p>
        </div>
      </div>
    </section>
  )
}

export default Footer