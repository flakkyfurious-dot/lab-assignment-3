import React from 'react'

function Heading() {
  return (
    <div className='flex w-200 justify-center items-center py-10 pb-15 h-10 border border-b-primary/30 border-t-0 border-x-0'>
        <h1 className='text-left w-full text-on-surface text-5xl font-extrabold tracking-tight'>
          STUDENT<span className='text-primary' style={{textShadow:"0 0 20px rgba(125,211,252,0.5)"}}> SCOREBOARD</span>
        </h1>
    </div>
  )
}

export default Heading
