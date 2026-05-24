import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddSessionModal = ({ isOpen, onClose, onSave, dayOffset, subjectId }) => {
  const [title, setTitle] = useState('');
  const [startHour, setStartHour] = useState('08');
  const [startMinute, setStartMinute] = useState('00');
  const [endHour, setEndHour] = useState('09');
  const [endMinute, setEndMinute] = useState('00');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSave({
      dayOffset,
      subject: subjectId,
      title,
      startTime: `${startHour}:${startMinute}`,
      endTime: `${endHour}:${endMinute}`,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md p-6 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Thêm ca học mới</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Tên bài học</label>
            <input 
              type="text" 
              className="glass-input w-full"
              placeholder="VD: Ôn tập chương 1..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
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

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Ghi chú (tùy chọn)</label>
            <textarea 
              className="glass-input w-full min-h-[80px] resize-none"
              placeholder="Ghi chú thêm..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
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
              className="px-6 py-2 rounded-xl font-bold text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-lg shadow-purple-200"
            >
              Lưu ca học
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSessionModal;
