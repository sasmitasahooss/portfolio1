import React from 'react'
import Page from './Pages/Page'
import Photo from './Pages/Photo'
import Lastpage from './Pages/Lastpage'

const App = () => {
  return (
    <>
    <div className='flex'>
      <Page />
      <Photo />
    </div>
    <br />
    <Lastpage />
    </>
    
  )
}

export default App
