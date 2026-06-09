import { ProfileData } from './types';

export const defaultProfileData: ProfileData = {
  name: "김하연",
  englishName: "Hayeon Kim",
  title: "Frontend Developer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80",
  tagline: "기술을 통해 일상의 가치를 빛내며, 직관적인 UI와 섬세한 사용자 경험을 추구하는 프론트엔드 개발자입니다.",
  aboutMe: "안녕하세요! 사용자의 눈길이 머무는 세밀한 마이크로 인터랙션부터 탄탄한 설계의 React/TypeScript 웹 앱까지, 가치를 직접 구현하는 프론트엔드 개발자 김하연입니다. 단순 동작을 넘어, 코드 한 줄이 실생활에 전하는 긍정적인 영향을 고민할 때 가장 성취감을 느낍니다. 기획과 비즈니스에 대한 깊이 있는 이해를 바탕으로 동료들과 주도적으로 소통하며 최상의 솔루션을 함께 고민합니다.",
  strengths: [
    "사용자 여정을 고려한 직관적인 UI/UX 설계 및 세밀한 미세 인터랙션 구현",
    "공동 목표를 향한 적극적 소통과 크로스 브라우징, 접근성 가이드라인 준수",
    "성능 저하 원인을 분석하고 구조적인 컴포넌트 설계로 개발 생산성을 향상시키는 습관"
  ],
  skills: [
    {
      id: "s1",
      category: "Frontend Dev",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "JavaScript (ES6+)"]
    },
    {
      id: "s2",
      category: "State & Data",
      skills: ["Redux Toolkit", "Recoil", "React Query", "Rest API", "Firebase"]
    },
    {
      id: "s3",
      category: "Tools & Testing",
      skills: ["Git / GitHub", "Vite", "ESLint / Prettier", "Webpack", "Figma"]
    }
  ],
  experiences: [
    {
      id: "e1",
      company: "스타트업 테크랩 (Tech Lab)",
      role: "프론트엔드 개발자",
      period: "2024.03 ~ 현재",
      description: "B2B SaaS 협업 대시보드의 메인 웹 클라이언트 개발 및 디자인 시스템 구축 기여",
      achievements: [
        "대시보드 실시간 차트 렌더링 최적화를 통한 페이지 로드 타임 35% 단축",
        "팀 내 생산성 제고를 위해 Reusable UI 컴포넌트 25개 이상 패키지화",
        "반응형 웹 그리드 도입 및 접근성 표준 준수로 사용자 이탈 발생 건수 15% 감축"
      ]
    },
    {
      id: "e2",
      company: "코드브릿지 부트캠프 (CodeBridge Web)",
      role: "프론트엔드 튜터 & 멘토링",
      period: "2023.09 ~ 2024.01",
      description: "웹 프로그래밍 기초 체력 다지기 과정 어시스트 및 팀 프로젝트 협업 멘토링",
      achievements: [
        "40명 이상의 입문자를 설계 지원 및 에러 디버깅 세션 리드",
        "Git Flow 작업 및 브랜치 전략 설명으로 협업 마찰 대폭 경감"
      ]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "Smart Board - 업무 생산성 칸반 보드",
      period: "2024.08 ~ 24.11 (4개월)",
      description: "팀원 간 실시간 업무 현황을 조율하고 피드백을 전달할 수 있는 칸반 기반 태스크 관리 툴",
      tags: ["React", "TypeScript", "Tailwind CSS", "Firebase", "HTML5 Drag & Drop"],
      link: "https://github.com/hayeon-kim/smart-board",
      contributions: "드래그앤드롭 이벤트를 부드럽게 감지하는 UI 인터페이스 설계 및 Firestore 실시간 동기화 데이터베이스 구조 설계"
    },
    {
      id: "p2",
      title: "Hayeon Arc - 감각적인 아카이빙 기술 블로그",
      period: "2023.12 ~ 24.02 (3개월)",
      description: "MDX 형식의 기고 글을 깔끔하게 분석하여 보여주는 다크모드 대응 고강도 마크다운 블로그 엔진",
      tags: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
      link: "https://hayeon.dev",
      contributions: "독자의 눈 건강을 위한 정밀 토글 다크 테마 설계 및 뷰 카운트 로직 적용, 검색엔진(SEO) 최적화 스코어 100점 달성"
    }
  ],
  contact: {
    email: "kimhayeon1352@gmail.com",
    phone: "010-1234-5678",
    github: "github.com/kimhayeon",
    blog: "velog.io/@hayeon"
  }
};
