import React from 'react'
const items = ["01", "02", "03"]
export default function Exercise08() {
    return (
        <>
            <div className="flex justify-start gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
            <div className="flex justify-end gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
            <div className="flex justify-center gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
            <div className="flex justify-between gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
            <div className="flex justify-around gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
            <div className="flex justify-evenly gap-4 border-1 border-gray-300 rounded-lg  w-full max-w-xl ">
                {items.map((Item) => (
                    <div key={Item} className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-blue-500 text-white font-bold shadow-md">{Item} </div>
                ))}
            </div>
        </>
    )
}