import React, { useState } from 'react';
import { format, addDays } from 'date-fns';
import { vi } from 'date-fns/locale';
import { ChevronDown, ChevronUp } from 'lucide-react';
import SubjectColumn from './SubjectColumn';
import AddSessionModal from './AddSessionModal';
import RescheduleModal from './RescheduleModal';
import { cn } from '../lib/utils';

const SUBJECTS = [
  { id: 'math', name: 'Toán', colorClass: 'math' },
  { id: 'physics', name: 'Vật Lý', colorClass: 'physics' },
  { id: 'chemistry', name: 'Hóa Học', colorClass: 'chemistry' },
];

const Schedule = ({ startDates, sessions, onAddSession, onUpdateSession, onDeleteSession }) => {
  const [expandedDays, setExpandedDays] = useState([0]); // Default expand Day 1
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [activeModalData, setActiveModalData] = useState(null);

  const toggleDay = (dayIndex) => {
    setExpandedDays(prev => 
      prev.includes(dayIndex) 
        ? prev.filter(d => d !== dayIndex)
        : [...prev, dayIndex]
    );
  };

  const openAddModal = (dayOffset, subjectId) => {
    setActiveModalData({ dayOffset, subjectId });
    setIsAddModalOpen(true);
  };

  const openRescheduleModal = (session) => {
    setActiveModalData({ session });
    setIsRescheduleModalOpen(true);
  };

  const days = Array.from({ length: 14 }).map((_, i) => {
    return {
      index: i,
      label: `Ngày ${i + 1}`
    };
  });

  const sessionsList = Object.values(sessions);

  return (
    <div className="flex flex-col gap-4">
      {days.map((day) => {
        const isExpanded = expandedDays.includes(day.index);
        
        return (
          <div key={day.index} className="glass-card overflow-hidden transition-all duration-300">
            <button 
              className="w-full px-6 py-4 flex items-center justify-between bg-darker/30 hover:bg-white/10 transition-colors"
              onClick={() => toggleDay(day.index)}
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold text-cream">{day.label}</span>
              </div>
              {isExpanded ? <ChevronUp className="text-premium-gold" /> : <ChevronDown className="text-premium-gold" />}
            </button>
            
            <div className={cn(
              "grid grid-cols-1 md:grid-cols-3 gap-6 p-6 transition-all duration-500 ease-in-out origin-top",
              isExpanded ? "scale-y-100 opacity-100 h-auto" : "scale-y-0 opacity-0 h-0 p-0 m-0 overflow-hidden"
            )}>
              {SUBJECTS.map(subject => {
                const subjectSessions = sessionsList.filter(
                  s => s.dayOffset === day.index && s.subject === subject.id
                ).sort((a, b) => a.startTime.localeCompare(b.startTime));

                const subjectDate = addDays(new Date(startDates[subject.id]), day.index);
                const dateStr = format(subjectDate, 'dd/MM/yyyy');

                return (
                  <SubjectColumn
                    key={`${day.index}-${subject.id}`}
                    subject={subject}
                    dateStr={dateStr}
                    sessions={subjectSessions}
                    onAddClick={() => openAddModal(day.index, subject.id)}
                    onUpdateSession={onUpdateSession}
                    onDeleteSession={onDeleteSession}
                    onRescheduleClick={openRescheduleModal}
                  />
                );
              })}
            </div>
          </div>
        );
      })}

      {isAddModalOpen && (
        <AddSessionModal 
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={onAddSession}
          dayOffset={activeModalData?.dayOffset}
          subjectId={activeModalData?.subjectId}
        />
      )}

      {isRescheduleModalOpen && (
        <RescheduleModal 
          isOpen={isRescheduleModalOpen}
          onClose={() => setIsRescheduleModalOpen(false)}
          session={activeModalData?.session}
          onSave={onUpdateSession}
          onAdd={onAddSession}
          startDates={startDates}
        />
      )}
    </div>
  );
};

export default Schedule;
