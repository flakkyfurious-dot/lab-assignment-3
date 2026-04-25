import React, { useState } from 'react'
import Heading from './components/Heading'
import AddStudent from './components/AddStudent'
import StudentsSummary from './components/StudentsSummary'
import AllDetails from './components/AllDetails'

function App() {

  const initialStudents = [
    {id:1,name:"Aman",score:78},
    {id:2,name:"Alex",score:58},
    {id:3,name:"Joy",score:39}
  ]

  const [students,setStudents] = useState(initialStudents)

  const updateScore = (index,newScore)=>{
    const updated = students.map(s=>s.id === index+1 ? {...s,score:Number(newScore)}:s)
    setStudents(updated)
  }

  return (
    <div className='w-full flex flex-col items-center gap-10 p-20 min-h-screen bg-background relative overflow-hidden'>
      {/* Decorative Ambient Glows from ui.html */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[40%] bg-tertiary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center gap-10 w-full">
        <Heading/>
        <StudentsSummary students={students}/>
        <AddStudent students={students} setStudents={setStudents}/>
        <AllDetails students={students} updateScore={updateScore}/>
      </div>
    </div>
  )
}

export default App
