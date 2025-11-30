

const DashboardStatsCard=()=>{
    const StatCard = ({ title, value, change, symbol, description }) => (
  <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
    <div className="flex justify-between">
      <div className="flex-1">
        <p className="text-sm text-slate-600 dark:text-slate-400">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</h3>
        <div className="flex items-center mt-2">
          {change && (
            <span className={`text-sm ${change > 0 ? "text-green-500" : "text-red-500"}`}>
              {change > 0 ? "+" : ""}{change}%
            </span>
          )}
          {description && (
            <span className="text-sm text-slate-500 dark:text-slate-400 ml-2">
              {description}
            </span>
          )}
        </div>
      </div>
      <div className="bg-slate-100 dark:bg-slate-700/50 p-3 rounded-lg text-2xl">
        {symbol}
      </div>
    </div>
  </div>
)


return(
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard 
                title="Current GPA" 
                value="3.85" 
                change={0.2} 
                symbol="🎓"
                description="Top 10% of class" 
              />
              <StatCard
                title="Completed Courses" 
                value="18/24"
                change={12.5}  
                symbol="📚"
                description="75% completed" 
              />
              <StatCard 
                title="Study Hours" 
                value="28.5h" 
                change={12.5} 
                symbol="⏰"
                description="This week" 
              />
              <StatCard 
                title="Assignment Score" 
                value="92%" 
                change={3.2} 
                symbol="📊"
                description="Average" 
              />
            </div>
);
}
export default DashboardStatsCard;