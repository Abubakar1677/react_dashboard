import React from 'react'
import "../styles/Components.css"

export const DailyNews = () => {
  return (
    <div>
         <section className='dailyNews'>
            <div>
                <h2 style={{color:'rgb(117, 48, 245)'}}>Daily News</h2>
            </div>


            
                <span className='news-box'>
                <span className='inst-details'>
                    <div className='inst-name'>
                        <h4 style={{margin:'2px'}}>Registration on progress! ...</h4>
                        
                    </div>
                </span>
            </span>

                <span className='news-box'>
                    <span className='inst-details'>
                        <div className='inst-name'>
                            <h4 style={{margin:'2px'}}>Acceptance letter released! ...</h4>
                            
                        </div>
                    </span>
                </span>

           


            
            <span>
                    <p style={{color:'rgb(117, 48, 245)',fontWeight:'900'}}>See all</p>

            </span>


        </section>
    </div>
  )
}
