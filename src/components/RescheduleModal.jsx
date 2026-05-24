import React, { useState } from 'react';
import { X } from 'lucide-react';
import { addDays, format, differenceInDays } from 'date-fns';

const RescheduleModal = ({ isOpen, onClose, session, onSave, onAdd, startDates }) => {
  const [newDayOffset, setNewDayOffset] = useState(session?.dayOffset.toString());
  const [startHour, setStartHour] = useState(session?.startTime?.split(':')[0] || '08');
  const [startMinute, setStartMinute] = useState(session?.startTime?.split(':')[1] || '00');
  const [endHour, setEndHour] = useState(session?.endTime?.split(':')[0] || '09');
  const [endMinute, setEndMinute] = useState(session?.endTime?.split(':')[1] || '00');

  if (!isOpen || !session) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetDayOffset = parseInt(newDayOffset, 10);
    
    onSave(session.id, {
      dayOffset: targetDayOffset,
      startTime: `${startHour}:${startMinute}`,
      endTime: `${endHour}:${endMinute}`,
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
              <div className="flex gap-2">
                <select className="glass-input px-2" value={startHour} onChange={e => setStartHour(e.target.value)}>
                  {Array.from({length: 24}).map((_, i) => <option key={i} value={i.toString().padStart(2, '0')}>{i.toString().padStart(2, '0')}</option>)}
                </select>
                <span className="text-xl font-bold text-slate-700 self-center">:</span>
                <select className="glass-input px-2" value={startMinute} onChange={e => setStartMinute(e.target.value)}>
                  {Array.from({length: 12}).map((_, i) => <option key={i} value={(i*5).toString().padStart(2, '0')}>{(i*5).toString().padStart(2, '0')}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Kết thúc</label>
              <div className="flex gap-2">
                <select className="glass-input px-2" value={endHour} onChange={e => setEndHour(e.target.value)}>
                  {Array.from({length: 24}).map((_, i) => <option key={i} value={i.toString().padStart(2, '0')}>{i.toString().padStart(2, '0')}</option>)}
                </select>
                <span className="text-xl font-bold text-slate-700 self-center">:</span>
                <select className="glass-input px-2" value={endMinute} onChange={e => setEndMinute(e.target.value)}>
                  {Array.from({length: 12}).map((_, i) => <option key={i} value={(i*5).toString().padStart(2, '0')}>{(i*5).toString().padStart(2, '0')}</option>)}
                </select>
              </div>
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
