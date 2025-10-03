import React from 'react'
import EachPlan from './EachPlan'
import DayAnalysis from './DayAnalysis'

function Plan() {
  return (
    <>
    <section className="home signedInHome">
      <div className="homeWrapper container">
        <div className="homeDesc">
          <p className="book1">📚</p>
          <p className="books">Lets <em className="emPhasise">Plan</em> Here!</p>
        </div>
        <EachPlan type="Term" />
        <EachPlan type="Month" />
        <EachPlan type="Week" />
        <EachPlan type="Day" />

        <DayAnalysis />
      </div>
    </section>
    </>
  )
}

export default Plan