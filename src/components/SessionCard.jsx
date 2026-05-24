import React from 'react';
import { Clock, BookOpen, Trash2, CalendarClock, CheckCircle, Circle } from 'lucide-react';
import { cn } from '../lib/utils';

const SessionCard = ({ session, subjectId, onUpdate, onDelete, onRescheduleClick }) => {
  const toggleComplete = () => {
    onUpdate(session.id, { completed: !session.completed });
  };

  const bgColors = {
    math: session.completed ? 'bg-premium-red/20 border-premium-red/30' : 'bg-card backdrop-blur-md border-premium-red/50 shadow-[0_0_10px_rgba(216,21,45,0.1)]',
    physics: session.completed ? 'bg-premium-gold/20 border-premium-gold/30' : 'bg-card backdrop-blur-md border-premium-gold/50 shadow-[0_0_10px_rgba(197,160,89,0.1)]',
    chemistry: session.completed ? 'bg-white/10 border-white/20' : 'bg-card backdrop-blur-md border-cream/50 shadow-[0_0_10px_rgba(249,246,240,0.1)]',
  };

  const textColors = {
    math: 'text-premium-red',
    physics: 'text-premium-gold',
    chemistry: 'text-cream',
  };

  return (
    <div className={cn(
      "p-4 rounded-xl border relative group transition-all duration-300 hover:shadow-glass hover:-translate-y-1",
      bgColors[subjectId],
      session.completed && "opacity-75 grayscale-[30%]"
    )}>
      <div className="flex justify-between items-start mb-2">
        <h4 className={cn("font-bold pr-6", session.completed ? "line-through text-cream/50" : "text-white")}>
          {session.title}
        </h4>
        <button 
          onClick={() => onDelete(session.id)}
          className="text-cream/30 hover:text-premium-red transition-colors absolute top-4 right-4 opacity-0 group-hover:opacity-100"
          title="Xóa ca học"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm text-cream/70 mb-2 font-medium">
        <Clock className={cn("w-4 h-4", textColors[subjectId])} />
        {session.startTime} - {session.endTime}
      </div>

      {session.notes && (
        <div className="flex items-start gap-2 text-sm text-cream/60 bg-darker/50 p-2 rounded-lg mt-2 mb-3">
          <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p className="italic">{session.notes}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <button 
          onClick={toggleComplete}
          className={cn(
            "flex items-center gap-1.5 text-sm font-semibold transition-colors",
            session.completed ? "text-premium-gold" : "text-cream/50 hover:text-premium-gold"
          )}
        >
          {session.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
          {session.completed ? 'Đã xong' : 'Chưa xong'}
        </button>

        {!session.completed && (
          <button 
            onClick={onRescheduleClick}
            className="flex items-center gap-1 text-sm font-semibold text-premium-red hover:text-white bg-premium-red/10 hover:bg-premium-red/30 border border-premium-red/20 px-3 py-1.5 rounded-lg transition-colors"
          >
            <CalendarClock className="w-4 h-4" />
            Học bù
          </button>
        )}
      </div>
    </div>
  );
};

export default SessionCard;
