import { applyMiddleware } from "redux";
import { legacy_createStore as createStore} from 'redux'
import thunk from 'redux-thunk';
import { charReducer } from "./reducer";

export const store=createStore(charReducer,applyMiddleware(thunk));
export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch