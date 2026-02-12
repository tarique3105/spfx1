import * as React from 'react';
import { IFormState } from '../../../../../Commonmethods/IFormState';
import { IMultistepsformProps } from '../../IMultistepsformProps';
import { useHistory } from 'react-router-dom';
import { DatePicker, PrimaryButton } from '@fluentui/react';
import { DateFormate, DatePickerStrings } from '../../../../../Commonmethods/DateFormatting';

interface IStep3Props extends IMultistepsformProps{
    formdata:IFormState;
    setFormdata:React.Dispatch<React.SetStateAction<IFormState>>
}

const Step3_Date:React.FC<IStep3Props>=({setFormdata})=>{
    const history=useHistory();
return(
    <>
    <DatePicker
    label="DOB"
    formatDate={DateFormate}
    strings={DatePickerStrings}
   
    onSelectDate={(date)=>setFormdata(prev=>({...prev,DOB:date||null}))}
    />
    <br/>
      <PrimaryButton
        text='Back'
        iconProps={{iconName:'back'}}
        onClick={()=>history.push("/step2")}
        />
         &nbsp;&nbsp;&nbsp; 
             <PrimaryButton
            text='Next'
            iconProps={{iconName:'Next'}}
            onClick={()=>history.push("/step4")}
            style={{marginLeft:10}}
            /> 
    </>
)
}
export default Step3_Date;