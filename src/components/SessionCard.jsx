import React from 'react';
import { Clock, BookOpen, Trash2, CalendarClock, CheckCircle, Circle, Pencil } from 'lucide-react';
import { cn } from '../lib/utils';

const SessionCard = ({ session, subjectId, onUpdate, onDelete, onRescheduleClick, onEditClick }) => {
  const toggleComplete = () => {
    onUpdate(session.id, { completed: !session.completed });
  };

  const bgColors = {
    math: session.completed ? 'bg-red-50 border-premium-red/30' : 'bg-white border-premium-red/40 shadow-sm',
    physics: session.completed ? 'bg-amber-50 border-premium-gold/30' : 'bg-white border-premium-gold/40 shadow-sm',
    chemistry: session.completed ? 'bg-slate-100 border-slate-200' : 'bg-white border-slate-300 shadow-sm',
  };

  const textColors = {
    math: 'text-premium-red',
    physics: 'text-premium-gold',
    chemistry: 'text-slate-600',
  };

  return (
    <div className={cn(
      "p-4 rounded-xl border relative group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5",
      bgColors[subjectId],
      session.completed && "opacity-70"
    )}>
      {/* Action buttons (visible on hover) */}
      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={onEditClick}
          className="p-1.5 rounded-lg bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors"
          title="Chỉnh sửa ca học"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(session.id)}
          className="p-1.5 rounded-lg bg-red-100 text-red-500 hover:bg-red-200 transition-colors"
          title="Xóa ca học"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Title */}
      <h4 className={cn("font-bold pr-16 mb-2 leading-snug", session.completed ? "line-through text-slate-400" : "text-slate-900")}>
        {session.title}
      </h4>

      {/* Time */}
      <div className="flex items-center gap-2 text-sm font-medium mb-2">
        <Clock className={cn("w-4 h-4 flex-shrink-0", textColors[subjectId])} />
        <span className="text-slate-600">{session.startTime} – {session.endTime}</span>
      </div>

      {/* Notes */}
      {session.notes && (
        <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-100 p-2 rounded-lg mt-2 mb-3">
          <BookOpen className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
          <p className="italic">{session.notes}</p>
        </div>
      )}

      {/* Bottom actions */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        <button
          onClick={toggleComplete}
          className={cn(
            "flex items-center gap-1.5 text-sm font-semibold transition-colors",
            session.completed ? "text-emerald-600" : "text-slate-400 hover:text-emerald-600"
          )}
        >
          {session.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
          {session.completed ? 'Đã xong' : 'Chưa xong'}
        </button>

        {!session.completed && (
          <button
            onClick={onRescheduleClick}
            className="flex items-center gap-1 text-xs font-semibold text-premium-red hover:bg-premium-red/10 border border-premium-red/20 px-2.5 py-1.5 rounded-lg transition-colors"
          >
            <CalendarClock className="w-3.5 h-3.5" />
            Học bù
          </button>
        )}
      </div>
    </div>
  );
};

export default SessionCard;
