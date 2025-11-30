import React from 'react'
import { useForm } from "react-hook-form";

function Form({ handleformsubmit }) {
    const { register, handleSubmit, reset } = useForm();

    // through this we are sending data that we enter in our forms in data in app.jsx
    const submitdata = (data) => {
        handleformsubmit(data);
        // this function is provided by react hook form that will reset the form 
        reset()
    }
    return (
        <div className='mt-10 flex gap-x-5'>
            <form className='flex gap-x-5' onSubmit={handleSubmit(submitdata)}>
                <input className='bg-gray-200 text-black rounded p-2' type="text" {...register("name")} placeholder='name' />
                <input className='bg-gray-200 text-black rounded p-2' type="email" {...register("email")} placeholder='email' />
                <input className='bg-gray-200 text-black rounded p-2'  {...register("image")} placeholder='image url' />
                <button type='submit' className='px-3 py-1 bg-red-500 text-white mt-5 rounded-md text-sm my-auto' >Submit</button>
            </form>
        </div>
    )
}

export default Form
