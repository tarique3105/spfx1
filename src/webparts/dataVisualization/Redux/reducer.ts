import { SET_BAR,SET_BUBLLE,SET_DOUGHNUT,SET_LINE,SET_PIE,SET_LOADING } from "./types";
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
        case SET_PIE:return{...state,barData:action.payload};
        case SET_DOUGHNUT:return{...state,barData:action.payload};
        case SET_LINE:return{...state,barData:action.payload};
        case SET_BUBLLE:return{...state,barData:action.payload};
        default : return state;
    }
}