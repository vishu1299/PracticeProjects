import React from 'react'

function navbar({ data }) {
    return (
        <div>
            <div className="">
                <h1>orange</h1>
                <div className="flex gap-x-5">
                    <h1>Favourate</h1>
                    {/* we have called data and filtered it saying show length of only those who are clicked */}
                    <h3>{data.filter(item => item.added).length}</h3>
                </div>
            </div>
        </div>
    )
}

export default navbar
