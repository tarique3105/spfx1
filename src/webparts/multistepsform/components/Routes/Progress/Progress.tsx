import * as React from 'react';

interface IPorgessProps{
    step:number;
}

const ProgressBar:React.FC<IPorgessProps>=({step})=>{
    const percent=Math.min(Math.max(step*20,0),100);
    return(
        <>
        <div style={{marginBottom:20}}>
            {/* Progress bar background */}
            <div
            style={{
                height:8,
                background:"#ddd",
                borderRadius:4,
                overflow:'hidden'
            }}
            >
                {/* progress fill */}
                <div
                style={{
                    width:`${percent}%`,
                    height:8,
                    background:'#0078d4',
                    transition:'0.4s ease'
                }}>

                </div>

            </div>
{/* step label */}
<p
style={{
    marginTop:5,
 fontWeight:500}}
>
    Step{step} of 5
</p>
        </div>
        </>
    )
}
export default ProgressBar;