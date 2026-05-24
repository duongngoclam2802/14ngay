import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, addDays } from 'date-fns';

const Dashboard = ({ sessions, startDate }) => {
  const sessionsList = Object.values(sessions);
  const totalSessions = sessionsList.length;
  const completedSessions = sessionsList.filter(s => s.completed).length;
  const uncompletedSessions = totalSessions - completedSessions;

  const pieData = [
    { name: 'Đã hoàn thành', value: completedSessions, color: '#C5A059' }, // gold
    { name: 'Chưa hoàn thành', value: uncompletedSessions, color: '#D8152D' } // red
  ];

  // Prepare bar chart data
  const barData = Array.from({ length: 14 }).map((_, i) => {
    const date = addDays(new Date(startDate), i);
    const daySessions = sessionsList.filter(s => s.dayOffset === i);
    
    return {
      name: `Ngày ${i + 1}`,
      'Hoàn thành': daySessions.filter(s => s.completed).length,
      'Chưa hoàn thành': daySessions.filter(s => !s.completed).length,
    };
  });

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-center items-center">
          <h3 className="text-xl font-bold text-cream mb-2">Tổng số ca học</h3>
          <p className="text-5xl font-extrabold text-slate-900">{totalSessions}</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center">
          <h3 className="text-xl font-bold text-premium-gold mb-2">Đã hoàn thành</h3>
          <p className="text-5xl font-extrabold text-premium-gold">{completedSessions}</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center items-center">
          <h3 className="text-xl font-bold text-premium-red mb-2">Tỷ lệ hoàn thành</h3>
          <p className="text-5xl font-extrabold text-premium-red">
            {totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 h-96">
          <h3 className="text-xl font-bold text-cream mb-4 text-center">Tỷ lệ hoàn thành tổng thể</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} ca`, 'Số lượng']} contentStyle={{backgroundColor: 'rgba(10,10,10,0.9)', borderColor: 'rgba(255,255,255,0.1)', color: '#F9F6F0'}} />
              <Legend verticalAlign="bottom" height={36} wrapperStyle={{color: '#F9F6F0'}}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 h-96">
          <h3 className="text-xl font-bold text-cream mb-4 text-center">Tiến độ theo ngày</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <XAxis dataKey="name" tick={{fill: '#F9F6F0'}} />
              <YAxis allowDecimals={false} tick={{fill: '#F9F6F0'}} />
              <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(10,10,10,0.9)', color: '#F9F6F0'}} />
              <Legend wrapperStyle={{color: '#F9F6F0'}} />
              <Bar dataKey="Hoàn thành" stackId="a" fill="#C5A059" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Chưa hoàn thành" stackId="a" fill="#D8152D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
