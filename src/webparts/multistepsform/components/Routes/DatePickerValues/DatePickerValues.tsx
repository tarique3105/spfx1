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
    onSelectDate={(date)=>setFormdata(prev=>({...prev,DOB:date}))}
    />
    <br/>
      <PrimaryButton
        text='Back'
        iconProps={{iconName:'back'}}
        onClick={()=>history.push("/step2")}
        />
    </>
)
}
export default Step3_Date;