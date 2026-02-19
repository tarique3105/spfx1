import {Web} from "@pnp/sp/presets/all";
import { SET_BAR,SET_BUBBLE,SET_DOUGHNUT,SET_LINE,SET_PIE,SET_LOADING } from "./types";
import { ListNames } from "../../../Enum/IListService";


export const loadCharts=(siteurl:string)=>{
    return async(dispatch:any)=>{
        dispatch({type:SET_LOADING,payload:true});

        const web=Web(siteurl);
        //read list
        const items=await web.lists.getByTitle(ListNames.CharList).items.get();

        //Bar 
        dispatch({
            type:SET_BAR,
            payload:{
                labels:items.map(i=>i.Title),
                datasets:[{
                    labels:"Sales",
                    data:items.map(i=>i.Sales),
                    backgroundColor:["#36A2EB","#FF6384","#FFCE56","#4BC0C0"]
                }]
            }
        });
        //PIE cHART
         dispatch({
            type:SET_PIE,
            payload:{
                labels:items.map(i=>i.Title),
                datasets:[{
                    labels:"Sales",
                    data:items.map(i=>i.Sales),
                    backgroundColor:["#36A2EB","#FF6384","#FFCE56","#4BC0C0"]
                }]
            }
        });
        //Dougnut
         dispatch({
            type:SET_DOUGHNUT,
            payload:{
                labels:items.map(i=>i.Title),
                datasets:[{
                    labels:"Sales",
                    data:items.map(i=>i.Sales),
                    backgroundColor:["#36A2EB","#FF6384","#FFCE56","#4BC0C0"]
                }]
            }
        });
        //Llinek
         dispatch({
            type:SET_LINE,
            payload:{
                labels:items.map(i=>i.Title),
                datasets:[{
                    labels:"Revenue",
                    data:items.map(i=>i.Revenue),
                    backgroundColor:["#36A2EB"]
                }]
            }
        });
        //Bubble Chart
         dispatch({
            type:SET_BUBBLE,
            payload:{
                labels:items.map(i=>i.Title),
                datasets:[{
                    labels:"Bubble Data",
                    data:items.map(i=>({
                        x:i.Sales,
                        y:i.Revenue,
                        r:i.Quantity
                    }))
                    ,
                    backgroundColor:["#36A2EB"]
                }]
            }
        });
    }
}