import React from 'react'
import "../styles/Components.css"
import incomeIcon from '../images/coins.png'
import expIcon from '../images/expense.png'
import totalIcon from "../images/total.png"

export const Finance = () => {
  return (
    <div>
        <section style={{display:'flex', flexDirection:'column', borderBlockEnd:'1px solid rgb(117, 48, 245)', marginTop:'10px', borderRadius:'20px'}}>
            <span style={{display:'flex', alignItems:'center'}}>
                <h2 style={{color:'rgb(117, 48, 245)',fontWeight:'600', margin:'0 auto'}}>Student's Finance</h2>
            </span>
        <span style={{display:'flex', gap:'10px', justifyContent:'center',padding:'10px'}}>
                <div className='income'>
                    <img src={incomeIcon} alt='income' className='pro-img' />
                    <p>Income</p>
                </div>
                <div className='expense'>
                    <img src={expIcon} alt='expense'className='pro-img'  />
                    <p>Expense</p>

                </div>
                <div className='total'>
                    <img src={totalIcon} alt='total'  className='pro-img'/>
                    <p>Total</p>

                </div>
        </span>
   
    </section>
</div>
  )
}
