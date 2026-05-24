import React, { useState } from 'react';
import { X } from 'lucide-react';
import { addDays, format, differenceInDays } from 'date-fns';

const RescheduleModal = ({ isOpen, onClose, session, onSave, onAdd, startDates }) => {
  const [newDayOffset, setNewDayOffset] = useState(session?.dayOffset.toString());
  const [startTime, setStartTime] = useState(session?.startTime);
  const [endTime, setEndTime] = useState(session?.endTime);

  if (!isOpen || !session) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetDayOffset = parseInt(newDayOffset, 10);
    
    onSave(session.id, {
      dayOffset: targetDayOffset,
      startTime,
      endTime,
      completed: false
    });
    
    onClose();
  };

  const subjectStartDate = startDates[session.subject];

  const dayOptions = Array.from({ length: 14 }).map((_, i) => ({
    offset: i,
    label: `Ngày ${i + 1} (${format(addDays(new Date(subjectStartDate), i), 'dd/MM/yyyy')})`
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md p-6 animate-in zoom-in-95 duration-200 border-blue-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-600">Học Bù: {session.title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Chuyển đến ngày</label>
            <select 
              className="glass-input w-full"
              value={newDayOffset}
              onChange={e => setNewDayOffset(e.target.value)}
            >
              {dayOptions.map(day => (
                <option key={day.offset} value={day.offset}>
                  {day.label} {day.offset === session.dayOffset ? '(Hiện tại)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Bắt đầu</label>
              <input 
                type="time" 
                className="glass-input w-full"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Kết thúc</label>
              <input 
                type="time" 
                className="glass-input w-full"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Hủy
            </button>
            <button 
              type="submit"
              className="px-6 py-2 rounded-xl font-bold text-white bg-blue-500 hover:bg-blue-600 transition-colors shadow-lg shadow-blue-200"
            >
              Chuyển lịch
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RescheduleModal;
