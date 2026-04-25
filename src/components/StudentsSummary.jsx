import React from 'react'

function StudentsSummary({ students }) {
  const total = students.length
  const passed = students.filter(s => s.score >= 40).length
  const avgScore = total > 0 ? (students.reduce((acc, s) => acc + s.score, 0) / total).toFixed(1) : 0

  return (
    <div className="w-200 flex items-center justify-between glass-panel rounded-xl overflow-hidden">
        <div className="flex flex-col border-r border-primary/10 flex-1 p-6 relative group cursor-pointer hover:bg-primary/5 transition-colors">
            <div className="flex flex-col">
              <span className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">TOTAL</span>
              <span className="text-primary text-5xl font-bold">{total}</span>
            </div>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </div>
        <div className="flex flex-col border-r border-primary/10 flex-1 p-6 relative group cursor-pointer hover:bg-primary/5 transition-colors">
            <div className="flex flex-col">
              <span className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">PASSED</span>
              <span className="text-primary text-5xl font-bold">{passed}</span>
            </div>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </div>
        <div className="flex flex-col flex-1 p-6 relative group cursor-pointer hover:bg-primary/5 transition-colors">
            <div className="flex flex-col">
              <span className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">AVG SCORE</span>
              <span className="text-tertiary text-5xl font-bold">{avgScore}</span>
            </div>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-tertiary transition-all duration-300 group-hover:w-full"></span>
        </div>
    </div>
  )
}

export default StudentsSummary
