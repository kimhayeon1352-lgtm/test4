import { useState } from 'react';
import { 
  User, Mail, Phone, ShieldCheck, Cpu, 
  Briefcase, FolderGit2, Plus, Trash2, ChevronRight, HelpCircle
} from 'lucide-react';
import { ProfileData, Project, Experience, SkillCategory } from '../types';

interface EditPanelProps {
  data: ProfileData;
  onChange: (newData: ProfileData) => void;
}

type TabType = 'basic' | 'contact' | 'skills' | 'experiences' | 'projects';

export default function EditPanel({ data, onChange }: EditPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('basic');

  // Multi-item helper updates
  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const updateContact = (contactField: string, value: string) => {
    onChange({
      ...data,
      contact: {
        ...data.contact,
        [contactField]: value
      }
    });
  };

  // Strengths handlers
  const handleStrengthChange = (index: number, val: string) => {
    const list = [...data.strengths];
    list[index] = val;
    updateField('strengths', list);
  };

  const addStrength = () => {
    updateField('strengths', [...data.strengths, "새로운 핵심 강점 기술"]);
  };

  const removeStrength = (index: number) => {
    const list = data.strengths.filter((_, i) => i !== index);
    updateField('strengths', list);
  };

  // Skills handlers
  const handleSkillCategoryChange = (catId: string, name: string) => {
    const nextCategories = data.skills.map(cat => 
      cat.id === catId ? { ...cat, category: name } : cat
    );
    updateField('skills', nextCategories);
  };

  const handleSkillItemsChange = (catId: string, commaString: string) => {
    const nextCategories = data.skills.map(cat => 
      cat.id === catId ? { ...cat, skills: commaString.split(',').map(s => s.trim()).filter(Boolean) } : cat
    );
    updateField('skills', nextCategories);
  };

  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      id: `s-${Date.now()}`,
      category: "새 분야 (예: Backend)",
      skills: ["Node.js", "Java"]
    };
    updateField('skills', [...data.skills, newCat]);
  };

  const removeSkillCategory = (catId: string) => {
    updateField('skills', data.skills.filter(c => c.id !== catId));
  };

  // Experiences handlers
  const handleExperienceChange = (id: string, expField: keyof Experience, val: any) => {
    const list = data.experiences.map(exp => 
      exp.id === id ? { ...exp, [expField]: val } : exp
    );
    updateField('experiences', list);
  };

  const handleAchievementChange = (expId: string, aIndex: number, val: string) => {
    const list = data.experiences.map(exp => {
      if (exp.id === expId) {
        const nextAchievements = [...exp.achievements];
        nextAchievements[aIndex] = val;
        return { ...exp, achievements: nextAchievements };
      }
      return exp;
    });
    updateField('experiences', list);
  };

  const addAchievement = (expId: string) => {
    const list = data.experiences.map(exp => {
      if (exp.id === expId) {
        return { ...exp, achievements: [...exp.achievements, "새로운 성과/기여 세부 사항"] };
      }
      return exp;
    });
    updateField('experiences', list);
  };

  const removeAchievement = (expId: string, aIndex: number) => {
    const list = data.experiences.map(exp => {
      if (exp.id === expId) {
        return { ...exp, achievements: exp.achievements.filter((_, i) => i !== aIndex) };
      }
      return exp;
    });
    updateField('experiences', list);
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: `e-${Date.now()}`,
      company: "새로운 회사명",
      role: "직무명",
      period: "2024.01 ~ 2024.06",
      description: "간단히 진행한 업무의 대표 역할을 서술해주세요.",
      achievements: ["어떤 기술을 통해 성능을 개선했는지 등 구체적 성과를 입력하세요."]
    };
    updateField('experiences', [...data.experiences, newExp]);
  };

  const removeExperience = (id: string) => {
    updateField('experiences', data.experiences.filter(e => e.id !== id));
  };

  // Projects handlers
  const handleProjectChange = (id: string, projField: keyof Project, val: any) => {
    const list = data.projects.map(p => 
      p.id === id ? { ...p, [projField]: val } : p
    );
    updateField('projects', list);
  };

  const handleProjectTagsChange = (id: string, commaString: string) => {
    const resolvedTags = commaString.split(',').map(t => t.trim()).filter(Boolean);
    const list = data.projects.map(p => 
      p.id === id ? { ...p, tags: resolvedTags } : p
    );
    updateField('projects', list);
  };

  const addProject = () => {
    const newProj: Project = {
      id: `p-${Date.now()}`,
      title: "새 프로젝트 이름",
      period: "2024.03 ~ 24.05",
      description: "어떤 프로젝트인지 상세 요약을 기술합니다.",
      tags: ["React", "CSS"],
      link: "",
      contributions: "내가 구현한 상세 피처 및 가여사항을 입력하세요."
    };
    updateField('projects', [...data.projects, newProj]);
  };

  const removeProject = (id: string) => {
    updateField('projects', data.projects.filter(p => p.id !== id));
  };

  // Common input style
  const inputClass = "w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white dark:bg-zinc-950 text-xs md:text-sm text-slate-800 dark:text-zinc-200 transition outline-none";
  const textareaClass = "w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white dark:bg-zinc-950 text-xs md:text-sm text-slate-800 dark:text-zinc-200 transition outline-none resize-none h-28";
  
  // Navigation lists
  const tabs = [
    { id: 'basic', label: '기본 정보', icon: User },
    { id: 'contact', label: '연락처', icon: Mail },
    { id: 'skills', label: '역량 / 기술', icon: Cpu },
    { id: 'experiences', label: '경력 관리', icon: Briefcase },
    { id: 'projects', label: '프로젝트', icon: FolderGit2 }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 bg-slate-50 dark:bg-zinc-950 p-4 md:p-6 rounded-2xl border border-gray-100 dark:border-zinc-900 shadow-xs">
      
      {/* LEFT NAVIGATION COLUMN */}
      <div className="lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 border-b lg:border-b-0 lg:border-r border-gray-200/60 dark:border-zinc-850 pr-0 lg:pr-5 shrink-0 no-scrollbar">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap transition cursor-pointer text-left w-auto lg:w-full ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white dark:bg-zinc-900 border border-gray-200/40 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-850'
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span>{tab.label}</span>
              <ChevronRight className="w-3.5 h-3.5 ml-auto hidden lg:block opacity-65" />
            </button>
          );
        })}
      </div>

      {/* RIGHT CONTENT WORKSPACE */}
      <div className="flex-1 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850/60 p-5 md:p-6 rounded-2xl shadow-sm">
        
        {/* TAB 1: BASIC INFO */}
        {activeTab === 'basic' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 mb-2">
                <User className="text-blue-500 w-4 h-4" /> 기본 인적 사항
              </h3>
              <p className="text-xs text-slate-400 dark:text-zinc-500 mb-4">
                이력서의 최상단에 강조되는 대표 이름과 아바타 이미지 주소를 조율합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">한글 이름</label>
                <input 
                  type="text" 
                  value={data.name || ''} 
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">영문 이름 (English Name)</label>
                <input 
                  type="text" 
                  value={data.englishName || ''} 
                  onChange={(e) => updateField('englishName', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">대표 한 줄 직무 타이틀</label>
                <input 
                  type="text" 
                  value={data.title || ''} 
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="예: Frontend Developer"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">프로필 아바타 이미지 주소 (Unsplash/Gravatar 등)</label>
                <input 
                  type="text" 
                  value={data.avatar || ''} 
                  onChange={(e) => updateField('avatar', e.target.value)}
                  placeholder="PNG/JPG 이미지 URL 주소"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">핵심 캐치프레이즈 (태그라인)</label>
              <input 
                type="text" 
                value={data.tagline || ''} 
                onChange={(e) => updateField('tagline', e.target.value)}
                placeholder="사용자 눈길을 끄는 세련된 핵심 요약 문구"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">자기소개 본문 (About Me)</label>
              <textarea 
                value={data.aboutMe || ''} 
                onChange={(e) => updateField('aboutMe', e.target.value)}
                placeholder="어떤 개발 신조를 지녔는지, 본인의 장차 목표를 친절하게 소개해보세요."
                className={textareaClass}
              />
            </div>
          </div>
        )}

        {/* TAB 2: CONTACT */}
        {activeTab === 'contact' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5 mb-2">
                <Mail className="text-blue-500 w-4 h-4" /> 연락처 및 소셜 정보
              </h3>
              <p className="text-xs text-slate-400 dark:text-zinc-500 mb-4 font-normal">
                이메일, 연락 가능한 전화번호 및 깃허브, 개인 블로그 네트워크 URL을 수정합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">이메일 주소</label>
                <input 
                  type="email" 
                  value={data.contact?.email || ''} 
                  onChange={(e) => updateContact('email', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">전화 번호</label>
                <input 
                  type="text" 
                  value={data.contact?.phone || ''} 
                  onChange={(e) => updateContact('phone', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">GitHub 주소</label>
                <input 
                  type="text" 
                  value={data.contact?.github || ''} 
                  onChange={(e) => updateContact('github', e.target.value)}
                  placeholder="github.com/사용자아이디"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-zinc-400">블로그 주소</label>
                <input 
                  type="text" 
                  value={data.contact?.blog || ''} 
                  onChange={(e) => updateContact('blog', e.target.value)}
                  placeholder="blog.example.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: STRENGTHS & SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            
            {/* STRENGTHS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2 border-gray-100 dark:border-zinc-800">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <ShieldCheck className="text-blue-500 w-4 h-4" /> 핵심 역량 (Strengths) 항목 관리
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-zinc-500">지닌 고유 강점들을 요약하여 표시할 카드 목록입니다.</p>
                </div>
                <button 
                  onClick={addStrength}
                  className="flex items-center gap-1 text-xs font-bold px-2 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer transition"
                >
                  <Plus className="w-3.5 h-3.5" /> 추가
                </button>
              </div>

              <div className="space-y-2">
                {data.strengths.map((str, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <span className="text-xs font-extrabold text-blue-500 shrink-0 w-5">{index + 1}</span>
                    <input 
                      type="text" 
                      value={str} 
                      onChange={(e) => handleStrengthChange(index, e.target.value)}
                      className={inputClass}
                    />
                    <button 
                      onClick={() => removeStrength(index)}
                      className="p-2 text-rose-500 hover:text-rose-600 bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded-lg cursor-pointer transition shrink-0"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* SKILLS */}
            <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Cpu className="text-blue-500 w-4 h-4" /> 기술 스택 분류 (Tech Stack)
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-zinc-500">보유한 기술 지식을 대분류별로 설정하며, 각 기술들은 쉼표(,)로 연결합니다.</p>
                </div>
                <button 
                  onClick={addSkillCategory}
                  className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer transition"
                >
                  <Plus className="w-3.5 h-3.5" /> 새 분류 추가
                </button>
              </div>

              <div className="space-y-4">
                {data.skills.map((cat, idx) => (
                  <div key={cat.id || idx} className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-850/40 border border-gray-250 dark:border-zinc-800/80 space-y-3 relative">
                    <button 
                      onClick={() => removeSkillCategory(cat.id)}
                      className="absolute top-4 right-4 p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/40 rounded-md cursor-pointer transition"
                      title="분류 삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="w-2/3 space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">대분류명</label>
                      <input 
                        type="text" 
                        value={cat.category}
                        onChange={(e) => handleSkillCategoryChange(cat.id, e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">기술 세부 항목들 (쉼표로 구분)</label>
                      <input 
                        type="text" 
                        value={cat.skills.join(', ')}
                        onChange={(e) => handleSkillItemsChange(cat.id, e.target.value)}
                        placeholder="React, TypeScript, Redux (쉼표 기입)"
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: EXPERIENCES */}
        {activeTab === 'experiences' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b pb-2 border-gray-100 dark:border-zinc-800">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5">
                  <Briefcase className="text-blue-500 w-4 h-4" /> 경력 및 이력 데이터 관리
                </h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500">소속되었던 조직, 기간, 그리고 핵심 성과 리스트를 나열합니다.</p>
              </div>
              <button 
                onClick={addExperience}
                className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer transition shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" /> 새 경력 추가
              </button>
            </div>

            <div className="space-y-6">
              {data.experiences.map((exp, expIdx) => (
                <div key={exp.id || expIdx} className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 space-y-4 relative bg-slate-50/50 dark:bg-zinc-850/20">
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="text-[10px] bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 px-2 py-0.5 rounded font-bold">
                      # {expIdx + 1}
                    </span>
                    <button 
                      onClick={() => removeExperience(exp.id)}
                      className="p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/40 rounded-md cursor-pointer transition"
                      title="경력 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">회사 / 기관명</label>
                      <input 
                        type="text" 
                        value={exp.company}
                        onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">수행 역할 / 직급</label>
                      <input 
                        type="text" 
                        value={exp.role}
                        onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">활동 기간</label>
                      <input 
                        type="text" 
                        value={exp.period}
                        onChange={(e) => handleExperienceChange(exp.id, 'period', e.target.value)}
                        placeholder="예: 2024.01 ~ 현재"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">주요 수행 업무 요약</label>
                    <input 
                      type="text" 
                      value={exp.description}
                      onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {/* Achievements section */}
                  <div className="space-y-3 pt-3 border-t border-dashed border-gray-200 dark:border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600 dark:text-zinc-400 flex items-center gap-1">
                        🏆 상세 성과 / 기여 리스트
                      </span>
                      <button 
                        onClick={() => addAchievement(exp.id)}
                        className="text-[10px] font-bold text-blue-600 dark:text-emerald-400 hover:underline cursor-pointer flex items-center gap-0.5"
                      >
                        <Plus className="w-3 h-3" /> 성과 추가
                      </button>
                    </div>

                    <div className="space-y-2">
                      {exp.achievements?.map((ach, aIdx) => (
                        <div key={aIdx} className="flex gap-2 items-center">
                          <input 
                            type="text" 
                            value={ach} 
                            onChange={(e) => handleAchievementChange(exp.id, aIdx, e.target.value)}
                            className={`${inputClass} !py-1.5`}
                          />
                          <button 
                            onClick={() => removeAchievement(exp.id, aIdx)}
                            className="p-1.5 text-rose-400 hover:text-rose-600 cursor-pointer transition"
                            title="성과 설명 삭제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b pb-2 border-gray-100 dark:border-zinc-800">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-200 flex items-center gap-1.5">
                  <FolderGit2 className="text-blue-500 w-4 h-4" /> 주요 프로젝트 관리
                </h3>
                <p className="text-xs text-slate-400 dark:text-zinc-500">어필하고 싶은 대표 포트폴리오 프로젝트 성과물 카드를 설계합니다.</p>
              </div>
              <button 
                onClick={addProject}
                className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer transition shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" /> 새 프로젝트 추가
              </button>
            </div>

            <div className="space-y-6">
              {data.projects.map((proj, projIdx) => (
                <div key={proj.id || projIdx} className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 space-y-4 relative bg-slate-50/50 dark:bg-zinc-850/20">
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="text-[10px] bg-indigo-100 text-indigo-850 dark:bg-zinc-800 dark:text-zinc-300 px-2 py-0.5 rounded font-bold">
                      project #{projIdx + 1}
                    </span>
                    <button 
                      onClick={() => removeProject(proj.id)}
                      className="p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/40 rounded-md cursor-pointer transition"
                      title="프로젝트 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">프로젝트명</label>
                      <input 
                        type="text" 
                        value={proj.title}
                        onChange={(e) => handleProjectChange(proj.id, 'title', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">진행 기간</label>
                      <input 
                        type="text" 
                        value={proj.period}
                        onChange={(e) => handleProjectChange(proj.id, 'period', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">깃허브/런칭 주소 (Link)</label>
                      <input 
                        type="text" 
                        value={proj.link || ''}
                        onChange={(e) => handleProjectChange(proj.id, 'link', e.target.value)}
                        placeholder="hayeon.dev/project"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">프로젝트 개요 및 한줄 설명</label>
                    <input 
                      type="text" 
                      value={proj.description}
                      onChange={(e) => handleProjectChange(proj.id, 'description', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">사용 기술 태그 (쉼표로 구분)</label>
                    <input 
                      type="text" 
                      value={proj.tags.join(', ')}
                      onChange={(e) => handleProjectTagsChange(proj.id, e.target.value)}
                      placeholder="React, TypeScript, Redux"
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">나의 역할 및 가치 기여 항목 (My Contributions)</label>
                    <textarea 
                      value={proj.contributions || ''}
                      onChange={(e) => handleProjectChange(proj.id, 'contributions', e.target.value)}
                      placeholder="자신이 핵심적으로 맡은 기능과, 그를 통해 해결한 기술 부채 및 최적화 기여를 자세히 쓰세요."
                      className={`${textareaClass} h-20`}
                    />
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
