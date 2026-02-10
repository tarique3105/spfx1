import * as React from 'react';
import { IFormState } from '../../../../../Commonmethods/IFormState';
import { IMultistepsformProps } from '../../IMultistepsformProps';
import { useHistory } from 'react-router-dom';
import { ChoiceGroup, Dropdown, PrimaryButton } from '@fluentui/react';
import { handleSkillsChange } from '../../../../../Commonmethods/OnSkillsChangeHandler';


interface IStep4Props extends IMultistepsformProps{
    formdata:IFormState;
    handleSubmit:(field:keyof IFormState,value:any)=>void;
    setFormdata:React.Dispatch<React.SetStateAction<IFormState>>
}

const Step4_Dropdowns:React.FC<IStep4Props>=({
    formdata,
    handleSubmit,
    setFormdata,
    genderoptions,
    citiesoptions,
    dropdownoptions,
    skillsoptions
})=>{
    const history=useHistory();
    return(
        <>
        {/* Department */}
        <Dropdown
    label='Department'
    options={dropdownoptions}
    placeholder='--select--'
    selectedKey={formdata.Department}
    onChange={(_,options)=>handleSubmit("Department",options?.key as string)}
    />
    {/* Gender */}
       <ChoiceGroup
    label='Gender'
    options={genderoptions}
 
    selectedKey={formdata.Gender}
    onChange={(_,options)=>handleSubmit("Gender",options?.key as string)}
    />
{/* City */}
   <Dropdown
    label='City'
    options={citiesoptions}
    placeholder='--select--'
    selectedKey={formdata.City}
    onChange={(_,options)=>handleSubmit("City",options?.key as string)}
    />
    {/* Multiselect dropdown */}

       <Dropdown
    label='Skills'
    options={skillsoptions}
    placeholder='--select--'
    defaultSelectedKeys={formdata.Skills}
    onChange={(_,options)=>handleSkillsChange(options!,formdata,setFormdata)}
    />
    <br/>
     <PrimaryButton
        text='Back'
        iconProps={{iconName:'back'}}
        onClick={()=>history.push("/step3")}
        />
        &nbsp;  &nbsp;  &nbsp;  &nbsp;
        <PrimaryButton
                text='Next'
                onClick={()=>history.push("/step5")}
                style={{marginTop:20}}
                iconProps={{iconName:"next"}}
                />
        </>
    )
}

export default Step4_Dropdowns