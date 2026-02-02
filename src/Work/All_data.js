import React, { useEffect, useState } from 'react'
import Intro from './Intro'
import Buttons from './Buttons'

function All_data() {
    const [currency, setCurrency] = useState('EURUSD')

    const collection = {currency, setCurrency}
  return (
    <div style={{height:'100%', width:'100%'}}>
        <div>
            <Buttons collection={collection}  />
        </div>
        <Intro collection={collection} />
        
    </div>
  )
}

export default All_data