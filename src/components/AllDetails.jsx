import { useEffect, useState } from "react";

function AllDetails({students,updateScore}) {

  const [inputs,setInputs] = useState(students.map(s=>s.score))

  const handleChange = (index,value)=>{
     const newInputs = [...inputs]
     newInputs[index] = value
     setInputs(newInputs)
  }
  
 useEffect(()=>{
  setInputs(students.map(s=>s.score))
 },[students])

  return (
    <div className="w-200 glass-panel rounded-xl overflow-hidden">
        <div className="flex bg-surface-dim/30 border-b border-primary/10 p-4 px-6 justify-between items-center">
          <span className="text-on-surface-variant font-semibold text-xs uppercase tracking-wider">STUDENT RECORDS</span>
          <span className="text-primary text-xs font-bold">{students.length} Entries</span>
        </div>
      <table className="w-full border-collapse">
  <thead>
    <tr className="text-on-surface-variant bg-surface-dim/50 text-[10px] uppercase tracking-widest font-bold">
      <th className="text-left p-4 px-6">Name</th>
      <th className="text-left p-4 px-6">Score</th>
      <th className="text-left p-4 px-6">Status</th>
      <th className="text-left p-4 px-6 text-right">Update</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-primary/5">
  
   {students.map((item,index)=>{
    return (
        <tr key={item.id} className="text-on-surface hover:bg-primary/5 transition-colors group">
      <td className="p-4 px-6 font-medium">{item.name}</td>
      <td className="p-4 px-6 font-mono">{item.score}</td>

      <td className="p-4 px-6">
         {item.score>=40 ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 w-fit rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span>Pass</span>
          </div>
         ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 w-fit rounded-full text-xs font-medium bg-error/10 text-error border border-error/20">
            <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
            <span>Fail</span>
          </div>
         )}
      </td>

      <td className="p-4 px-6 text-right flex gap-3 items-center justify-end">
        <input
          type="number"
          value={inputs[index]}
          onChange={(e)=>handleChange(index,e.target.value)}
          className="w-14 bg-transparent border-b border-primary/20 focus:border-primary outline-none transition-colors text-center font-mono py-1"
        />
        <button className="text-[10px] font-bold text-primary hover:text-sky-200 transition-colors uppercase tracking-widest border border-primary/20 px-3 py-1 rounded hover:bg-primary/10 cursor-pointer" onClick={(e)=>updateScore(index,inputs[index])}>
          Save
        </button>
      </td>
    </tr>
    )
   })

   }
  </tbody>
</table>
    </div>
  )
}

export default AllDetails;
