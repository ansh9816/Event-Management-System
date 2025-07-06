import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import {craeteEvents} from "../ApiServices/ApiServices";


   export const createEventsThunk = createAsyncThunk(
     'createEvents/createEventsThunk',
     async (formData: any, { rejectWithValue }) => {
       try {
         const response = await craeteEvents(formData);
         return response // ✅ If using Axios, return response.data instead of response
       } catch (error: any) {
         // ✅ Proper error structure for known error formats
         const message =
           error.response?.data?.message || error.message || 'Something went wrong';
         return rejectWithValue(message);
       }
     }
   )

const InitialsState = {
      events:[],
      loading:false,
      error:"",
      createEventFormData:{
      Event_title: "",
      Description: "",
      Date: "",
      Time: "",
      location: "",
      Category: "",
      Price: "",
      Organizer: "",
      image:null
      },
}

const UserSlice = createSlice({
    name:"createEvents",
    initialState:InitialsState,
    reducers:{
        setFormData:(state,action)=>{
            state.createEventFormData = {...state.createEventFormData,...action.payload}
        },
        resetFormData:(state)=>{
            state.createEventFormData = InitialsState.createEventFormData
        },
         
    },
    extraReducers:(builder)=>{
        builder.addCase(createEventsThunk.pending,(state)=>{
            state.loading = true
        }),
        builder.addCase(createEventsThunk.fulfilled,(state,action)=>{
            state.loading = false
            state.events = action.payload
        }),
        builder.addCase(createEventsThunk.rejected,(state,action)=>{
            state.loading = false
            state.error = action.error.message
        })

    }
})


export const {setFormData,resetFormData} = UserSlice.actions
export default UserSlice.reducer
