import { useState, useEffect } from 'react';
import { db } from './firebase';
import { ref, onValue, set, push, remove, update } from 'firebase/database';
import { format, addDays } from 'date-fns';
import { Calendar, LayoutDashboard, Settings, Copy, Check } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Schedule from './components/Schedule';
import UpcomingSession from './components/UpcomingSession';
import { cn } from './lib/utils';

function App() {
  const [startDates, setStartDates] = useState(null);
  const [sessions, setSessions] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('schedule');
  const [setupMode, setSetupMode] = useState('single'); // 'single' or 'multiple'
  const [tempDates, setTempDates] = useState({ math: '', physics: '', chemistry: '' });
  const [tempSingleDate, setTempSingleDate] = useState('');
  const [scheduleId, setScheduleId] = useState('');
  const [copied, setCopied] = useState(false);

  // Load data from Firebase
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    let id = urlParams.get('id');
    
    if (!id) {
      id = Math.random().toString(36).substring(2, 12);
      window.history.replaceState(null, '', `?id=${id}`);
    }
    setScheduleId(id);

    const scheduleRef = ref(db, `schedules/${id}`);
    const unsubscribe = onValue(scheduleRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Support legacy startDate or new startDates
        if (data.startDates) {
          setStartDates(data.startDates);
          setTempDates(data.startDates);
          setTempSingleDate(data.startDates.math);
        } else if (data.startDate) {
          const defaultDates = { math: data.startDate, physics: data.startDate, chemistry: data.startDate };
          setStartDates(defaultDates);
          setTempDates(defaultDates);
          setTempSingleDate(data.startDate);
        } else {
          setStartDates(null);
        }
        setSessions(data.sessions || {});
      } else {
        setStartDates(null);
        setSessions({});
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase fetch error:", error);
      setLoading(false);
      alert("Lỗi khi tải dữ liệu từ Firebase. Hãy kiểm tra Console (F12) hoặc Rules của Database.");
    });
    return () => unsubscribe();
  }, []);

  const handleSaveDates = () => {
    let finalDates = {};
    if (setupMode === 'single') {
      if (!tempSingleDate) return;
      finalDates = { math: tempSingleDate, physics: tempSingleDate, chemistry: tempSingleDate };
    } else {
      if (!tempDates.math || !tempDates.physics || !tempDates.chemistry) return;
      finalDates = tempDates;
    }
    
    set(ref(db, `schedules/${scheduleId}/startDates`), finalDates)
      .then(() => {
        if (activeTab === 'settings') setActiveTab('schedule');
      })
      .catch(error => {
        console.error("Lỗi ghi dữ liệu:", error);
        alert("Không thể lưu cấu hình. Kiểm tra Rules của Database.");
      });
  };

  const handleAddSession = (sessionData) => {
    const newSessionRef = push(ref(db, `schedules/${scheduleId}/sessions`));
    set(newSessionRef, { ...sessionData, id: newSessionRef.key, completed: false })
      .catch(err => alert("Lỗi lưu ca học: " + err.message));
  };

  const handleUpdateSession = (sessionId, updates) => {
    update(ref(db, `schedules/${scheduleId}/sessions/${sessionId}`), updates);
  };

  const handleDeleteSession = (sessionId) => {
    remove(ref(db, `schedules/${scheduleId}/sessions/${sessionId}`));
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl font-medium text-slate-500">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <div className="flex flex-col items-center justify-center gap-2 mb-4">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-premium-red to-premium-gold drop-shadow-sm">
            Kế Hoạch Học Tập 14 Ngày
          </h1>
          {scheduleId && (
            <button 
              onClick={handleCopyLink}
              className="flex items-center gap-2 px-4 py-2 mt-2 rounded-full bg-darker/50 text-sm font-semibold text-cream/80 hover:text-cream hover:bg-white/10 transition-colors border border-white/5"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "Đã copy link!" : "Copy link lịch học của bạn"}
            </button>
          )}
        </div>
        
        {!startDates || activeTab === 'settings' ? (
          <div className="glass-card p-8 max-w-lg mx-auto mt-8 flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
            {activeTab === 'settings' ? <Settings className="w-16 h-16 text-premium-gold mb-4" /> : <Calendar className="w-16 h-16 text-premium-gold mb-4" />}
            <h2 className="text-2xl font-bold mb-6 text-cream">{activeTab === 'settings' ? 'Cài đặt ngày bắt đầu' : 'Khởi tạo chuỗi 14 ngày'}</h2>
            
            <div className="flex gap-4 mb-6 w-full bg-darker/50 p-1 rounded-xl">
              <button 
                onClick={() => setSetupMode('single')}
                className={cn("flex-1 py-2 rounded-lg font-semibold transition-all", setupMode === 'single' ? "bg-premium-red text-white shadow-neon-red" : "text-cream/50 hover:text-cream")}
              >
                Cùng ngày bắt đầu
              </button>
              <button 
                onClick={() => setSetupMode('multiple')}
                className={cn("flex-1 py-2 rounded-lg font-semibold transition-all", setupMode === 'multiple' ? "bg-premium-red text-white shadow-neon-red" : "text-cream/50 hover:text-cream")}
              >
                Riêng từng môn
              </button>
            </div>

            {setupMode === 'single' ? (
              <div className="w-full text-left">
                <label className="block text-sm font-semibold text-cream mb-1">Ngày bắt đầu chung</label>
                <input 
                  type="date" 
                  className="glass-input w-full mb-4"
                  value={tempSingleDate}
                  onChange={(e) => setTempSingleDate(e.target.value)}
                />
              </div>
            ) : (
              <div className="w-full flex flex-col gap-4 mb-4 text-left">
                <div>
                  <label className="block text-sm font-semibold text-premium-red mb-1">Bắt đầu môn Toán</label>
                  <input type="date" className="glass-input w-full" value={tempDates.math} onChange={e => setTempDates({...tempDates, math: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-premium-gold mb-1">Bắt đầu môn Lý</label>
                  <input type="date" className="glass-input w-full" value={tempDates.physics} onChange={e => setTempDates({...tempDates, physics: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-cream mb-1">Bắt đầu môn Hóa</label>
                  <input type="date" className="glass-input w-full" value={tempDates.chemistry} onChange={e => setTempDates({...tempDates, chemistry: e.target.value})} />
                </div>
              </div>
            )}

            <button 
              onClick={handleSaveDates}
              className="glass-btn glass-btn-primary w-full mt-2"
            >
              {activeTab === 'settings' ? 'Lưu Cài Đặt' : 'Bắt Đầu Ngay'}
            </button>
            {activeTab === 'settings' && startDates && (
              <button 
                onClick={() => setActiveTab('schedule')}
                className="mt-4 text-sm font-medium text-cream/50 hover:text-cream transition-colors"
              >
                Hủy và quay lại
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <button 
              onClick={() => setActiveTab('schedule')}
              className={cn(
                "px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2",
                activeTab === 'schedule' ? "bg-premium-red text-white shadow-neon-red" : "bg-card backdrop-blur-md text-cream/70 hover:bg-white/10 hover:text-cream"
              )}
            >
              <Calendar className="w-5 h-5" />
              Lịch Học
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2",
                activeTab === 'dashboard' ? "bg-premium-red text-white shadow-neon-red" : "bg-card backdrop-blur-md text-cream/70 hover:bg-white/10 hover:text-cream"
              )}
            >
              <LayoutDashboard className="w-5 h-5" />
              Tổng Quan
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={cn(
                "px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2",
                activeTab === 'settings' ? "bg-premium-red text-white shadow-neon-red" : "bg-card backdrop-blur-md text-cream/70 hover:bg-white/10 hover:text-cream"
              )}
            >
              <Settings className="w-5 h-5" />
              Cài Đặt
            </button>
          </div>
        )}
      </header>

      {startDates && activeTab !== 'settings' && (
        <main className="transition-all duration-300">
          <UpcomingSession sessions={sessions} startDates={startDates} />
          {activeTab === 'dashboard' ? (
            <Dashboard sessions={sessions} startDates={startDates} />
          ) : (
            <Schedule 
              startDates={startDates} 
              sessions={sessions} 
              onAddSession={handleAddSession}
              onUpdateSession={handleUpdateSession}
              onDeleteSession={handleDeleteSession}
            />
          )}
        </main>
      )}
    </div>
  );
}

export default App;
