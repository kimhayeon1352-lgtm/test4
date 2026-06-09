import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Edit3, Eye, Printer, RotateCcw, 
  FileJson, Download, Upload, Check, AlertCircle, Sparkles
} from 'lucide-react';
import { ProfileData, ThemePreset } from './types';
import { defaultProfileData } from './defaultData';
import PreviewCard from './components/PreviewCard';
import EditPanel from './components/EditPanel';

const STORAGE_KEY = 'hayeon_intro_profile_v1';
const THEME_KEY = 'hayeon_intro_theme_v1';

export default function App() {
  const [profileData, setProfileData] = useState<ProfileData>(defaultProfileData);
  const [theme, setTheme] = useState<ThemePreset>('classic');
  const [mode, setMode] = useState<'preview' | 'edit'>('preview');
  
  // JSON Backup dialog states
  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [backupMessage, setBackupMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setProfileData(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse saved profile data:", e);
      }
    }

    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'classic' || savedTheme === 'warm' || savedTheme === 'dark') {
      setTheme(savedTheme as ThemePreset);
    }
  }, []);

  // Save to localStorage when profileData or theme changes
  const handleProfileChange = (newData: ProfileData) => {
    setProfileData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    triggerNotification('변경 사항이 자동으로 로컬에 임시 저장되었습니다.');
  };

  const handleThemeChange = (newTheme: ThemePreset) => {
    setTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    triggerNotification(`테마가 '${newTheme === 'classic' ? '클래식' : newTheme === 'warm' ? '따뜻한 샌드' : '코스믹 다크'}'로 변경되었습니다.`);
  };

  // Temporary toast feedback
  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(prev => prev === msg ? null : prev);
    }, 2800);
  };

  // Reset to default
  const handleReset = () => {
    if (window.confirm('모든 입력 내용을 초기 기본 템플릿(김하연님 기준)으로 복원하시겠습니까? 현재 작성하신 데이터는 즉시 덮어씌워집니다.')) {
      setProfileData(defaultProfileData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProfileData));
      triggerNotification('프로필 정보가 초기값으로 복원되었습니다.');
    }
  };

  // Handle local print
  const handlePrint = () => {
    window.print();
  };

  // Open Backup Modal
  const openBackupModal = () => {
    setJsonText(JSON.stringify(profileData, null, 2));
    setBackupMessage(null);
    setIsBackupOpen(true);
  };

  // Save imported JSON
  const applyImportedJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed.name || !parsed.title) {
        throw new Error("필수 필드(이름 또는 타이틀)가 누락되었습니다.");
      }
      setProfileData(parsed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      setBackupMessage({ type: 'success', text: '프로필 설정을 완벽하게 로드했습니다!' });
      triggerNotification('JSON 설정이 정상 도입되었습니다.');
      setTimeout(() => setIsBackupOpen(false), 800);
    } catch (err: any) {
      setBackupMessage({ type: 'error', text: `불러오기 실패: ${err.message || '유효하지 않은 형성의 JSON 데이터입니다.'}` });
    }
  };

  // Copy JSON to clipboard
  const copyJsonToClipboard = () => {
    navigator.clipboard.writeText(jsonText);
    setBackupMessage({ type: 'success', text: '클립보드에 코드가 성공적으로 복사되었습니다!' });
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-zinc-950 text-slate-800 dark:text-zinc-200 transition-colors duration-200">
      
      {/* GLOBAL HEADER BAR - HIDDEN IN PRINT */}
      <header className="no-print sticky top-0 z-30 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-zinc-800 shadow-xs px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Title */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight font-display text-slate-900 dark:text-zinc-100 leading-tight">
                Introduce Me
              </h1>
              <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">
                실시간 반응형 자기소개 카드 빌더
              </span>
            </div>
          </div>

          {/* Controls: Mode & Preset Templates */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* View Mode Toggle */}
            <div className="bg-slate-100 dark:bg-zinc-800 p-0.5.5 rounded-lg flex items-center border border-slate-200/40 dark:border-zinc-700/60 shadow-xs">
              <button
                onClick={() => setMode('preview')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition duration-150 cursor-pointer ${
                  mode === 'preview' 
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-teal-400 shadow-xs' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>미리보기</span>
              </button>
              <button
                onClick={() => setMode('edit')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition duration-150 cursor-pointer ${
                  mode === 'edit' 
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-teal-400 shadow-xs' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>이용자 수정</span>
              </button>
            </div>

            {/* Theme Selectors */}
            <div className="flex items-center gap-1 bg-slate-100/60 dark:bg-zinc-800/60 p-1 rounded-lg">
              <button 
                onClick={() => handleThemeChange('classic')}
                className={`w-5 h-5 rounded-full bg-slate-800 border-2 transition ${theme === 'classic' ? 'border-blue-500 ring-2 ring-blue-100 scale-110' : 'border-transparent'}`}
                title="클래식 슬레이트 테마"
              />
              <button 
                onClick={() => handleThemeChange('warm')}
                className={`w-5 h-5 rounded-full bg-[#c084fc] border-2 transition ${theme === 'warm' ? 'border-amber-500 ring-2 ring-amber-100 scale-110' : 'border-transparent'}`}
                title="아늑한 웜 샌드 테마"
              />
              <button 
                onClick={() => handleThemeChange('dark')}
                className={`w-5 h-5 rounded-full bg-emerald-500 border-2 transition ${theme === 'dark' ? 'border-zinc-300 ring-2 ring-emerald-950 scale-110' : 'border-transparent'}`}
                title="세련된 미드나이트 테마"
              />
            </div>

            <div className="h-6 w-[1px] bg-slate-200 dark:bg-zinc-800 hidden sm:block" />

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrint}
                className="p-2 bg-white dark:bg-zinc-800 border border-slate-200/80 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 rounded-lg hover:border-slate-350 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-zinc-750 transition cursor-pointer shadow-2xs"
                title="인쇄하기 (PDF 저장)"
              >
                <Printer className="w-4 h-4" />
              </button>
              <button
                onClick={openBackupModal}
                className="p-2 bg-white dark:bg-zinc-800 border border-slate-200/80 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 rounded-lg hover:border-slate-350 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-zinc-750 transition cursor-pointer shadow-2xs animate-pulse"
                title="JSON 가져오기 / 내보내기"
              >
                <FileJson className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="p-2 bg-slate-100 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-rose-950/30 rounded-lg transition cursor-pointer"
                title="기본값(김하연 프로필) 복원"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* TOAST SYSTEM - HIDDEN IN PRINT */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            className="no-print fixed bottom-6 right-6 z-50 bg-slate-900/95 dark:bg-zinc-850/95 text-white text-xs px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <Check className="w-4.5 h-4.5 text-green-400 shrink-0" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE CONTENT WORKSPACE */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 select-safe">
        
        {/* EDIT STATE */}
        {mode === 'edit' && (
          <div className="no-print space-y-6">
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl max-w-4xl mx-auto text-blue-900 dark:text-blue-300">
              <h4 className="text-xs font-bold flex items-center gap-1.5 mb-1">
                ✏️ 실시간 이력 편집 모드 안내
              </h4>
              <p className="text-[11px] leading-relaxed opacity-90">
                원하는 내용(이름, 아바타, 세부 경력, 기술 등)을 자유롭게 기입하면 실시간으로 임시 보관함에 즉각 동기화됩니다. 완료 후 상단의 <strong>'미리보기'</strong> 탭을 클릭하여 완성 상태의 프리미엄 그래픽 레이아웃을 확인하세요.
              </p>
            </div>
            <EditPanel data={profileData} onChange={handleProfileChange} />
          </div>
        )}

        {/* PREVIEW LAYOUT (ALWAYS VISIBLE IN PRINT WITH CUSTOM SCALE) */}
        <div className={mode === 'preview' ? 'block' : 'hidden md:block opacity-65 pointer-events-none saturate-50'}>
          <div className="no-print text-center mb-6 block md:hidden">
            <span className="text-xs text-slate-400 bg-slate-200/50 dark:bg-zinc-900 px-3 py-1.5 rounded-full inline-block">
              📱 모바일 해상도 맞춤 화면입니다.
            </span>
          </div>
          <PreviewCard data={profileData} theme={theme} />
        </div>

      </main>

      {/* BACKUP & IMPORT MODAL POPUP */}
      <AnimatePresence>
        {isBackupOpen && (
          <div className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div 
              className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 shadow-xl"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="p-5 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-950 dark:text-zinc-100 flex items-center gap-1.5">
                    <FileJson className="w-4.5 h-4.5 text-blue-500" /> JSON 설정 데이터 내보내기/가져오기
                  </h3>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-1">
                    프로필을 백업하거나, 다른 기기에서 가져오기 위해 JSON 소스를 활용할 수 있습니다.
                  </p>
                </div>
                <button 
                  onClick={() => setIsBackupOpen(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  ✕ 닫기
                </button>
              </div>

              <div className="p-5 space-y-4">
                <textarea
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  className="font-mono text-xs w-full h-[280px] p-3 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 select-text outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="가져오실 프로필 JSON 데이터를 붙여넣거나 복사하세요."
                />

                {/* Status messages */}
                {backupMessage && (
                  <div className={`p-3 rounded-lg text-xs flex items-center gap-1.5 ${
                    backupMessage.type === 'success' 
                      ? 'bg-green-100/50 dark:bg-green-950/30 text-green-700 dark:text-green-300 border border-green-500/20' 
                      : 'bg-rose-100/50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-500/20'
                  }`}>
                    {backupMessage.type === 'success' ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                    <span>{backupMessage.text}</span>
                  </div>
                )}

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={copyJsonToClipboard}
                    className="flex items-center gap-1 px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-bold text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 rounded-lg cursor-pointer transition"
                  >
                    <Download className="w-3.5 h-3.5" /> 코드 복사
                  </button>
                  <button
                    onClick={applyImportedJson}
                    className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white rounded-lg cursor-pointer transition shadow-sm"
                  >
                    <Upload className="w-3.5 h-3.5" /> 가져오기 적용
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
