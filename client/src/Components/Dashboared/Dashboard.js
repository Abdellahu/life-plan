import React from 'react'
import Analysis from './Analysis'

function Dashboard() {
  return (
    <>
    <section class="dashboared signedInDash">
      <div class="dashWrapper">
        <div class="dash-desc">
          <p class="book1">🚀</p>
          <p class="books">
            Here is Your <em class="emPhasise">Progress! </em>
          </p>
        </div>
        <div class="dash-list">
          <div class="dash-term container">
            <div id="dashTerm-wrapper" class="dashTerm-wrapper">
              <Analysis />
            </div>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}

export default Dashboard