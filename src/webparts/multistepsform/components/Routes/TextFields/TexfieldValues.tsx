import * as React from 'react';
import { PrimaryButton, TextField } from '@fluentui/react';
import {useHistory} from 'react-router-dom';
import { IFormState } from '../../../../../Commonmethods/IFormState';

interface IStep1Props{
    formdata:IFormState;
    handleSubmit:(field:keyof IFormState,value:any)=>void;

}

const Step1_TextFields:React.FC<IStep1Props>=({formdata,handleSubmit})=>{
    const history=useHistory();
    return(
        <>
        <TextField
        label='Name'
        value={formdata.Name}
        onChange={(_,val)=>handleSubmit("Name",val??"")}
        />
         <TextField
        label='Age'
        value={formdata.Age}
        onChange={(_,val)=>handleSubmit("Age",val??"")}
        />
         <TextField
        label='Salary'
        value={formdata.Salary}
        onChange={(_,val)=>handleSubmit("Salary",val??"")}
        />
        <br/>
        <PrimaryButton
        text='Next'
        //onClick={()=>history.push("/step2")}
        onClick={()=>{if (!formdata.Name || formdata.Name.trim() === "") {
      alert("Name is required");
      return;
     }
      history.push("/step2");}}
        style={{marginTop:20}}
        iconProps={{iconName:"next"}}
        />
        </>
    )
}
export default Step1_TextFields;
