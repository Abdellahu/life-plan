import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Admin() {
    const [user, setUser] = useState([]);
    const [userCounter, setUserCounter] = useState(0);
    console.log(user);
    
    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get('http://localhost:4040/all-user');
            console.log("API User Response data", response.data);
            setUser(response.data);
            setUserCounter(response.data.length)
          } catch (err) {
            console.error('Error fetching User data:', err);
          }
        }; 
        fetchData();
      }, []);
  return (
    <section class="adminWrapper">
        <div class="commonFormat">
              <div class="imoji">📚</div>
              <div class="adminTitle">Registered Users</div>
              <div class="userNo">{`( ${userCounter===1 || 0 ? userCounter + " User": userCounter + " Users"} )`}</div>
          </div>
          <div class="users">
            <div class="upperRow row">
                <p class="col">User Name</p>
                <p class="col">Email</p>
                <p class="col">Since</p>
            </div>
            <div class="userWrapper">
              {user?
              (<div>{user.map((item) => (
              <div class={`userRow row ${item.user_id%2===0? "mHigh": ""}`} key={item.user_id}>
                  <p class="col">{item.user_name}</p>
                  <p class="col">{item.user_email}</p>
                  <p class="col">{item.user_date}</p>
              </div>
                ))}
              </div>):(<p class="noUser">No User Registered Yet!</p>)}
            </div> 
          </div>
    </section>
  )
}

export default Admin