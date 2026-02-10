import * as React from 'react';

import type { IMultistepsformProps } from './IMultistepsformProps';

import { useFormHandler } from '../../../Commonmethods/FormEventHandler';
import { Dialog } from '@microsoft/sp-dialog';
import { CommonServiceApiClass } from '../../../Commonservice/Commonserviceapi';
import FormRouter from './Routes/FormRouter/FormRouter';

const Multistepsform:React.FC<IMultistepsformProps>=(props)=>{
  // -------------------
  // /Initial State
  // ---------------------\

  const {
    formdata,
    setFormData,
    handleSubmit
  }=useFormHandler({
    Name:"",
    Age:"",
    Email:"",
    FullAddress:"",
    Salary:"",
    Score:1,
    Permission:false,
    Admin:"",
    AdminId:0,
    Manager:[],
    ManagerId:[],
    Skills:[],
    Department:"",
    Gender:"",
    City:"",
    DOB:""

  })
  const [attachments,setAttachments]=React.useState<File[]>([]);
  // Create function
const createFormData=async()=>{
  try{
const _service =new CommonServiceApiClass(props.siteurl);
const result=await _service.addItems(formdata)
const itemId=result.data.Id;
await _service.uploadAttachments(itemId,attachments)

Dialog.alert(`Item created with id :${result.data.Id}`);
console.log(result);
setFormData({
  Name:"",
    Age:"",
    Email:"",
    FullAddress:"",
    Salary:"",
    Score:1,
    Permission:false,
     Admin:"",
    AdminId:0,
    Manager:[],
    ManagerId:[],
    Skills:[],
    Department:"",
    Gender:"",
    City:"",
    DOB:""
});
setAttachments([]);
  }
  catch(err){
console.log("Error while creating item",err);
 Dialog.alert("Error while creating item");
  }
}
return(
  <>
  
  <FormRouter
  {...props}
  formdata={formdata}
  setFormdata={setFormData}
  handleSubmit={handleSubmit}
  attachments={attachments}
  setAttachments={setAttachments}
  createFormData={createFormData}
  /></>
)
}

export default Multistepsform;