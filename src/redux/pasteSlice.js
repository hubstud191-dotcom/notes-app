import { createSlice } from "@reduxjs/toolkit";

const intitialState = {
    value:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : []
}

export const pasteSlice = {
    name:"paste",
    intitialState,
    reducers:{
         addToPastes:(state,action)=>{
            
         },
         updateToPastes:(state,action)=>{
            
         },
         resetAllPastes:(state,action)=>{
            

         },
         removeAllPastes:(state,action)=>{
            

         }

    }
}

export const {addToPastes,updateToPastes,resetAllPastes,removeAllPastes} = pasteSlice

export default pasteSlice