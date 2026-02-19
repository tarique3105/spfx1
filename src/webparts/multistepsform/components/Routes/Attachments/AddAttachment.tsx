import * as React from 'react';
import { IFormState } from '../../../../../Commonmethods/IFormState';
import { IMultistepsformProps } from '../../IMultistepsformProps';
import { useHistory } from 'react-router-dom';
import { handleAttachment } from '../../../../../Commonmethods/AttachmentHandler';
import { PrimaryButton, TextField } from '@fluentui/react';


interface IStep5Props extends IMultistepsformProps{
    formdata:IFormState;
    setFormData:React.Dispatch<React.SetStateAction<IFormState>>
    attachments:File[];
    setAttachments:React.Dispatch<React.SetStateAction<File[]>>;
    createFormData:()=>Promise<void>;
}

const Step5_Attachments:React.FC<IStep5Props>=({
    formdata,
    setFormData,
    attachments,
    setAttachments,
    createFormData
})=>{
    const history=useHistory();
    return(
        <>
        <input
        type='file'
        multiple
        onChange={(e)=>handleAttachment(e,setAttachments)}
        />
        <TextField
        label='Full Address'
        value={formdata.FullAddress}
        multiline
        onChange={(_,e)=>
            setFormData(prev=>({...prev,FullAddress:e??""}))
        }
        />
        <br/>
         <PrimaryButton
                text='Back'
                iconProps={{iconName:'back'}}
                onClick={()=>history.push("/step4")}
                />
                &nbsp;  &nbsp;  &nbsp;  &nbsp;
                <PrimaryButton
                text='Submit'
                iconProps={{iconName:'save'}}
                onClick={async()=>{
                    await createFormData();
                }}
                />
        </>
    )
}
export default Step5_Attachments;