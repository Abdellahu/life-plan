import React, { useState, useEffect } from 'react'
import axios from 'axios'

function DayAnalysis() {
  let [dayAnaData, setDayAnaData] = useState('')
  const [finalNote, setFinalNote] = useState('')
  const [daily, setDaily] = useState({});
  const [dataArray, setDataArray] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);
  
  let [dayAnaArray, setDayAnaArray] = useState([])

  useEffect(() => {
      const fetchData = async () => {
        try {
           const token = localStorage.getItem('token');
           console.log(token);
          const response = await axios.get('http://localhost:4040/select-day-analysis', {
            headers: { Authorization: "Bearer " + token },
              });
          console.log("API Daily Response data", response.data);
          setDaily(response.data);
        } catch (err) {
          console.error('Error fetching Daily data:', err);
        }
      }; 
      fetchData();
    }, []);

  useEffect(() => {
    if (daily.day_data) {
      setDataArray(
        daily.day_data.split(" | ").map(item => item.split(", "))
      )}
      setEditingItemId(daily.day_id)
    setFinalNote(daily ? daily.day_note : '')
  }, [daily]);
     
  const handleSubmit = async (e) => {
         e.preventDefault()
          
          try{
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:4040/update-analysis/${editingItemId},`, {
              dayAnaData: dayAnaData,
              finalNote: finalNote  
            }, {
              headers: { Authorization: "Bearer " + token },
            })
            setEditingItemId('')
            setDayAnaData('') 
            setFinalNote('')
          }
          catch (err) {
          alert(`Error submitting data: ${err.message}`);
          console.error(err);
          }
      }

console.log(daily);
  return (
     <div className="dailyAnalysis">
      {daily.day_data? (
        <div id="dashDay-wrapper" className="dashDay-wrapper">
            <div className="termRound homeTerm">
              <div id="dayClick">
                <div className="homeTitle-flex dayToggler">
                  <p className="planTitle">E. Daily <em className="emPhasise">Analysis</em></p>
                  <p className="planToggler">📌</p>
                </div>
                <div  className="inputFlex">
                  <div className="inputGap">
                    <label>Day No: </label>
                    <input value={daily.day_number} id="dayNo" className="from dayNo" type="text" disabled /><br />
                    <label className="toText"><em className="emPhasise">Date: </em></label>
                    <input value={daily.date} id="dayDateCheck" className="to" type="text" disabled/> <br />
                    <label className="toText">Day: </label>
                    <p className="dayWeek">{daily.day_name}</p>
                  </div>
                </div>
                </div>
                   <div id="dayShow" className="dash-termPart">
                    <div className="dashAnalizeList">
                    <div className="labels row">
                        <p className="col-1 col">No</p>
                        <p className="col">Task</p>
                        <p className="col">Quantity</p>
                        <p className="col">Description</p>
                        <p className="col">Check</p>                                       
                    </div>
                      {dataArray.map((item, index) => (
                        <div key={index} className="analysisDaily inputs row">
                          <div className="col col-1">
                            <input type="text" id="dayCkeckNo" value={item[0]} disabled/>
                          </div>
                          <div className="col">
                          <input type="text" id="dayCkeckTime" value={item[1]} disabled/>
                          </div>
                          <div className="col">
                          <input type="text" id="dayCkeckTask" value={item[2]} disabled/>
                          </div>
                          <div className="col">
                          <input type="text"  value={item[3]} disabled/>
                          </div>
                          <div className="col">
                              <input id="dayCkeckQuaDesc" 
                                     type="text" 
                                     value={dayAnaArray[index] || ""} 
                                     onChange={e => {
                                      const newData = [...dayAnaArray];
                                      newData[index] = e.target.value;
                                      setDayAnaArray(newData);

                                      // Build the dayAnaData string as you type
                                      const pairs = dataArray.map((item, idx) => `${item[1]}, ${newData[idx] || ""}`);
                                      setDayAnaData(pairs.join(" | "));
                                      }} />
                            </div>
                        </div>
                      )) }
                  </div>
                  <div className="GeneralAnalysis"> 
                    <div className="description">
                      <label for="">Update Note (Optional): </label><br />
                      <textarea
                      className="addNote"
                      name=""
                      id="dayCheckNote"
                      value={finalNote}
                      onChange={(e) => setFinalNote(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                  
                  </div> 
              <div id="dayCheckSubmitBtn" className="submits">
                <button onClick={handleSubmit} id="submitDaylyCheck" className="submitTask">Submit</button><br />
              </div>
            </div> 
        </div>
        ):(<div></div>)}
      </div>
  )
}

export default DayAnalysis