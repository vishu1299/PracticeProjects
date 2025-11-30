import React from 'react'

function Card({ users, removecard }) {
    return (
        <>
            {users.map((item, index) => (
                <div key={index} className='pt-10 '>
                    <div className="bg-gray-200 w-52 h-full rounded-lg flex flex-col items-center p-3 ">
                        <div className="image h-[3vw] w-[3vw] rounded-full overflow-hidden bg-white">
                            <img className='w-full h-full object-cover' src={item.image} alt="" />
                        </div>
                        <h1 className='mt-1 text-xl font-semibold'>{item.name}</h1>
                        <p className='mt-2 text-sm text-center'>{item.email}</p>
                        <p className='mt-2 text-sm text-center'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, unde.</p>
                        {/* yaha par jo hamara index hai uski value (like 0,1,2 etc) vo app.jsx mai jo id use kia hai usmai store ho jaiga */}
                        <button onClick={() => removecard(index)} className='px-3 py-1 bg-red-500 text-white mt-5 rounded-md text-sm'>Remove</button>
                    </div>
                </div>
            ))}
        </>
    )
}

export default Card
