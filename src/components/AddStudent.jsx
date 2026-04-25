import { useState } from "react"

function AddStudent({students,setStudents}) {

    const [newStudent,setNewStudent] = useState({
        id:"",
        name:"",
        score:""
    })


    const handleNameChange = (value)=>{
        setNewStudent(s=>({
            ...s,
            name:value
        }))
    }

       const handleScoreChange = (value)=>{
        setNewStudent(s=>({
            ...s,
            score:value
        }))
    }

    const submitStudent = ()=>{
        if(!newStudent.name || !newStudent.score) return
        setStudents((prev)=>[...prev,{...newStudent, id: Date.now(), score: Number(newStudent.score)}])

        setNewStudent({
        id:"",
        name:"",
        score:""
        })
    }


  return (
    <div className="w-200 glass-panel rounded-xl overflow-hidden border-t border-t-primary/30">
        <div className="flex flex-col">
            <div className="flex justify-between items-center text-on-surface-variant border-b border-primary/10 py-4 px-6 bg-surface-dim/30">
                <div className="flex justify-between items-center gap-2">
                <span className="inline-block rounded-full w-2 h-2 bg-primary shadow-[0_0_10px_rgba(125,211,252,0.8)]"></span>
                <h4 className="font-semibold text-sm uppercase tracking-wider">Register Student</h4>
                </div>
                <span className="text-[10px] font-bold text-primary tracking-widest">NEW ENTRY</span>
            </div>

            <div className="flex p-2 gap-2 bg-surface/50">
                <input type="text" placeholder="STUDENT NAME" className="flex-1 glass-input rounded-lg p-4 text-sm outline-none transition-all text-on-surface placeholder-on-surface-variant/40" value={newStudent.name} onChange={(e)=>handleNameChange(e.target.value)}/>
                <input type="number" placeholder="SCORE (0-100)" className="flex-1 glass-input rounded-lg p-4 text-sm outline-none transition-all text-on-surface placeholder-on-surface-variant/40" value={newStudent.score} onChange={(e)=>handleScoreChange(e.target.value)}/>
                <button className="w-30 bg-primary/20 text-primary border border-primary/30 rounded-lg hover:bg-primary/30 transition-all font-bold text-xs tracking-widest uppercase cursor-pointer" onClick={submitStudent}>+ ADD</button>
            </div>
        </div>
    </div>
  )
}

export default AddStudent
