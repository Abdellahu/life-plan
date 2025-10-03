import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom';
import PlanImage1 from './../Images/Plan1.png'
import PlanImage2 from './../Images/Plan2.png'
import PlanImage3 from './../Images/Plan3.png'
import PlanImage4 from './../Images/Plan4.png'
import LogoInverted from './../Images/Life-logo-invert.png'

function Home() {
  return (
    <>
      <section id="firstAbout" className="about">
      <div className="forbg">
        <div className="descTitle">
          <p className="aboutLove">🍯</p>
          <p className="aboutLife">Life</p>
          <p className="aboutPlan">Plan</p>
          <img src={LogoInverted} alt="" />
        </div>
        <div className="descMotto">
          <p>
            Plan Your <a href="">Life</a> Digitally With Ease, and Stay Organized and Dedicated. Achieve Success! Connect and Grow With our Supportive Community! Join <a href="">Us</a> Today.
          </p>
          <div>
                <button type="submit"  className="mottoSign-In signInText"><Link to="/signin" className='WhiteText'>Sign In</Link> </button><br />
              </div>
        </div>

      </div>
      <div className="aboutWrapper container">
        <div className="aboutDesc">
          <div className="commonFormat">
              <div className="imoji">📚</div>
              <div className="imoTitle">Story of <em className="emPhasise">Life</em>  Plan</div>
              <div className="imoDesc">We're glad to tell you the story of Life  plan, Where did it started and why?</div>
          </div>
          <div className="descGeneral">
            <p>
              Welcome to Life Plan page, your digital companion, designed to support your journey to success. <em className="emPhasise italics">"No Plan No Success!</em> was the inspiration behind this app.  Early on, the developer planned his life using a similar method on paper for about a year. By the grace of Allah, this structured approach enabled  him to achieve more in a single year than he had in decades. One of these successes was becoming a full-stack web developer. He then designed this web app to simplify his planning process and as a second portfolio project. Now, with a generous spirit, he <em className="emPhasise">officially deployed</em>  this web app, hoping it will benefit others as well.
              <div className="widths">
                <button type="submit"  className="mottoSign-In mottoSign1 signInText"><Link to="/signin" className='WhiteText'>Sign In</Link></button><br />
              </div>
            </p>
          </div>
        </div>
        <div className="whatDo">
          <p className="whatTitle">
            <div className="commonFormat">
              <div className="imoji">🎯</div>
              <div className="imoTitle">Purpose</div>
              <div className="imoDesc"> What realy can I do with <a >Life</a> Plan?</div>
          </div>
          </p>
          <p className="whatDesc">
            It is generally <em className="emPhasise"> Term-based plan.</em> One
            term is a collection of months, of weeks, of days. You are supposed
            to assign how many and which months are going to be a part of your
            current Term.
          </p>
          <ul className="ulElementAbout">
            <li>Plan your <em className="emPhasise">everyday</em> tasks,</li>
            <img src={PlanImage1} alt="" className="firstImage"/>
            <li>
              Check them Daily - then you have
              <em className="emPhasise"> finished!</em>
            </li>
            <img src={PlanImage2} alt="" className="firstImage"/>
            <li>
              <em className="emPhasise">Life Plan</em> will do the rest - daily,
              weekly, monthly and term analysis.
            </li>
            <img src={PlanImage3} alt="" className="firstImage"/>
            <li>
              In other words, <em className="emPhasise">Life Plan</em> will track
              and tell you your proress, what you are good at, and what you are
              missing out at dashboard.
            </li>
            <img src={PlanImage4} alt="" className="firstImage"/>
            <li>
              You can visualize your <em className="emPhasise">journey</em> right
              after here in every level.
            </li>
            <li>
              <em className="emPhasise">" Plan your everyday and track your journey to success!"</em>
            </li>
          </ul>
        </div>
        <div className="abouDevInfo">
          <div className="commonFormat">
              <div className="imoji">😎</div>
              <div className="imoTitle">About Developer</div>
              <div className="imoDesc"> If you wanna to know about the developer here you can! </div>
          </div>
          <div className="aboutFlex">
            
            <div className="map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13548.633315690568!2d38.72301177785407!3d8.933332707393566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b817e916505a3%3A0xbdc288e1141a6b9c!2sHana%2C%20Addis%20Ababa!5e1!3m2!1sen!2set!4v1753442321433!5m2!1sen!2set"
                height="400"
                allowfullscreen=""
                loading="lazy"

                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="devDesc">
                 <p>Name: Abdellah Shemsu</p>
                <p >Phone: <a className="linksGet" href="tel: +251975278886">+251 975 27 8886</a></p>
                <p>Full(MERN) stack web developer</p>
                <p>Journalist, Video Editor, CameraMan</p>
                <p >Email: <a className="linksGet" href="mailto: abdellahshemsu747@gmail.com">abdellahshemsu747@gmail.com</a></p>
              <div className="devContact">
                <div className="socialIcons">
                <a href="">Facebook</a>
                <a href="">YouTube</a>
                <a href="">Telegram</a>
              </div>
              <div id="trfua" className="socialIcons">
                <a href="">TikTok</a>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
      </div>
  </section>
  </>
  )
}

export default Home