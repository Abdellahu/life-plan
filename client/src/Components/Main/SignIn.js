import React, { useState, useEffect } from 'react'
import axios from 'axios'

function SignIn() {
  const [register, setRegister] = useState(false)
  const [userName, setUserName] = useState('')
  const [date, setDate] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pass, setPass] = useState('')
 
  useEffect(() => {
      const today = new Date();
      const currentDay = String(today.getDate()).padStart(2, "0");
      const currentMonth = String(
        today.toLocaleString("default", { month: "short" })
      );
      const currentYear = today.getFullYear();
      setDate(currentMonth + " " + currentDay + ", " + currentYear);
      console.log(today);
    }, []); 

    useEffect(() => {
      if(pass==='register') {
        window.location.href="http://localhost:3000/signin"
      }else if(pass==='signin') {
        window.location.href="http://localhost:3000/plan"
      }
    }, [pass])

  const handleSubmit = async (e) => {
     e.preventDefault()

   
      
      try{
        await axios.post("http://localhost:4040/register", {
         userName: userName,
         email: email,
         password: password,
         date: date
        })
        setUserName('') 
        setEmail('')
        setPassword('')
        alert("Registration Successful!")
        setPass('register')
      }
      catch (err) {
      alert(`Error submitting data: ${err.message}`);
      console.error(err);
      }
    
    
  }

  const handleLogin = async (e) => {
       e.preventDefault()
    try {
        const response = await axios.post('http://localhost:4040/login', { email: email, password: password });
        localStorage.setItem('token', response.data.token);
        alert('Login successful!');
        setPass('signin')
    } catch (error) {
        console.error(error);
        alert('Login failed!');
    }
};
   
  const toRegister = () => {
    setRegister(true)
  }
  const toSignIn = () => {
    setRegister(false)
  }

  return (
    <div>
      {register? (
        <div class="signIn-wrapper container register">
            <div class="SignDesc">
              <p class="book1">⛩</p>
              <p class="books">Welcome! </p>
            </div>
            <div class="signInBox">
              <p class="signDesc">Register</p>
              <form onSubmit={handleSubmit}>
                <div id="registerMessage" class="messageDiv" ></div>
                <label>Full Name: </label><br />
                <input type="text" name='userName' value={userName} onChange={(e) => setUserName((e.target.value).charAt(0).toUpperCase() + (e.target.value).slice(1))} required /><br />
                <label>Email: </label><br />
                <input type="email" name='email' value={email} onChange={(e) => setEmail(e.target.value)} required /><br />
                <label>New Password: </label><br />
                <input type="password" name='password' value={password} onChange={(e) => setPassword(e.target.value)} required /><br />
                <button type="submit">Register</button><br />
              </form>
              <div onClick={toSignIn} class="already">Already Have Account?</div>
            </div>
          </div>
      ):(
       <div class="signIn-wrapper container signed">
            <div class="SignDesc">
              <p class="book1">⛰</p>
              <p class="books">Sign In</p>
              <p class="bePart">Enjoy <em class="emPhasise">Life</em> Plan❤️</p>
            </div>
            <div class="signInBox">
              <p class="signDesc">Sign In</p>
              <form onSubmit={handleLogin}>
               <div id="signInMessage" class="messageDiv"></div>
                <label for="email">Email: </label><br />
                <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail((e.target.value))}  required /><br />
                <label for="password">Password: </label><br />
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword((e.target.value))} required  /><br />
                <button id="signIn" type="submit">Sign In</button><br />
              </form>
              <div onClick={toRegister} class="dontYou">Don't Registered Yet?</div>
            </div> 
            </div>
          )}  
    </div>
  )
}

export default SignIn