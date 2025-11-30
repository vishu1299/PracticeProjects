"use client"
import React from 'react'

export function Card({ data, index, handleclick }) {
    // here we have written it like this as image, added, heading, subheading these are part of data or we can say that they are stored in data and we can acces them through this 
    const { image, added, heading, subheading } = data
    return (
        <div>
            <div className="w-60 bg-zinc-200 p-4 flex justify-around">
                <div className="w-20 h-20 bg-orange-200 rounded-md">
                    <img src={image} alt="" />
                </div>
                <div className="flex flex-col">
                    <h1>{heading}</h1>
                    <h3>{subheading}</h3>
                </div>
            </div>
            <button onClick={() => handleclick(index)}>{added === false ? "Add to faroutes" : "added"}</button>
            {/* {added === false ? "Add to faroutes" : "added"} */}
        </div>
    )
}

