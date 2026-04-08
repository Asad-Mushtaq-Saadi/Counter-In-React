import React, { useState } from 'react'
import Styles from './Counter.module.css'

const Counter = () => {



    let [num, setfirst] = useState(0)

    function increment(){
       num++
       setfirst(num)
    }

    function decrement(){
        num--
        if (num <= 0) num=0
        setfirst(num)
        
    }

    function reset(){
        num = 0
        setfirst(num)
        
    }

    return (

        <div className={Styles.parent}>
            <div className={Styles.counter}>
                <button className={Styles.dec} onClick={decrement}>-</button>
                <h1>{num}</h1>
                <button className={Styles.inc} onClick={increment} >+</button>

            </div>
                <button  className={Styles.reset} onClick={reset}>Reset</button>
        </div>
    )
}

export default Counter
