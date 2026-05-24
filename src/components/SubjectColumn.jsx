import React from 'react';
import { Plus } from 'lucide-react';
import SessionCard from './SessionCard';
import { cn } from '../lib/utils';

const colorThemes = {
  math: 'bg-card backdrop-blur-md border-premium-red/30 shadow-[0_4px_20px_rgba(216,21,45,0.05)]',
  physics: 'bg-card backdrop-blur-md border-premium-gold/30 shadow-[0_4px_20px_rgba(197,160,89,0.05)]',
  chemistry: 'bg-card backdrop-blur-md border-cream/20 shadow-[0_4px_20px_rgba(249,246,240,0.05)]',
};

const headerColors = {
  math: 'bg-premium-red text-white shadow-neon-red',
  physics: 'bg-premium-gold text-dark shadow-neon-gold',
  chemistry: 'bg-cream text-dark',
};

const SubjectColumn = ({ subject, dateStr, sessions, onAddClick, onUpdateSession, onDeleteSession, onRescheduleClick }) => {
  return (
    <div className={cn("rounded-2xl border flex flex-col h-full overflow-hidden transition-all duration-300", colorThemes[subject.id])}>
      <div className={cn("py-3 px-4 rounded-t-xl font-bold flex flex-col", headerColors[subject.id])}>
        <div className="flex justify-between items-center mb-1">
          <span>{subject.name}</span>
          <span className="bg-black/20 px-2 py-0.5 rounded-full text-sm">{sessions.length} ca</span>
        </div>
        <div className={cn("text-xs font-medium", subject.id === 'chemistry' ? "text-darker/60" : "text-white/80")}>{dateStr}</div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col gap-3">
        {sessions.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-cream/40 text-sm italic py-4">
            Chưa có ca học nào
          </div>
        ) : (
          sessions.map(session => (
            <SessionCard 
              key={session.id} 
              session={session} 
              subjectId={subject.id}
              onUpdate={onUpdateSession}
              onDelete={onDeleteSession}
              onRescheduleClick={() => onRescheduleClick(session)}
            />
          ))
        )}
      </div>

      <div className="p-4 pt-0 mt-auto">
        <button 
          onClick={onAddClick}
          className={cn(
            "w-full py-2.5 rounded-xl border flex items-center justify-center gap-2 font-semibold transition-all",
            subject.id === 'math' ? "border-premium-red/30 text-premium-red hover:bg-premium-red/10" :
            subject.id === 'physics' ? "border-premium-gold/30 text-premium-gold hover:bg-premium-gold/10" :
            "border-cream/30 text-cream hover:bg-white/10"
          )}
        >
          <Plus className="w-5 h-5" />
          Thêm ca học
        </button>
      </div>
    </div>
  );
};

export default SubjectColumn;
