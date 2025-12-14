import React from 'react'
import Education from '../Components/Education'
import Softskill from '../Components/Softskill'
import Technical from '../Components/Technical'
import Skillset from '../Components/Skillset'
import Interest from '../Components/Interest'
import Language from '../Components/Language'

const Lastpage = () => {
  return (
    <>
      <div className='main grid grid-cols-2 gap-2 bg-[#644ab8] mt-50 pl-40 h-screen rounded-r-[100px] w-[90%]'>
        <Education />
        <Softskill />
        <Technical />
        <Skillset />
        <Interest />
        <Language />
      </div>
    </>
  )
}

export default Lastpage
