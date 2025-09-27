import React from 'react'
import './MainContainer.scss'

const MainContainer = () =>{
    return(
        <div className="main-container">
            <div className="img-container">
                <img src="/batman-log.jpg" alt="batman-logo" />
            </div>

            <div className="container">
                <h1>Improve your front end skills by building projects</h1>
                <p>Scan the QR code to visit Frontend Mentor and take your coding skills
          to next level</p>
            </div>
        </div>
    )
}

export default MainContainer;