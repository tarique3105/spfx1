import * as React from 'react';
import type { IMyfirstwebpartProps } from './IMyfirstwebpartProps';
import ButtonFile from './Buttonfile';
import Counter from './counter'
//import UseMemoHooks from './Usememo'

const FunctionalForm :React.FC<IMyfirstwebpartProps>=(props)=>{
  return(
    <>
    <p>I am spfx webpart</p>
    {props.userDisplayName}
     <ButtonFile/>
     <Counter/>
    
    </>
  )
}
export default FunctionalForm ;