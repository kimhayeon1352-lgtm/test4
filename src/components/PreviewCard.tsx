import { motion } from 'motion/react';
import { Mail, Phone, Github, Globe, Star, MapPin, Briefcase, Award, FolderGit2, Calendar, Link2 } from 'lucide-react';
import { ProfileData, ThemePreset } from '../types';

interface PreviewCardProps {
  data: ProfileData;
  theme: ThemePreset;
}

export default function PreviewCard({ data, theme }: PreviewCardProps) {
  // Theme styling definitions
  const themeStyles = {
    classic: {
      wrapper: "bg-zinc-100 text-black font-sans min-h-screen p-2 md:p-8",
      card: "max-w-4xl mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden print-full",
      heroBg: "bg-black text-white relative py-16 px-6 md:px-12 border-b-4 border-black",
      badge: "bg-zinc-100 text-black border border-black font-semibold text-xs rounded-none",
      accentBadge: "bg-black text-white border border-black font-semibold text-xs rounded-none",
      sectionHeading: "text-2xl font-black font-display uppercase tracking-[0.02em] text-black border-b-4 pb-2 border-black flex items-center gap-2",
      textMuted: "text-zinc-550 text-xs uppercase tracking-widest font-bold",
      textBody: "text-zinc-900 leading-relaxed text-sm md:text-base font-normal",
      subCard: "bg-zinc-50 hover:bg-zinc-100 border-2 border-black rounded-none p-5 transition-all duration-200",
      iconColor: "text-black",
      iconBg: "bg-black text-white rounded-none",
      timelinePoint: "bg-black",
      timelineLine: "border-black",
      contactIcon: "bg-transparent hover:bg-white hover:text-slate-900 border border-white/30 text-white",
    },
    warm: {
      wrapper: "bg-[#fcf8f2] text-[#1c1917] font-sans min-h-screen p-2 md:p-8",
      card: "max-w-4xl mx-auto bg-white border-2 border-[#1c1917] shadow-[6px_6px_0px_0px_rgba(28,25,23,1)] overflow-hidden print-full",
      heroBg: "bg-[#1c1917] text-[#fbfbf9] relative py-16 px-6 md:px-12 border-b-2 border-[#1c1917]",
      badge: "bg-[#faf6f0] text-[#1c1917] hover:bg-amber-50 border border-[#1c1917] rounded-none",
      accentBadge: "bg-amber-100 text-[#1c1917] border border-[#1c1917] rounded-none",
      sectionHeading: "text-2xl font-black font-display uppercase tracking-[0.02em] text-[#1c1917] border-b-2 pb-2 border-[#1c1917] flex items-center gap-2",
      textMuted: "text-[#1c1917]/70 text-xs font-semibold",
      textBody: "text-[#292524] leading-relaxed text-sm md:text-base",
      subCard: "bg-[#fffdfa] hover:bg-[#faf6f0] border-2 border-[#1c1917]/80 rounded-none p-5 transition-all duration-200",
      iconColor: "text-[#1c1917]",
      iconBg: "bg-[#faf5ee] text-[#1c1917] border border-[#1c1917] rounded-none",
      timelinePoint: "bg-[#1c1917]",
      timelineLine: "border-[#1c1917]",
      contactIcon: "bg-white/10 hover:bg-white text-[#fffdfa] hover:text-[#1c1917] border border-white/20",
    },
    dark: {
      wrapper: "bg-black text-zinc-300 font-sans min-h-screen p-2 md:p-8",
      card: "max-w-4xl mx-auto bg-zinc-950 border-3 border-zinc-800 shadow-[10px_10px_0px_0px_rgba(39,39,42,0.6)] overflow-hidden print-full",
      heroBg: "bg-zinc-950 text-white relative py-16 px-6 md:px-12 border-b-3 border-zinc-800",
      badge: "bg-zinc-900 text-zinc-300 hover:bg-zinc-850 border border-zinc-850 rounded-none font-medium text-xs",
      accentBadge: "bg-zinc-800 text-white border border-zinc-700 rounded-none font-medium text-xs",
      sectionHeading: "text-2xl font-black font-display uppercase tracking-[0.02em] text-white border-b-3 pb-2 border-zinc-800 flex items-center gap-2",
      textMuted: "text-zinc-550 text-xs uppercase tracking-widest font-bold",
      textBody: "text-zinc-400 leading-relaxed text-sm md:text-base",
      subCard: "bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-none p-5 transition-all duration-200",
      iconColor: "text-zinc-200",
      iconBg: "bg-zinc-850 text-zinc-300 rounded-none",
      timelinePoint: "bg-white",
      timelineLine: "border-zinc-800",
      contactIcon: "bg-zinc-900 hover:bg-white hover:text-black text-zinc-300 border border-zinc-800",
    }
  };

  const style = themeStyles[theme];

  // Helper safe renderer for lists/arrays
  const displayStrengths = Array.isArray(data.strengths) ? data.strengths : [];
  const displaySkills = Array.isArray(data.skills) ? data.skills : [];
  const displayExperiences = Array.isArray(data.experiences) ? data.experiences : [];
  const displayProjects = Array.isArray(data.projects) ? data.projects : [];

  return (
    <div className={style.wrapper}>
      <motion.div 
        className={style.card}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* HERO SECTION */}
        <div className={`${style.heroBg} relative overflow-hidden`}>
          {/* Subtle Grid overlay for visual flair */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent)] pointer-events-none" />
          
          {/* Background Decorative Stark Text from Bold Typography Specification */}
          <div className="absolute right-0 bottom-[-40px] pointer-events-none select-none overflow-hidden hidden md:block">
            <span className="text-[130px] font-black text-white/[0.04] dark:text-white/[0.02] leading-none tracking-tighter uppercase inline-block">
              {data.title || "CREATIVE"}
            </span>
          </div>
          
          <div className="relative flex flex-col md:flex-row items-center gap-8 z-10">
            {/* Avatar Photo */}
            <motion.div 
              className="relative group shrink-0"
              whileHover={{ scale: 1.03 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-400 to-indigo-500 rounded-full blur opacity-25 group-hover:opacity-40 transition-opacity" />
              {data.avatar ? (
                <img 
                  src={data.avatar} 
                  alt={data.name} 
                  className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover border-4 border-white/20 shadow-xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-zinc-700 border-4 border-white/20 shadow-xl flex items-center justify-center font-bold text-2xl">
                  {data.name?.[0] || '프로필'}
                </div>
              )}
            </motion.div>

            {/* Title & Name */}
            <div className="text-center md:text-left flex-1 select-text">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2 justify-center md:justify-start">
                <span className="text-[10px] md:text-xs tracking-[0.3em] font-semibold text-zinc-400 dark:text-zinc-500 uppercase">
                  {data.title || "DEVELOPER"} //
                </span>
                <span className="text-xs md:text-sm font-light italic tracking-tight text-zinc-400 dark:text-zinc-500 lowercase">
                  {data.englishName || "hayeon"}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] uppercase leading-[0.9] pr-2 break-all">
                {data.name}
              </h1>
              <p className="mt-4 text-xs md:text-sm text-zinc-300 dark:text-zinc-400 max-w-2xl leading-relaxed font-normal">
                {data.tagline}
              </p>

              {/* CONTACT DETAILS (Stark Badges) */}
              <div className="mt-6 flex flex-wrap gap-2 justify-center md:justify-start print:mt-4">
                {data.contact?.email && (
                  <a 
                    href={`mailto:${data.contact.email}`} 
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all ${style.contactIcon}`}
                    title="이메일 보내기"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{data.contact.email}</span>
                  </a>
                )}
                {data.contact?.phone && (
                  <a 
                    href={`tel:${data.contact.phone}`} 
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all ${style.contactIcon}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{data.contact.phone}</span>
                  </a>
                )}
                {data.contact?.github && (
                  <a 
                    href={data.contact.github.startsWith('http') ? data.contact.github : `https://${data.contact.github}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all ${style.contactIcon}`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {data.contact?.blog && (
                  <a 
                    href={data.contact.blog.startsWith('http') ? data.contact.blog : `https://${data.contact.blog}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all ${style.contactIcon}`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Blog</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CONTAINER: MAIN LAYOUT */}
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          
          {/* LEFT/MAIN COLUMN (2/3 width) */}
          <div className="lg:col-span-2 space-y-8 md:space-y-10">
            
            {/* ABOUT ME */}
            <section className="space-y-3">
              <h2 className={style.sectionHeading}>
                <MapPin className={`w-5 h-5 ${style.iconColor}`} />
                소개 (About Me)
              </h2>
              <p className={style.textBody}>
                {data.aboutMe}
              </p>
            </section>

            {/* WORK EXPERIENCES */}
            {displayExperiences.length > 0 && (
              <section className="space-y-4">
                <h2 className={style.sectionHeading}>
                  <Briefcase className={`w-5 h-5 ${style.iconColor}`} />
                  경력 (Experience)
                </h2>
                
                <div className="relative pl-6 border-l-2 ml-3 space-y-8 py-2 timeline-container overflow-hidden">
                  {displayExperiences.map((exp, index) => (
                    <motion.div 
                      key={exp.id || index}
                      className="relative"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {/* Timeline dot */}
                      <span className={`absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-zinc-900 shadow-md ${style.timelinePoint}`} />
                      
                      {/* Experience Item */}
                      <div className="space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                            {exp.company}
                            {index === 0 && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 border border-blue-500/20 uppercase tracking-widest leading-none">
                                Hiring
                              </span>
                            )}
                          </h3>
                          <span className={`text-xs ml-0 sm:ml-auto block sm:inline-block px-2.5 py-0.5 rounded-full font-medium ${style.badge}`}>
                            {exp.period}
                          </span>
                        </div>
                        
                        <div className="text-xs font-semibold text-sky-600 dark:text-emerald-400 tracking-wider">
                          {exp.role}
                        </div>
                        
                        <p className={`text-sm ${style.textBody}`}>
                          {exp.description}
                        </p>

                        {/* Achievements list */}
                        {exp.achievements && exp.achievements.length > 0 && (
                          <ul className="mt-2 space-y-1 pl-4 list-disc text-xs text-slate-500 dark:text-zinc-400">
                            {exp.achievements.map((ach, ai) => (
                              <li key={ai} className="leading-relaxed">
                                {ach}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* KEY PROJECTS */}
            {displayProjects.length > 0 && (
              <section className="space-y-4">
                <h2 className={style.sectionHeading}>
                  <FolderGit2 className={`w-5 h-5 ${style.iconColor}`} />
                  주요 프로젝트 (Projects)
                </h2>
                
                <div className="grid grid-cols-1 gap-6">
                  {displayProjects.map((proj, index) => (
                    <motion.div 
                      key={proj.id || index}
                      className={style.subCard}
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-zinc-100 flex items-center gap-1.5">
                            {proj.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400 dark:text-zinc-500 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {proj.period}
                            </span>
                            {proj.link && (
                              <a 
                                href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="text-xs text-blue-500 hover:text-blue-600 dark:text-emerald-400 dark:hover:text-emerald-300 flex items-center gap-1 font-semibold transition"
                              >
                                <Link2 className="w-3.5 h-3.5" />
                                Link
                              </a>
                            )}
                          </div>
                        </div>

                        <p className={`text-sm ${style.textBody}`}>
                          {proj.description}
                        </p>

                        {/* Tags */}
                        {proj.tags && proj.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {proj.tags.map((tag, ti) => (
                              <span 
                                key={ti} 
                                className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${style.badge}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Contribution detail */}
                        {proj.contributions && (
                          <div className="mt-3 p-3 rounded-lg bg-slate-100/50 dark:bg-zinc-800/40 border-l-4 border-slate-300 dark:border-zinc-750">
                            <div className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
                              My Contributions & Role
                            </div>
                            <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-300 font-normal">
                              {proj.contributions}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* RIGHT SIDEBAR (1/3 width) - STRENGTHS & SKILLS */}
          <div className="space-y-8 md:space-y-10 lg:pl-4 print:space-y-6">
            
            {/* CORE STRENGTHS */}
            {displayStrengths.length > 0 && (
              <section className="space-y-3">
                <h2 className={style.sectionHeading}>
                  <Award className={`w-5 h-5 ${style.iconColor}`} />
                  핵심 역량 (Strengths)
                </h2>
                <div className="space-y-3">
                  {displayStrengths.map((str, index) => (
                    <motion.div 
                      key={index}
                      className="p-3.5 rounded-xl border border-slate-105 bg-white/40 dark:bg-zinc-900/40 flex items-start gap-2.5 transition shadow-xs"
                      initial={{ opacity: 0, y: 5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className={`w-5.5 h-5.5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${style.iconBg}`}>
                        {index + 1}
                      </span>
                      <p className="text-xs md:text-sm text-slate-700 dark:text-zinc-300 leading-normal font-medium">
                        {str}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {/* SKILLS */}
            {displaySkills.length > 0 && (
              <section className="space-y-4">
                <h2 className={style.sectionHeading}>
                  <Star className={`w-5 h-5 ${style.iconColor}`} />
                  기술 스택 (Skills)
                </h2>
                <div className="space-y-4">
                  {displaySkills.map((cat, index) => (
                    <div key={cat.id || index} className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                        {cat.category}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((skill, si) => (
                          <motion.span 
                            key={si}
                            className={`text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-default ${style.badge}`}
                            whileHover={{ scale: 1.05 }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PRINT ADVICE CARD (no-print) */}
            <div className="no-print p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-950 dark:text-indigo-200">
              <h4 className="text-xs font-bold flex items-center gap-1.5 mb-1.5">
                💡 프린트 / PDF 저장 안내
              </h4>
              <p className="text-[11px] leading-relaxed opacity-90">
                상단의 <strong>인쇄하기(Print)</strong> 버튼을 클릭하면 불필요한 편집 메뉴나 버튼들이 숨겨지고, 깔끔한 1~2페이지용 이력서로 포맷팅되어 출력하거나 PDF로 저장할 수 있습니다.
              </p>
            </div>

          </div>

        </div>

        {/* FOOTER */}
        <div className="border-t border-slate-100 dark:border-zinc-850 p-6 text-center text-xs opacity-60">
          <p>© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
          <p className="mt-1">Powered by React, Tailwind CSS, and Google AI Studio</p>
        </div>

      </motion.div>
    </div>
  );
}
