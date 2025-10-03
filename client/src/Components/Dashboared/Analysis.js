import React, { useState, useEffect } from 'react'
import axios from 'axios'


function Analysis() {
  // Helper to get class name based on percent value
  const getPercentClass = (percent) => {
    let val = typeof percent === 'string' ? parseInt(percent) : percent;
    if (isNaN(val)) val = 0;
    if (val >= 100) return 'vHigh';
    if (val >= 80) return 'mHigh';
    if (val >= 60) return 'lHigh';
    if (val >= 40) return 'Low';
    if (val >= 20) return 'mLow';
    return 'vLow';
  };
  const [visibleIndexes, setVisibleIndexes] = useState([]);

  const handleToggle = (idx) => {
    setVisibleIndexes((prev) =>
      prev.includes(idx)
        ? prev.filter(i => i !== idx)
        : [...prev, idx]
    );
  };

  // Helper to calculate columns, rows, and percent for each item
  const getAnalysisData = (item) => {
    let columns = ['No', 'Task', 'Planned', 'Achieved', 'Total(%)'];
    let planned = [];
    let achieved = [];
    if (item.type === 'term') {
      planned = (item.term_data || '').split(' | ');
      achieved = (item.termAnalysis_data || '').split(' | ');
    } else if (item.type === 'month') {
      planned = (item.month_data || '').split(' | ');
      achieved = (item.monthAnalysis_data || '').split(' | ');
    } else if (item.type === 'week') {
      planned = (item.week_data || '').split(' | ');
      achieved = (item.weekAnalysis_data || '').split(' | ');
    }
    const rows = planned.map((plan, idx) => {
      const planArr = plan.split(', ');
      const planTask = planArr[1];
      const achArr = achieved.filter(ach => ach.includes(`${planTask}, `))[0]?.split(', ') || [];
      let ele1 = planArr[2]
      let ele2 = achArr[1]
      
      return {
        no: planArr[0] || '',
        task: planArr[1] || '',
        planned: planArr[2] + "(" + planArr[3] + ")" || '',
        achieved: achArr[1] || '',
        percent: planArr[2] && achArr[1] ? Math.round((parseInt(ele2) / parseInt(ele1)) * 100) + '%' : '0%'
      };
    });     
    let overallPercent = 0;
    if (rows.length > 0) {
      const percents = rows.map(r => parseInt(r.percent) || 0);
      overallPercent = Math.round(percents.reduce((a, b) => a + b, 0) / rows.length);
    }
    return { columns, rows, overallPercent };
  };
  const [allArray, setAllArray] = useState([])
  const [termData, setTermData] = useState([])
  const [monthData, setMonthData] = useState([])
  const [weekData, setWeekData] = useState([])
  const [analysisVisible, setAnalysisVisible] = useState(false)

    useEffect(() => {
      const token = localStorage.getItem('token');
      const fetchTerm = axios.get('http://localhost:4040/select-term-data', {
                headers: { Authorization: "Bearer " + token  },
            });
      const fetchMonth = axios.get('http://localhost:4040/select-month-data', {
                headers: { Authorization: "Bearer " + token },
            });
      const fetchWeek = axios.get('http://localhost:4040/select-week-data', {
                headers: { Authorization: "Bearer " + token  },
            });

            Promise.all([fetchTerm, fetchMonth, fetchWeek])
                .then(([termRes, monthRes, weekRes]) => {
                    setTermData(termRes.data);
                    setMonthData(monthRes.data);
                    setWeekData(weekRes.data);
                    if(termData.length!==0 || monthData.length!==0 || weekData.length!==0) {
                       setAnalysisVisible(true);

                    }

                    // Arrange: terms first, then months in term range, then weeks in month range (flat)
                    let arranged = [];
                    const months = monthRes.data;
                    const weeks = weekRes.data;
                    termRes.data
                        .sort((a, b) => new Date(a.term_from) - new Date(b.term_from))
                        .forEach(term => {
                            arranged.push({ ...term, type: 'term' });
                            // months in this term
                            months
                                .filter(month => {
                                    const mStart = new Date(month.month_from);
                                    const mEnd = new Date(month.month_to);
                                    const tStart = new Date(term.term_from);
                                    const tEnd = new Date(term.term_to);
                                    return mStart >= tStart && mEnd <= tEnd;
                                })
                                .sort((a, b) => new Date(a.month_from) - new Date(b.month_from))
                                .forEach(month => {
                                    arranged.push({ ...month, type: 'month' });
                                    // weeks in this month
                                    weeks
                                        .filter(week => {
                                            const wStart = new Date(week.week_from);
                                            const wEnd = new Date(week.week_to);
                                            const mStart = new Date(month.month_from);
                                            const mEnd = new Date(month.month_to);
                                            return wStart >= mStart && wEnd <= mEnd;
                                        })
                                        .sort((a, b) => new Date(a.week_from) - new Date(b.week_from))
                                        .forEach(week => {
                                            arranged.push({ ...week, type: 'week' });
                                        });
                                });
                        });
                    setAllArray(arranged);
                    console.log(arranged);
                    
                })
                .catch(err => {
                    console.error('Error fetching or arranging data:', err);
                });
    }, []);
 
  return (
    <div>
      {analysisVisible? (
        <div>
          { allArray.map((item, index) => {
            const { type } = item;
            const classNameGenemal = type === 'term' ? 'termGeneral' : type === 'month' ? 'monthGeneral' : 'weekGeneral';
            const { columns, rows, overallPercent } = getAnalysisData(item);
            return (
              <div key={index} className="termAnalysisContainer termRound homeTerm">
                <div
                  className={`termGeneral dashFlex-title ${classNameGenemal}`}
                  onClick={() => handleToggle(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <div>
                    <div className="analysisType dashTitle">{type.charAt(0).toUpperCase() + type.slice(1)} Analysis</div>
                    <div className="analysisDate">
                      {type === 'term' && (
                        <div className='toLft'>
                          <span className='toFirst'><em className="emPhasise">From: {new Date(item.term_from).toLocaleDateString()}</em></span>
                          <span><em className="emPhasise">To: {new Date(item.term_to).toLocaleDateString()}</em></span><br/>
                          <span className='partName'>{item.term_name}</span>
                        </div>
                      )}
                      {type === 'month' && (
                        <div className='toLft'>
                          <span className='toFirst'><em className="emPhasise">From: {new Date(item.month_from).toLocaleDateString()}</em></span>
                          <span><em className="emPhasise">To: {new Date(item.month_to).toLocaleDateString()}</em></span><br/>
                          <span className='partName'>{item.month_name}</span>
                        </div>
                      )}
                      {type === 'week' && (
                        <div className='toLft'>
                          <span className='toFirst'><em className="emPhasise">From: {new Date(item.week_from).toLocaleDateString()}</em></span>
                          <span><em className="emPhasise">To: {new Date(item.week_to).toLocaleDateString()}</em></span><br/>
                          <span className='partName'>{item.week_name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="progress-bar-container ">
                    <div className="progress-bar">
                      <div
                        className="progress"
                        style={{ width: `${overallPercent}%` }}
                      ></div>
                    </div>
                    <div className="progress-text">
                      <span className="progress-value">{overallPercent}%</span>
                    </div>
                  </div>
                  <p className="dashTitleIcon planToggler">📌</p>
                </div>
                {visibleIndexes.includes(index) && (
                  <div className="analysisDetails">
                    <div className="analysis-details">
                      <div className="analysis-table">
                        <div className="anaTitle row">
                          {columns.map(col => (
                            <p className="col" key={col}>{col}</p>
                          ))}
                        </div>
                        {rows.map((row, idx) => (
                          <div  key={idx} className={`row ${idx % 2===0? "": "anaList2"}`}>
                            <p className="col">{row.no}</p>
                            <p className="col">{row.task}</p>
                            <p className="col">{row.planned}</p>
                            <p className="col">{row.achieved}</p>
                            <p className={`col ${getPercentClass(row.percent)}`}>{row.percent}</p>
                          </div>
                        ))}
                      </div>
                      <div className="GeneralAnalysis">
                        <div className="generalPercent" >
                          <p>General Performance: <em className={`perEm ${getPercentClass(overallPercent)}`}>{overallPercent}%</em></p>
                        </div>
                        <div className="initial">
                          <p className="initialText">Initial Note:</p>
                          <p className="initialNote">{item.term_note || item.month_note || item.week_note || 'here is your initial note...'}</p>
                        </div>
                        <div className="final">
                          <p className="finalText">Final Note:</p>
                          <p className="initialNote">{item.termAnalysis_note || item.monthAnalysis_note || item.weekAnalysis_note || 'Here is your final note'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
       </div>):
          (<div class="empity">
              <p class="emptyText">No Plan Yet!</p>
          </div>
          )}
       </div> 
  )
}

export default Analysis