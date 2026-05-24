import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import SessionCard from './SessionCard';
import EditSessionModal from './EditSessionModal';
import { cn } from '../lib/utils';

const colorThemes = {
  math: 'bg-white border-premium-red/30 shadow-sm',
  physics: 'bg-white border-premium-gold/30 shadow-sm',
  chemistry: 'bg-white border-slate-300 shadow-sm',
};

const headerColors = {
  math: 'bg-premium-red text-white shadow-sm',
  physics: 'bg-premium-gold text-white shadow-sm',
  chemistry: 'bg-slate-700 text-white shadow-sm',
};

const SubjectColumn = ({ subject, dateStr, sessions, onAddClick, onUpdateSession, onDeleteSession, onRescheduleClick }) => {
  const [editingSession, setEditingSession] = useState(null);

  return (
    <div className={cn("rounded-2xl border flex flex-col h-full overflow-hidden transition-all duration-300", colorThemes[subject.id])}>
      <div className={cn("py-3 px-4 rounded-t-xl font-bold flex flex-col", headerColors[subject.id])}>
        <div className="flex justify-between items-center mb-1">
          <span>{subject.name}</span>
          <span className="bg-black/20 px-2 py-0.5 rounded-full text-sm">{sessions.length} ca</span>
        </div>
        <div className="text-xs font-medium text-white/90">{dateStr}</div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col gap-3">
        {sessions.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-slate-400 text-sm italic py-4">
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
              onEditClick={() => setEditingSession(session)}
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
            "border-slate-300 text-slate-700 hover:bg-slate-100"
          )}
        >
          <Plus className="w-5 h-5" />
          Thêm ca học
        </button>
      </div>

      {editingSession && (
        <EditSessionModal
          isOpen={!!editingSession}
          onClose={() => setEditingSession(null)}
          session={editingSession}
          onSave={(id, updates) => {
            onUpdateSession(id, updates);
            setEditingSession(null);
          }}
        />
      )}
    </div>
  );
};

export default SubjectColumn;
