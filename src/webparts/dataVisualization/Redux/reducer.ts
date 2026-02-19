import { SET_BAR,SET_BUBBLE,SET_DOUGHNUT,SET_LINE,SET_PIE,SET_LOADING } from "./types";
const initialState={
      barData:null,
    pieData:null,
    doughnutData:null,
    lineData:null,
    bubbleData:null,
    loading:null
}

export const charReducer=(state=initialState,action:any)=>{
    switch(action.type){
        case SET_BAR:return{...state,barData:action.payload};
        case SET_PIE:return{...state,pieData:action.payload};
        case SET_DOUGHNUT:return{...state,doughnutData:action.payload};
        case SET_LINE:return{...state,lineData:action.payload};
        case SET_BUBBLE:return{...state,bubbleData:action.payload};
        default : return state;
    }
}