const express = require("express");
const cors = require('cors');
const app = express();
const mysql = require("mysql2");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

app.use(express.json());
app.use(cors());

const connection = mysql.createConnection({
  host: "localhost",
  user: "life-plan",
  password: "life-plan",
  database: "life-plan",
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL: " + err.stack);
    return;  
  }
  console.log("Connected to MySQL as id " + connection.threadId);
});

const createUserTable = `
  CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(50) NOT NULL,
    user_email VARCHAR(100) NOT NULL,
    user_password VARCHAR(255) NOT NULL,
    user_date VARCHAR(50) NOT NULL 
  );`;

const createTermPlanTable = `
  CREATE TABLE IF NOT EXISTS TermPlans (
    term_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    term_from VARCHAR(50) NOT NULL,
    term_to VARCHAR(50) NOT NULL,
    term_name VARCHAR(50) NOT NULL,
    term_data VARCHAR(1000) NOT NULL,
    term_note VARCHAR(255) NOT NULL,
    termAnalysis_data VARCHAR(1000) NOT NULL DEFAULT '---',
    termAnalysis_note VARCHAR(255) NOT NULL DEFAULT '---',
    FOREIGN KEY (user_id) REFERENCES Users(user_id) 
  );`;

const createMonthPlanTable = `
  CREATE TABLE IF NOT EXISTS MonthPlans (
    month_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    month_from VARCHAR(50) NOT NULL,
    month_to VARCHAR(50) NOT NULL,
    month_name VARCHAR(50) NOT NULL,
    month_data VARCHAR(1000) NOT NULL,
    month_note VARCHAR(255) NOT NULL,
    monthAnalysis_data VARCHAR(1000) NOT NULL DEFAULT '---',
    monthAnalysis_note VARCHAR(255) NOT NULL DEFAULT '---',
    FOREIGN KEY (user_id) REFERENCES Users(user_id) 
  );`;

const createWeekPlanTable = `
  CREATE TABLE IF NOT EXISTS WeekPlans (
    week_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    week_from VARCHAR(50) NOT NULL,
    week_to VARCHAR(50) NOT NULL,
    week_name VARCHAR(50) NOT NULL,
    week_data VARCHAR(1000) NOT NULL,
    week_note VARCHAR(255) NOT NULL,
    weekAnalysis_data VARCHAR(1000) NOT NULL DEFAULT '---',
    weekAnalysis_note VARCHAR(255) NOT NULL DEFAULT '---',
    FOREIGN KEY (user_id) REFERENCES Users(user_id) 
  );`;
  
  const createDayPlanTable = `
    CREATE TABLE IF NOT EXISTS DayPlans (
      day_id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT,
      day_number VARCHAR(5) NOT NULL,
      date VARCHAR(50) NOT NULL,
      day_name VARCHAR(50) NOT NULL,
      day_data VARCHAR(1000) NOT NULL,
      day_note VARCHAR(255) NOT NULL,
      FOREIGN KEY (user_id) REFERENCES Users(user_id) 
    );`;
 

connection.query(createUserTable, (err, results, fields) => {
    if (err) {
      console.error("Error creating Users table: " + err.message);
    }
    console.log('Table "Users" created successfully or already exists.');
  });
 
connection.query(createTermPlanTable, (err, results, fields) => {
  if (err) {
      console.error("Error creating TermPlans table: " + err.message);
    }
    console.log('Table "TermPlans" created successfully or already exists.');
})

connection.query(createMonthPlanTable, (err, results, fields) => {
   if (err) {
      console.error("Error creating MonthPlans table: " + err.message);
    }
    console.log('Table "MonthPlans" created successfully or already exists.');
})

connection.query(createWeekPlanTable, (err, results, fields) => {
    if (err) {
      console.error("Error creating WeekPlans table: " + err.message);
    }
    console.log('Table "WeekPlans" created successfully or already exists.');
})

connection.query(createDayPlanTable, (err, results, fields) => {
    if (err) {
      console.error("Error creating DayPlans table: " + err.message);
    }
    console.log('Table "DayPlans" created successfully or already exists.');
})
 
 
app.post("/register", async (req, res) => {
   	const { userName, email, password, date } = req.body;
         
     if (!userName || !email || !password || !date) {
         return res.status(400).json({ message: 'All fields are required.' });
     }

    const hashedPassword = await bcrypt.hash(password, 10);
      console.log(hashedPassword, password);
      
    let addToUsers = `INSERT INTO Users (user_name, user_email, user_password, user_date) VALUES (?, ?, ?, ?)`

     connection.query(addToUsers, [userName, email, hashedPassword, date], (error, results) => {
           if (error) return res.status(500).json({ error });
           res.status(201).json({ message: 'User registered!' });
       });
})
 
app.post('/login', (req, res) => {
       const { email, password } = req.body;
       let logInUsers = `SELECT * FROM Users WHERE user_email = ?`
         console.log(`Logging in user with email: ${email}`);
         
       connection.query( logInUsers, [email], async (error, results) => {
           if (error || results.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
               console.log(results);
               
           const user = results[0];
           const isMatch = await bcrypt.compare(password, user.user_password);
           if (!isMatch) return res.status(401).send('Invalid credentials');

           const token = jwt.sign({ id: user.user_id }, process.env.JWT_SECRET || 'default_secret', { expiresIn: '2h' });
           res.json({ token });
        });
   });
    // Middleware to authenticate JWT
const authenticateJWT = (req, res, next) => {
    const requestId = Math.random().toString(36).substring(7); // Simple unique ID
    const authHeader = req.headers['authorization'];
     
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
     
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const user = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
        req.user = user;
        next();
    } catch (err) {
        console.error(`[${requestId}] JWT verification error:`, err.message);
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};

app.post("/add-plan", authenticateJWT, (req, res) => {
  const { planFrom, planTo, planName, planData, planNote, type } = req.body;

  console.log(req.user.id);
  

  let addToTerm = `INSERT INTO TermPlans (user_id, term_from, term_to, term_name, term_data, term_note) VALUES (?, ?, ?, ?, ?, ?)`

  let addtoMonth = `INSERT INTO MonthPlans (user_id, month_from, month_to, month_name, month_data, month_note) VALUES (?, ?, ?, ?, ?, ?)`

  let addtoWeek = `INSERT INTO WeekPlans (user_id, week_from, week_to, week_name, week_data, week_note) VALUES (?, ?, ?, ?, ?, ?)`

  let addtoDay = `INSERT INTO DayPlans (user_id, day_number, date, day_name, day_data, day_note) VALUES (?, ?, ?, ?, ?, ?)`

  if (type === "Term") {
        connection.query(addToTerm, [req.user.id, planFrom, planTo, planName, planData, planNote ], (err, results) => {
          if (err) {
              console.error("Errer submitting term plan", err.message);
              return res.status(500).send("Errer submitting term plan", err.message)
          }
          console.log(" Term Plan added successfuly!");
          res.send(" Term Plan added successfuly!")
        })
    } else if (type === "Month") {
        connection.query(addtoMonth, [req.user.id, planFrom, planTo, planName, planData, planNote ], (err, results) => {
          if (err) {
              console.error("Errer submitting month plan", err.message);
              return res.status(500).send("Errer submitting month plan", err.message)
          }
          console.log(" Month Plan added successfuly!");
          res.send(" Month Plan added successfuly!")
        })
    } else if (type === "Week") {
        connection.query(addtoWeek, [req.user.id, planFrom, planTo, planName, planData, planNote ], (err, results) => {
          if (err) {
              console.error("Errer submitting week plan", err.message);
              return res.status(500).send("Errer submitting week plan", err.message)
          }
          console.log(" Week Plan added successfuly!");
          res.send(" Week Plan added successfuly!")
        })
    } else if (type === "Day") {
        connection.query(addtoDay, [req.user.id, planFrom, planTo, planName, planData, planNote ], (err, results) => {
          if (err) {
              console.error("Errer submitting day plan", err.message);
              return res.status(500).send("Errer submitting day plan", err.message)
          }
          console.log(" Day Plan added successfuly!");
          res.send(" Day Plan added successfuly!")
        })
    } 
  
})

app.get("/select-user", authenticateJWT, (req, res) => {
    const requestId = Math.random().toString(36).substring(7);
    if (!req.user || !req.user.id) {
        console.error(`[${requestId}] Error: User ID is missing or invalid`);
        return res.status(401).json({ error: "Unauthorized: Invalid or missing user ID" });
    }
    if (!req.user || !req.user.id) {
        console.error("Error: User ID is missing or invalid");
        return res.status(401).json({ error: "Unauthorized: Invalid or missing user ID" });
    }

    const selectUser = `SELECT * FROM Users WHERE user_id = ?`;
    
    connection.query(selectUser, [req.user.id], (err, results) => {
        if (err) {
            console.error("Error fetching user data: " + err.message);
            return res.status(500).json({ error: "Error fetching user data" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "No user found!" });
        }

        console.log("User fetched successfully");
        res.json(results[0]);
    });
});
app.get("/all-user", (req, res) => {
       
    

    const selectUser = `SELECT * FROM Users`;
    
    connection.query(selectUser, (err, results) => {
        if (err) {
            console.error("Error fetching user data: " + err.message);
            return res.status(500).json({ error: "Error fetching user data" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "No user found!" });
        }

        console.log("User fetched successfully");
        res.json(results);
    });
});

app.get("/select-day-analysis", authenticateJWT, (req, res) => {
    const requestId = Math.random().toString(36).substring(7);
    if (!req.user || !req.user.id) {
        console.error(`[${requestId}] Error: User ID is missing or invalid`);
        return res.status(401).json({ error: "Unauthorized: Invalid or missing user ID" });
    }
    if (!req.user || !req.user.id) {
        console.error("Error: User ID is missing or invalid");
        return res.status(401).json({ error: "Unauthorized: Invalid or missing user ID" });
    }

    const selectDayAnalysis = `SELECT * FROM DayPlans WHERE user_id = ? ORDER BY day_id DESC LIMIT 1`;
    
    connection.query(selectDayAnalysis, [req.user.id], (err, results) => {
        if (err) {
            console.error("Error fetching Day Analysis data: " + err.message);
            return res.status(500).json({ error: "Error fetching Day Analysis data" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "No Day Analysis data found for this user" });
        }

        console.log("Day Analysis data fetched successfully");
        res.json(results[0]);
    });
});

app.put("/update-analysis/:id", authenticateJWT, (req, res) => {
  const { id } = req.params;
  const { dayAnaData, finalNote } = req.body;
 const userId = req.user.id;
 let realId = id.slice(0, -1);
 
  Promise.all([
    new Promise((resolve, reject) => {

        connection.query('SELECT * FROM TermPlans WHERE user_id = ? ORDER BY term_id DESC LIMIT 1 ', [userId], (error, results) => {
             if (error) {
                return res.status(500).json({ error: 'Database error' });
            }

            const termId = results[0].term_id;
            const termData = results[0].termAnalysis_data;
            const termDataArray = termData? termData.split(' | ') : [];
            const termAnaArray = dayAnaData? dayAnaData.split(' | ') : [];
            const combinedData = termAnaArray.map((item, index) => {
                let realItem = item.split(', ')
                let taskName = realItem[0]
                let taskStatus = realItem[1]
                const termSplited = termDataArray.filter(old => old.includes(`${taskName}, `))[0]?.split(', ') || [];
                 if (termSplited.length !== 0) {
                      let oldStatus = termSplited[1]
                      let addedStatus = parseInt(oldStatus) + parseInt(taskStatus)
                    return `${taskName}, ${addedStatus + taskStatus.replace(/^\d+/, '')}`
                 }else{
                  return item;
                 }   
            }).join(' | ')

            console.log(combinedData);
            
            if (!termId) {
                return res.status(404).json({ message: 'No term plans found for this user.' });
            }
 
            const addToTermAna = `UPDATE TermPlans SET termAnalysis_data = ?, termAnalysis_note = ? WHERE term_id = ? AND user_id = ?`;

            connection.query(addToTermAna, [combinedData, finalNote, termId, userId], (err, results) => {
              if (err) return reject("Error submitting Term Analysis data: " + err.message);
              resolve("Term Analysis data submitted successfully");
      });
      })
    }),
    new Promise((resolve, reject) => {

        connection.query('SELECT * FROM MonthPlans WHERE user_id = ? ORDER BY month_id DESC LIMIT 1', [userId], (error, results) => {
             if (error) {
                return res.status(500).json({ error: 'Database error' });
            }
            const monthId = results[0].month_id;
            const monthData = results[0].monthAnalysis_data;
            const monthDataArray = monthData? monthData.split(' | ') : [];
            const monthAnaArray = dayAnaData? dayAnaData.split(' | ') : [];
            const combinedData = monthAnaArray.map((item, index) => {
                let realItem = item.split(', ')
                let taskName = realItem[0]
                let taskStatus = realItem[1]
                const monthSplited = monthDataArray.filter(old => old.includes(`${taskName}, `))[0]?.split(', ') || [];
                 if (monthSplited.length !== 0) {
                      let oldStatus = monthSplited[1]
                      let addedStatus = parseInt(oldStatus) + parseInt(taskStatus)
                    return `${taskName}, ${addedStatus + taskStatus.replace(/^\d+/, '')}`
                 }else{
                  return item;
                 }   
            }).join(' | ')

            console.log(combinedData);
            if (!monthId) {
                return res.status(404).json({ message: 'No term plans found for this user.' });
            }
 
            const addToMonthAna = `UPDATE MonthPlans SET monthAnalysis_data = ?, monthAnalysis_note = ? WHERE month_id = ? AND user_id = ?`;

            connection.query(addToMonthAna, [combinedData, finalNote, monthId, userId], (err, results) => {
              if (err) return reject("Error submitting Month Analysis data: " + err.message);
              resolve("Month Analysis data submitted successfully");
      });
      })
    }),
    new Promise((resolve, reject) => {

      connection.query('SELECT * FROM WeekPlans WHERE user_id = ? ORDER BY week_id DESC LIMIT 1', [userId], (error, results) => {
          if (error) {
              return res.status(500).json({ error: 'Database error' });
          }

          const weekId = results[0].week_id;
            const weekData = results[0].weekAnalysis_data;
            const weekDataArray = weekData? weekData.split(' | ') : [];
            const weekAnaArray = dayAnaData? dayAnaData.split(' | ') : [];
            const combinedData = weekAnaArray.map((item, index) => {
                let realItem = item.split(', ')
                let taskName = realItem[0]
                let taskStatus = realItem[1]
                const weekSplited = weekDataArray.filter(old => old.includes(`${taskName}, `))[0]?.split(', ') || [];
                 if (weekSplited.length !== 0) {
                      let oldStatus = weekSplited[1]
                      let addedStatus = parseInt(oldStatus) + parseInt(taskStatus)
                    return `${taskName}, ${addedStatus + taskStatus.replace(/^\d+/, '')}`
                 }else{
                  return item;
                 }   
            }).join(' | ')

            console.log(combinedData);

          if (!weekId) {
              return res.status(404).json({ message: 'No week plans found for this user.' });
          }
  
      const addToWeekAna = `UPDATE WeekPlans SET weekAnalysis_data = ?, weekAnalysis_note = ? WHERE week_id = ? AND user_id = ?`;

      connection.query(addToWeekAna, [combinedData, finalNote, weekId, userId], (err, results) => {
        if (err) return reject("Error submitting Week Analysis data: " + err.message);
        resolve("Week Analysis data submitted successfully");
      });
      })
    }),
    new Promise((resolve, reject) => {

      const deleteDayData = `DELETE FROM DayPlans WHERE day_id = ? AND user_id = ? LIMIT 1`;
      connection.query(deleteDayData, [realId, userId], (err, results) => {
        if (err) return reject("Error deleting day data: " + err.message);
        resolve("Data data deleted successfully");
      });
    })
  ])
  .then(results => {
    res.send("All analysis data submitted successfully!");
  })
  .catch(error => {
    res.status(500).send(error);
  });
});

app.get('/select-term-data',authenticateJWT, (req, res) =>{
    let selectFromTerm = `SELECT * FROM TermPlans  WHERE user_id = ? ORDER BY term_id DESC`;
    connection.query(selectFromTerm, [req.user.id], (err, results, feilds) => {
      if (err) {
        console.error("Error fetching Term data: " + err.message);
        return res.status(500).send("Error fetching Term data");
      }
      console.log("Term data fetched successfully");
      res.json(results);
    })
})

app.get('/select-month-data',authenticateJWT, (req, res) =>{

    let selectFromMonth = `SELECT * FROM MonthPlans  WHERE user_id = ? ORDER BY month_id DESC`;
    connection.query(selectFromMonth, [req.user.id], (err, results, feilds) => {
      if (err) {
        console.error("Error fetching Month data: " + err.message);
        return res.status(500).send("Error fetching Month data");
      }
      console.log("Month data fetched successfully");
      res.json(results);
    })
})

app.get('/select-week-data', authenticateJWT, (req, res) =>{
    let selectFromWeek = `SELECT * FROM WeekPlans WHERE user_id = ? ORDER BY week_id DESC`
    connection.query(selectFromWeek, [req.user.id], (err, results, feilds) => {
      if (err) {
        console.error("Error fetching Week data: " + err.message);
        return res.status(500).send("Error fetching Week data");
      }
      console.log("Week data fetched successfully");
      res.json(results);
    })
})

app.listen(4040, () => console.log("listening on port http://localhost:4040"));