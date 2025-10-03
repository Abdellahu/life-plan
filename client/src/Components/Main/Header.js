import React, { useState, useEffect } from 'react'
import Logo from './../Images/Life-logo.png'
import threeDots from './../Images/threeDotsWhite.jpg'
import {  Link } from 'react-router-dom'
import axios from  'axios'
function Header() {
  const [user, setUser] = useState({user_id: ""});
  const [isToggled, setIsToggled] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
          try {
             const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:4040/select-user', {
              headers: { Authorization: "Bearer " + token },
                });
            console.log("API User Response data", response.data);
            setUser(response.data);
          } catch (err) {
            console.error('Error fetching User data:', err);
          }
        }; 
        fetchData();
      }, []);

const toToggle = () => setIsToggled(!isToggled)
const toClick = () => setIsClicked(!isClicked)
const logOut = () => {
  alert("Are you logging out?")
  localStorage.removeItem('token');
  window.location.reload();
  setUser({user_id: ""})
  setIsClicked(false);
  setIsToggled(false);
  console.log("User logged out");
  window.location.href = '/'
}
  return (
    <section className="header">
      <nav className="header-wrapper container">
        <Link to="/" className="logo-wrapper">
          <div className="logo-piece">
            <img src={Logo} alt="leafLogo" />
          </div>
          <div className="logoText-piece">
            <p className="logoText-life">Life</p>
            <p className="logoText-plan">Plan</p>
          </div>
        </Link>
        <div className="right-sideHead">
          <div className="header-list">
            <Link to="/" className="aboutbar" >Home</Link>
            <Link to="plan" className="homebar" id="homebar">Plan</Link>
            <Link to="dashboard" className="dashbar" id="dashbar">Dashboard</Link>
          </div>
          <div className="signIn-header">
            {user.user_id ? (
                <div class="signIn-header">
                <a onClick={toClick} id="signInTextLast">{user.user_name.charAt(0) || "X"}</a>
                <div class={`logOutBar ${isClicked ? '' : 'none'}`}>
                  <p class="logName">{user.user_name || "Example Name"}</p>
                  <hr/>
                  <p onClick={logOut} class="logOut">Log Out</p>
                </div>
              </div>
            ):(
              <Link to="signin" className="signInText">Sign In</Link>
            )}
          </div>
          <Link  className="threeDots">
            <img onClick={toToggle} src={threeDots} alt="threeDots" />
          </Link>
        </div>
       <div className={`toggled-header ${isToggled ? '' : 'none'}`}>
          <Link to="/" className="aboutbar" >Home</Link>
          <Link to="plan" className="homebar" id="homebar">Plan</Link>
          <Link to="dashboard" className="dashbar" id="dashbar">Dashboard</Link>
        </div> 
      </nav>
    </section>
  )
}

export default Header