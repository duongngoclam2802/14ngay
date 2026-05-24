import React, { useState, useEffect } from 'react';
import { addDays, isAfter, isBefore, format } from 'date-fns';
import { Clock, PlayCircle } from 'lucide-react';

const UpcomingSession = ({ sessions, startDates }) => {
  const [upcoming, setUpcoming] = useState(null);

  useEffect(() => {
    const updateUpcoming = () => {
      const now = new Date();
      const sessionsList = Object.values(sessions || {});
      
      let nextSession = null;
      let minDiff = Infinity;

      sessionsList.forEach(session => {
        if (session.completed) return;

        const subjectStartDate = new Date(startDates[session.subject]);
        const sessionDate = addDays(subjectStartDate, session.dayOffset);
        
        // Parse start time (e.g., "14:30")
        const [hours, minutes] = session.startTime.split(':').map(Number);
        sessionDate.setHours(hours, minutes, 0, 0);

        const diff = sessionDate.getTime() - now.getTime();
        
        // If it's in the future, or started within the last 30 minutes
        if (diff > -1800000 && diff < minDiff) {
          minDiff = diff;
          nextSession = { ...session, sessionDate, diff };
        }
      });

      setUpcoming(nextSession);
    };

    updateUpcoming();
    const interval = setInterval(updateUpcoming, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [sessions, startDates]);

  if (!upcoming) return null;

  const getStatusText = (diff) => {
    if (diff <= 0) return "Đang diễn ra";
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `Bắt đầu sau ${minutes} phút`;
    const hours = Math.floor(minutes / 60);
    const remMins = minutes % 60;
    if (hours < 24) return `Bắt đầu sau ${hours}h ${remMins}p`;
    const days = Math.floor(hours / 24);
    return `Bắt đầu sau ${days} ngày`;
  };

  const subjectNames = {
    math: 'Toán',
    physics: 'Vật Lý',
    chemistry: 'Hóa Học'
  };

  const isHappeningNow = upcoming.diff <= 0;

  return (
    <div className={`mb-6 p-4 rounded-2xl flex items-center gap-4 shadow-sm border ${isHappeningNow ? 'bg-premium-red/10 border-premium-red/30' : 'bg-blue-50 border-blue-200'}`}>
      <div className={`p-3 rounded-xl ${isHappeningNow ? 'bg-premium-red text-white shadow-neon-red animate-pulse' : 'bg-blue-500 text-white shadow-lg shadow-blue-200'}`}>
        {isHappeningNow ? <PlayCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
      </div>
      <div className="flex-1">
        <h3 className={`font-bold text-sm mb-0.5 ${isHappeningNow ? 'text-premium-red' : 'text-blue-700'}`}>
          {getStatusText(upcoming.diff)}
        </h3>
        <p className="text-slate-800 font-semibold">
          {subjectNames[upcoming.subject]} - {upcoming.title}
        </p>
        <p className="text-xs text-slate-500 mt-1 font-medium">
          Hôm nay • {upcoming.startTime} - {upcoming.endTime}
        </p>
      </div>
    </div>
  );
};

export default UpcomingSession;
