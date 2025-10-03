import React, { useState, useEffect } from 'react'
import axios from 'axios'

function EachPlan(props) {
  const [showForm, setShowForm] = useState(false);
  const handleToggle = () => setShowForm(v => !v);
  const [planFrom, setPlanFrom] = useState('')
  const [planTo, setPlanTo] = useState('')
  const [planName, setPlanName] = useState('')
  const [planData, setPlanData] = useState('')
  const [planNote, setPlanNote] = useState('')
  const [type, setType] = useState('')
  const [rows, setRows] = useState([
  { no: 1, task: "", quantity: "", desc: "" }
]);

  const handleSubmit = async (e) => {
       e.preventDefault()
        try{
          const token = localStorage.getItem('token');
          await axios.post("http://localhost:4040/add-plan", {
            planFrom: planFrom,
            planTo: planTo,
            planName: planName,
            planData: planData,
            planNote: planNote,
            type: type 
          }, {
            headers: { Authorization: 'Bearer ' + token },
          })
          setPlanFrom('') 
          setPlanTo('')
          setPlanName('')
          setPlanData('')
          setPlanNote('')
          setType('')
        }
        catch (err) {
        alert(`Error submitting data: ${err.message}`);
        console.error(err);
        }
    }

    
   const addRow = () => {
    setRows(prevRows => [
      ...prevRows,
      { no: prevRows.length + 1, task: "", quantity: "", desc: "" }
    ]);
  };
 
  useEffect(() => {
    setPlanData(
      rows.map(row => [row.no, row.task, row.quantity, row.desc].join(", ")).join(" | ")
    );
  }, [rows]);
    
    
   return (
    <div className="homeTerm">
          <div className="homeTitle-flex termToggler" onClick={handleToggle} style={{cursor: 'pointer'}}>
            <p className="planTitle">
               {props.type==="Term"? `A. ${props.type}`:props.type==="Month"?`B. ${props.type}`:props.type==="Week"? `C. ${props.type}`:`D. ${props.type}`} <em className="emPhasise">Plan</em>
            </p>
            <p className="planToggler">📌</p>
          </div>
          {showForm && (
          <form onSubmit={handleSubmit} className="termForm termWrapper">
            {props.type==="Term"? 
            (<div>
              <p className="termLength">⛵️ <em className="emPhasise">Term</em> length</p>
            <div className="inputFlex">
              <div className="inputGap">
                <label>From: </label>
                <input className="from" id="termPlanFrom" type="date" value={planFrom} onChange={(e) => setPlanFrom(e.target.value)} /><br />
                <label className="toText"><em className="emPhasise">To: </em></label>
                <input className="to" id="termPlanTo" type="date" value={planTo} onChange={(e) => setPlanTo(e.target.value)} />
                <label className="toText"><em className="emPhasise">Name: </em></label>
                <input className="to" id="termPlanTo" type="text" value={planName} onChange={(e) => setPlanName(e.target.value)} />
              </div>
              <div className="seeCalender">
                <a href="#homeCalender">See <em className="emPhasise">Calender</em></a>
              </div>
            </div>
            </div>): props.type==="Month"? (<div>
              <p class="termLength">
              ⛵️ <em class="emPhasise">Month</em> length
            </p>
            <div class="inputFlex">
              <div class="inputGap">
                <label>From: </label>
                <input id="monthPlanFrom" class="from" type="date" value={planFrom} onChange={(e) => setPlanFrom(e.target.value)} /><br />
                <label class="toText"><em class="emPhasise">To: </em></label>
                <input id="monthPlanTo" class="to" type="date" value={planTo} onChange={(e) => setPlanTo(e.target.value)} /><br />
                <label>Month: </label>
                <input id="monthId" class="from month" type="month" value={planName} onChange={(e) => setPlanName(e.target.value)} /><br />
              </div>
              <div class="seeCalender">
                <a href="#homeCalender"
                  >See <em class="emPhasise">Calender</em></a
                >
              </div>
            </div>
            </div>): props.type==="Week"? (<div><p class="termLength">⛵️ <em class="emPhasise">Week</em> length</p>
            <div class="inputFlex">
              <div class="inputGap">
                <label>From: </label>
                <input id="weekPlanFrom" class="from" type="date" value={planFrom} onChange={(e) => setPlanFrom(e.target.value)} /><br />
                <label class="toText"><em class="emPhasise">To: </em></label>
                <input id="weekPlanTo" class="to" type="date" value={planTo} onChange={(e) => setPlanTo(e.target.value)} /><br />
                <label>Week: </label>
                <select name="" class="planSelect" id="weekId" value={planName} onChange={(e) => setPlanName(e.target.value)}>
                  <option value="">Select Week</option>
                  <option value="week1">Week 1</option>
                  <option value="week2">Week 2</option>
                  <option value="week3">Week 3</option>
                  <option value="week4">Week 4</option>
                  <option value="week5">Week 5</option>
                  <option value="week6">Week 6</option>
                </select>
              </div>
              <div class="seeCalender">
                <a href="#homeCalender">See <em class="emPhasise">Calender</em></a >
              </div>
            </div>
            </div>): (<div><p class="termLength">⛵️ <em class="emPhasise">Day</em></p>
            <div class="inputFlex">
              <div class="inputGap">
                <label>Day No: </label>
                <input id="dayNo" class="from dayNo" type="text" value={planFrom} onChange={(e) => setPlanFrom(e.target.value)} /><br />
                <label class="toText"><em class="emPhasise">Date: </em></label>
                <input id="dayDate" class="to" type="date" value={planTo} onChange={(e) => setPlanTo(e.target.value)} /> <br />
                <label class="toText">Day: </label>
                <select name="" class="planSelect" id="dayId" value={planName} onChange={(e) => setPlanName(e.target.value)}>
                  <option value="">Select Day</option>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thusday">Thusday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saterday">Saterday</option>
                  <option value="Sunday">Sunday</option>
                </select>
              </div>
              <div class="seeCalender">
                <a href="#homeCalender">See <em class="emPhasise">Calender</em></a
                >
              </div>
            </div>
            </div>)
            }
            <div className="labels row">
              <label className="col-1">No</label>
              <label className="col">Task</label>
              <label className="col">Quantity</label>
              <label className="col">Description</label>
            </div>
            {rows.map((row, idx) => (
                <div className="inputs rowT inputT row" key={row.no}>
                  <div className="col-1">
                    <input value={row.no} disabled type="text" />
                  </div>
                  <div className="col">
                    <input
                      value={row.task}
                      onClick={() => setType(props.type)}
                      onChange={e => {
                        const newRows = [...rows];
                        newRows[idx].task = (e.target.value).charAt(0).toUpperCase() + (e.target.value).slice(1)
                        setRows(newRows);
                      }}
                      type="text"
                    />
                  </div>
                  <div className="col">
                    <input
                      value={row.quantity}
                      onChange={e => {
                        const newRows = [...rows];
                        newRows[idx].quantity = e.target.value;
                        setRows(newRows);
                      }}
                      type="text"
                    />
                  </div>
                  <div className="col relative">
                    <input
                      value={row.desc}
                      onChange={e => {
                        const newRows = [...rows];
                        newRows[idx].desc = e.target.value;
                        setRows(newRows);
                      }}
                      type="text"
                    />
                  </div>
                </div>
              ))}
            <div className="buttons">
              <div onClick={addRow} className="addTask termRowBtn">Add Row</div>
              <br />
            </div>
            <div className="description">
              <label>Add Note (Optional): </label><br/>
              <textarea
                className="addNote"
                placeholder="Add Note Here ..."
                id="termPlanNote"
                value={planNote} 
                onChange={(e) => setPlanNote((e.target.value).charAt(0).toUpperCase() + (e.target.value).slice(1))}
              ></textarea>
            </div>
            <div className="submits">
              <button type="submit"  className="submitTask">Submit</button><br />
            </div>
          </form>
          )}
        </div>
  )
}

export default EachPlan