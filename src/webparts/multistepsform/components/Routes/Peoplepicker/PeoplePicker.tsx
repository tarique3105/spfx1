import * as React from 'react';
import {  PeoplePicker, PrincipalType } from "@pnp/spfx-controls-react/lib/PeoplePicker";
import { IFormState } from '../../../../../Commonmethods/IFormState';
import { IMultistepsformProps } from '../../IMultistepsformProps';
import { handleManagerPicker,handleAdminPicker } from '../../../../../Commonmethods/PeoplePickerHandler';
import { useHistory } from 'react-router-dom';
import { PrimaryButton } from '@fluentui/react';
interface IStep2Props extends IMultistepsformProps{
    formdata:IFormState;
    setFormData:React.Dispatch<React.SetStateAction<IFormState>>
}

const Step2_PeoplePicker:React.FC<IStep2Props>=({context,formdata,setFormData})=>{
    const history=useHistory();

    return(
        <>
        {/* Admin */}
        <PeoplePicker
    key={`admin-${formdata.Admin}`}       
    context={context as any}
    titleText="Admin"
    personSelectionLimit={1}
    showtooltip={true}
    onChange={(item)=>handleAdminPicker(item,setFormData)}
    principalTypes={[PrincipalType.User]}
    resolveDelay={1000} 
    ensureUser={true}
    defaultSelectedUsers={formdata.Admin ? [formdata.Admin] : []}
    webAbsoluteUrl={context.pageContext.web.absoluteUrl}
    />
    {/* Manager */}
     <PeoplePicker
     key={`manager-${(formdata.Manager ?? []).join(";")}`}  // ✅ ADD
    context={context as any}
    titleText="Manager"
    personSelectionLimit={3}
    showtooltip={true}
    onChange={(item)=>handleManagerPicker(item,setFormData)}
    principalTypes={[PrincipalType.User]}
    resolveDelay={1000} 
    ensureUser={true}
    defaultSelectedUsers={formdata.Manager??[]}
    webAbsoluteUrl={context.pageContext.web.absoluteUrl}
    />

    <br/>
    <PrimaryButton
    text='Back'
    iconProps={{iconName:'back'}}
    onClick={()=>history.push("/step1")}
    /> &nbsp;&nbsp;&nbsp; 
     <PrimaryButton
    text='Next'
    iconProps={{iconName:'Next'}}
    onClick={()=>history.push("/step3")}
    style={{marginLeft:10}}
    /> 
        </>
    )
}
export default Step2_PeoplePicker;