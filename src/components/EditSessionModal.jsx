import React, { useState } from 'react';
import { X, Pencil } from 'lucide-react';

const EditSessionModal = ({ isOpen, onClose, session, onSave }) => {
  const [title, setTitle] = useState(session?.title || '');
  const [startHour, setStartHour] = useState(session?.startTime?.split(':')[0] || '08');
  const [startMinute, setStartMinute] = useState(session?.startTime?.split(':')[1] || '00');
  const [endHour, setEndHour] = useState(session?.endTime?.split(':')[0] || '09');
  const [endMinute, setEndMinute] = useState(session?.endTime?.split(':')[1] || '00');
  const [notes, setNotes] = useState(session?.notes || '');

  if (!isOpen || !session) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(session.id, {
      title: title.trim(),
      startTime: `${startHour}:${startMinute}`,
      endTime: `${endHour}:${endMinute}`,
      notes,
    });
    onClose();
  };

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 12 }, (_, i) => (i * 5).toString().padStart(2, '0'));

  const subjectLabels = {
    math: { label: 'Toán', color: 'text-premium-red', bg: 'bg-premium-red/10 border-premium-red/30' },
    physics: { label: 'Vật Lý', color: 'text-premium-gold', bg: 'bg-premium-gold/10 border-premium-gold/30' },
    chemistry: { label: 'Hóa Học', color: 'text-slate-700', bg: 'bg-slate-100 border-slate-300' },
  };
  const subjectInfo = subjectLabels[session.subject] || subjectLabels.chemistry;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-100">
              <Pencil className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Chỉnh sửa ca học</h2>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${subjectInfo.bg} ${subjectInfo.color}`}>
                {subjectInfo.label}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tên bài học</label>
            <input
              type="text"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              placeholder="VD: Ôn tập chương 1..."
            />
          </div>

          {/* Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bắt đầu</label>
              <div className="flex items-center gap-1.5">
                <select
                  className="flex-1 border border-slate-200 rounded-xl px-2 py-2.5 text-slate-900 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  value={startHour}
                  onChange={e => setStartHour(e.target.value)}
                >
                  {hours.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
                <span className="font-bold text-slate-600 text-lg">:</span>
                <select
                  className="flex-1 border border-slate-200 rounded-xl px-2 py-2.5 text-slate-900 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  value={startMinute}
                  onChange={e => setStartMinute(e.target.value)}
                >
                  {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kết thúc</label>
              <div className="flex items-center gap-1.5">
                <select
                  className="flex-1 border border-slate-200 rounded-xl px-2 py-2.5 text-slate-900 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  value={endHour}
                  onChange={e => setEndHour(e.target.value)}
                >
                  {hours.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
                <span className="font-bold text-slate-600 text-lg">:</span>
                <select
                  className="flex-1 border border-slate-200 rounded-xl px-2 py-2.5 text-slate-900 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                  value={endMinute}
                  onChange={e => setEndMinute(e.target.value)}
                >
                  {minutes.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Ghi chú</label>
            <textarea
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 text-sm min-h-[80px] resize-none focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all placeholder-slate-400"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Ghi chú thêm về bài học này..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl font-bold text-white bg-amber-500 hover:bg-amber-600 transition-colors text-sm shadow-md shadow-amber-200"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSessionModal;
