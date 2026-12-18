import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";
import "./about.css";
import "./typography.css";
import "./onetop.css";
import "./contact-polish.css";
import "./project-dialog.css";
import "./hero-intro.css";
import "./about-motion.css";
import "./toolbox-motion.css";
import "./sseulmojip.css";
import { sendContact } from "./contact-api.js";

gsap.registerPlugin(ScrollTrigger);
const EMAIL = "a24887314@gmail.com";
const PHONE = "010-2488-7314";
const certifications = [
  {
    name: "프로그래밍기능사",
    previousName: "구 정보처리기능사",
    status: "필기 합격",
    nextStep: "2027년 초 실기 응시 예정",
  },
];
const skills = [
  {
    name: "HTML",
    level: 3,
    mark: "H",
    state: "실무",
    title: "의미 있는 화면의 뼈대.",
    points: [
      "디자인에 맞춰 메뉴·폼·목록 등 화면 구조 구현",
      "기업 홈페이지·서비스·웹뷰 앱 전체 화면 퍼블리싱",
      "기존 마크업을 파악하고 추가 요청에 맞게 수정",
    ],
    projects: "J WORLD / TEEMOGOLF / ONETOP",
    note: "실무에서 사용",
  },
  {
    name: "CSS",
    level: 3,
    mark: "C",
    state: "실무",
    title: "디자인을 화면으로.",
    points: [
      "레이아웃·스타일과 화면 크기에 따른 반응형 UI 구현",
      "기업·서비스 웹사이트와 웹뷰 앱의 스타일 구현",
      "AI와 함께 그림자·변형을 활용한 입체 UI 표현",
    ],
    projects: "J WORLD / TEEMOGOLF / ONETOP / PORTFOLIO",
    note: "실무에서 사용",
  },
  {
    name: "JavaScript / jQuery",
    level: 2,
    mark: "JS",
    state: "실무",
    title: "화면에 반응을 더합니다.",
    points: [
      "JavaScript·jQuery로 메뉴·탭 등 UI 구현 및 수정",
      "스크롤과 Canvas 이미지 시퀀스를 연결한 시각 효과 구현",
      "API 응답 데이터를 받아 화면에 표시",
    ],
    projects: "J WORLD / CARPARTNERS",
    note: "실무·개인 프로젝트",
  },
  {
    name: "GitHub",
    level: 2,
    mark: "GH",
    state: "도구",
    title: "코드와 작업 기록을 한곳에.",
    points: [
      "저장소에 프로젝트 코드를 올리고 수정 내용 관리",
      "비공개 저장소를 활용한 프로젝트 소스 관리",
      "GitHub Pages를 활용한 포트폴리오 공개 경험",
    ],
    projects: "USED CAR / THIS PORTFOLIO",
    note: "저장소·작업 기록 관리",
  },
  {
    name: "Thymeleaf",
    level: 1,
    mark: "Th",
    state: "일부 활용",
    title: "기존 템플릿을 수정해봤습니다.",
    points: [
      "기존 서버 데이터를 사용하는 템플릿 일부 수정",
      "게시판 화면과 계정별 요소 노출 조건 일부 수정",
      "필요한 문법을 찾아 확인하며 기존 코드에 적용",
    ],
    projects: "TEEMOGOLF / CARPARTNERS",
    note: "템플릿 일부 수정 경험",
  },
  {
    name: "Java / Spring",
    level: 1,
    mark: "J",
    state: "프로젝트",
    title: "문의에서 관리까지 연결합니다.",
    points: [
      "AI와 함께 문의 접수와 관리자 기능 구현",
      "AI를 활용한 요청 처리 및 DB 저장·조회 기능 구현",
      "기존 Java 코드 일부 수정 경험 · AI와 함께 학습 중",
    ],
    projects: "CARPARTNERS",
    note: "AI 활용 · 학습하며 적용 중",
  },
  {
    name: "React",
    level: 1,
    mark: "⚛",
    state: "학습 중",
    title: "컴포넌트로 넓혀갑니다.",
    points: [
      "컴포넌트와 상태 관리 기초 학습",
      "AI를 활용해 컴포넌트를 구성하고 UI 구현",
      "생성된 코드를 확인하고 필요한 부분을 수정하며 학습",
    ],
    projects: "THIS PORTFOLIO / NEXT PROJECT",
    note: "기초 학습 · AI 활용",
  },
  {
    name: "AI / CLI",
    level: 3,
    mark: ">_",
    state: "도구",
    title: "대화하고, 만들고, 수정합니다.",
    points: [
      "Claude·ChatGPT를 CLI로 설치하고 터미널에서 활용",
      "개인 프로젝트의 기획·디자인·개발에 활용",
      "요구사항을 구체화하고 생성된 결과를 검토·수정",
    ],
    projects: "PERSONAL WORKFLOW",
    note: "작업 도구",
  },
  {
    name: "GSAP",
    level: 2,
    mark: "G",
    state: "활용",
    title: "움직임에 흐름을 더합니다.",
    points: [
      "요소의 등장·이동과 스크롤 애니메이션 구현",
      "여러 요소의 움직임을 순서에 맞게 연결",
      "ScrollTrigger로 스크롤 위치에 맞춘 효과 연결",
    ],
    projects: "THIS PORTFOLIO",
    note: "애니메이션·스크롤 연동에 활용",
  },
];
const projects = [
  {
    id: "jworld",
    num: "01",
    title: "J WORLD",
    ko: "제이월드 기업 홈페이지",
    category: "CLIENT WORK",
    tags: ["HTML", "CSS", "JavaScript", "GSAP", "Canvas"],
    summary: "한 번의 스크롤을, 입체적인 장면으로.",
    desc: "스크롤에 따라 물체가 회전하는 듯한 장면을 보여주는 기업 홈페이지입니다. 전달받은 디자인을 바탕으로 전체 화면을 퍼블리싱하고, Canvas 이미지 시퀀스와 스크롤 인터랙션을 구현했습니다.",
    role: "전체 화면 퍼블리싱 · 스크롤 인터랙션",
    coverImage: "/images/jworld.webp", // 메인 카드
    coverSubImage: "/images/jworld-research.webp", // 오른쪽 아래 연구분야 화면
    detailImage: "/video/jworld-video.mp4", // 자세히 보기
    caseStudy: {
      title: "이미지 시퀀스로 표현한 회전 장면",
      steps: [
        [
          "구현 과제",
          "정적인 이미지들을 스크롤에 반응하는 하나의 회전 장면으로 연결해야 했습니다.",
        ],
        [
          "적용 방법",
          "스크롤 위치에 맞는 이미지를 선택해 Canvas에 순서대로 그리는 방식을 적용했습니다.",
        ],
        [
          "구현 결과",
          "스크롤에 따라 이미지가 전환되며, 물체가 입체적으로 회전하는 듯한 장면을 표현했습니다.",
        ],
      ],
    },
    details: [
      ["화면 구현", "HTML·CSS로 기업 홈페이지 전체 화면과 섹션별 레이아웃을 구현했습니다."],
      [
        "스크롤 인터랙션",
        "JavaScript·GSAP·Canvas로 스크롤 위치에 따라 이미지가 바뀌는 장면을 구성했습니다.",
      ],
      ["개발 협업", "퍼블리싱과 인터랙션을 적용한 화면을 백엔드 개발자에게 전달했습니다."],
    ],
    url: "http://3.34.165.36:8080/",
    link: "사이트 보기",
  },
  {
    id: "teemo",
    num: "02",
    title: "TEEMOGOLF",
    ko: "티모골프 서비스 UI",
    category: "CLIENT WORK",
    tags: ["HTML", "CSS", "JavaScript", "GSAP", "Thymeleaf"],
    summary: "요구사항이 달라져도, 자연스럽게 이어지는 화면.",
    desc: "기존 서비스의 전체 화면 퍼블리싱과 서버 템플릿 일부 수정을 담당했습니다. 백엔드 데이터에 맞춰 화면을 구성하고, 개발 이후 추가된 게시판·계정별 노출 요청을 반영했습니다.",
    role: "전체 화면 퍼블리싱 · 서버 템플릿 수정",
    coverImage: "/images/teemo.webp", // 메인 카드
    coverSubImage: "/images/teemo-sub.webp", // 오른쪽 아래 보조 이미지
    detailImage: "/video/teemo-video.mp4", // 자세히 보기
    details: [
      [
        "화면과 인터랙션",
        "HTML·CSS로 전체 화면을 구현하고 JavaScript·GSAP으로 인터랙션을 적용했습니다.",
      ],
      [
        "서버 데이터 연결",
        "기존 데이터를 사용하는 Thymeleaf 템플릿과 계정별 요소 노출 조건을 일부 수정했습니다.",
      ],
      [
        "변경 요청 반영",
        "게시판 추가·삭제 요청에 맞춰 화면을 확장하고 필요한 범위에서 Java 코드를 일부 수정했습니다.",
      ],
    ],
    url: "https://teemogolf.com/",
    link: "사이트 보기",
  },
  {
    id: "onetop",
    num: "03",
    title: "ONETOP",
    ko: "원탑 웹뷰 기반 앱",
    category: "CLIENT WORK",
    tags: ["HTML", "CSS", "JavaScript", "WebView"],
    summary: "웹으로 구현한 화면을, 앱 안의 경험으로.",
    desc: "앱 내부의 웹뷰에서 사용하는 화면을 퍼블리싱한 프로젝트입니다. 전달받은 디자인을 바탕으로 전체 웹 화면의 구조와 스타일을 구현했습니다.",
    role: "웹뷰 기반 앱 전체 화면 퍼블리싱",
    details: [
      ["전체 화면 구현", "HTML·CSS·JavaScript로 디자인에 맞는 웹 화면을 퍼블리싱했습니다."],
      [
        "웹뷰 환경",
        "앱 내부 웹뷰에 표시되는 UI를 담당했습니다. 네이티브 앱 기능 개발은 담당 범위에 포함되지 않습니다.",
      ],
    ],
    caveat:
      "담당 범위는 웹뷰 내 전체 화면 퍼블리싱입니다. 앱 화면은 승인된 사용자 계정으로 이용할 수 있습니다.",
    url: "https://apps.apple.com/kr/app/onetop/id6762181768",
    link: "App Store에서 보기",
    playUrl: "https://play.google.com/store/apps/details?id=com.evernet_.evernet&hl=ko",
  },
  {
    id: "car",
    num: "04",
    title: "CARPARTNERS",
    ko: "차량 매각 상담 접수 · 관리",
    category: "PERSONAL PROJECT",
    status: "12월 말~1월 초 오픈 예정",
    tags: ["Java", "Spring Boot", "Thymeleaf", "JavaScript", "MySQL"],
    summary: "고객의 문의가 관리자의 다음 업무로 이어지도록.",
    desc: "고객이 차량 매각 상담을 남기고, 관리자가 문의와 사이트 콘텐츠를 관리하는 웹사이트입니다. AI를 활용해 기획·디자인부터 Java·Spring Boot·MySQL 기반 기능 구현과 검토·수정까지 진행했습니다.",
    role: "AI 활용 기획·UI/UX · 반응형 화면 구현 · 상담·관리자 기능 및 DB 연동",
    coverImage: "/images/car-cover.webp",
    coverAdminImage: "/images/car-admin-cover.webp",
    // 자세히 보기: 이미지 또는 동영상 경로
    detailImage: "/video/car-video.mp4", // /images/car-detail.webp
    detailAdminImage: "/video/car-admin-video.mp4", // /images/car-admin-detail.webp
    details: [
      [
        "고객 상담 접수",
        "입력값 검증, 비동기 문의 접수, 중복 제출 방지와 접수 결과 안내를 구성했습니다.",
      ],
      [
        "관리자 문의 관리",
        "문의 검색·상태별 필터·페이지 이동과 상담 상태·메모 관리 기능을 구현했습니다.",
      ],
      [
        "운영 화면 구성",
        "차량 사례·FAQ·공개 문의 현황을 관리하고, 관리자 인증·접근 제어를 적용했습니다.",
      ],
    ],
    caveat:
      "2026년 12월 말~2027년 1월 초 오픈 예정입니다. 현재 로컬 MySQL 환경에서 운영 배포를 준비하고 있습니다.",
  },
  {
    id: "sseulmojip",
    num: "05",
    title: "쓸모집",
    ko: "생활 계산기 · 유형 테스트 모음",
    category: "PERSONAL PROJECT",
    status: "운영 중",
    tags: ["JavaScript", "React", "Next.js", "Cloudflare Workers"],
    summary: "필요한 도구를 찾고, 나만의 결과를 남기도록.",
    desc: "생활 계산기와 유형 테스트 등 9개 도구를 모은 개인 서비스입니다. AI와 함께 기획·디자인·개발을 진행하고 Cloudflare Workers에 배포해 개선하고 있습니다.",
    role: "AI 활용 기획·디자인·개발 · 계산기·테스트 UI 구현 · 배포 및 운영 개선",
    coverImage: "/images/sseulmojip-cover.jpg",
    coverSubImage: "/images/sseulmojip-fire.jpg",
    coverLabel: "SSEULMOJIP / DAILY TOOLS",
    coverSubLabel: "FIRE / CALCULATOR",
    coverCaption: "도구 모음 · 계산 결과 화면",
    coverTopline: "SMALL TOOLS, EVERYDAY VALUE",
    detailImage: "/images/sseulmojip-cover.jpg",
    detailGallery: [
      { src: "/images/sseulmojip-fire.jpg", label: "React·Next.js 기반 FIRE 계산기의 결과 화면" },
    ],
    details: [
      [
        "도구 탐색과 저장",
        "검색·카테고리 필터·즐겨찾기를 구성하고, 브라우저 저장으로 테스트 진행과 일부 입력 조건을 복원합니다.",
      ],
      [
        "결과와 공유",
        "입력에 따른 계산·유형 판정, 결과 PNG 저장과 링크·카카오톡 공유를 구현했습니다.",
      ],
      [
        "배포와 개선",
        "Durable Objects 기반 방문 집계와 페이지별 검색 설명을 추가하고, 계산·테스트 로직을 자동 테스트로 확인했습니다.",
      ],
    ],
    caveat:
      "AI와 함께 개발한 개인 프로젝트입니다. React·Next.js는 FIRE 계산기에 사용했고, 나머지 도구는 HTML·CSS·JavaScript로 구현했습니다.",
    url: "https://sseulmojip.okm06.workers.dev/",
    link: "사이트 보기",
  },
  {
    id: "cardit",
    num: "06",
    title: "Cardit",
    ko: "SNS 카드뉴스 제작 · 편집 도구",
    category: "PERSONAL PROJECT",
    status: "개발 중",
    tags: ["React", "TypeScript", "Canvas", "IndexedDB", "Vite"],
    summary: "메모에서 카드뉴스까지, 하나의 작업 흐름으로.",
    desc: "템플릿이나 메모에서 카드뉴스를 만들고, 직접 편집해 이미지로 내보내는 도구입니다. AI와 함께 React·TypeScript 기반 UI와 Canvas 편집·저장 기능을 개발하고 있습니다.",
    role: "AI 활용 기획·디자인·개발 · React·TypeScript UI · Canvas 편집·저장·출력",
    coverImage: "/images/cardit-home.jpg",
    coverSubImage: "/images/cardit-editor.jpg",
    coverLabel: "CARDIT / SNS STUDIO",
    coverSubLabel: "CANVAS / LAYER EDITOR",
    coverCaption: "템플릿 홈 · 카드뉴스 편집기",
    coverTopline: "FROM A NOTE TO A STORY",
    detailImage: "/video/cardit-demo.mp4",
    detailPoster: "/images/cardit-demo-poster.jpg",
    detailCaption: "15초 시연 · 요소 이동 → 실행 취소 → PNG 저장",
    detailGallery: [
      {
        src: "/images/cardit-editor.jpg",
        label: "Canvas 편집기에서 텍스트·사진·레이어를 조정하는 화면",
      },
    ],
    caseStudy: {
      title: "드래그 한 번을 하나의 편집 이력으로",
      steps: [
        [
          "구현 과제",
          "드래그 중 화면은 계속 반응하면서, 실행 취소는 한 번의 편집 단위로 동작해야 했습니다.",
        ],
        [
          "적용 방법",
          "드래그 중에는 임시 위치로 미리보기를 갱신하고, 포인터를 놓을 때 변경을 확정했습니다. 문서의 이전·현재·다음 상태는 리듀서로 관리했습니다.",
        ],
        [
          "구현 결과",
          "요소를 이동하는 동안 위치를 확인하고, 이동을 마친 뒤에는 실행 취소·다시 실행으로 편집 전후를 오갈 수 있도록 구성했습니다.",
        ],
      ],
    },
    details: [
      [
        "템플릿 탐색",
        "검색·즐겨찾기·미리보기에서 작업을 시작하고, 카드 순서와 내용·디자인을 편집합니다.",
      ],
      [
        "요소와 레이어 편집",
        "텍스트·사진·도형의 이동·크기·회전, 그룹과 레이어 순서 변경을 구현했습니다.",
      ],
      [
        "저장과 출력",
        "IndexedDB 자동 저장과 PNG·ZIP 출력을 구성했습니다. 로컬 서버에서 AI 초안·게시글 생성도 지원합니다.",
      ],
    ],
    caveat:
      "AI와 함께 개발 중인 로컬 프로젝트입니다. 공개 배포 전이며, AI 생성과 계정 저장 기능은 로컬 서버에서 제공됩니다.",
  },
];
function Arrow({ className = "", direction = "diagonal" }) {
  const diagonal = direction === "diagonal";
  const rotation = { right: 0, down: 90, left: 180, up: -90 }[direction] ?? 0;
  return (
    <span className={`arrow ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" style={{ transform: `rotate(${rotation}deg)` }}>
        <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M5 12h14M13 6l6 6-6 6"} />
      </svg>
    </span>
  );
}
function CodeEditor() {
  const [typedCharacters, setTypedCharacters] = useState(Infinity);
  const lines = [
    <>
      <span className="syntax-purple">import</span> {"{ useState }"}{" "}
      <span className="syntax-purple">from</span> <span className="syntax-lime">'react'</span>;
    </>,
    "",
    <>
      <span className="syntax-comment">// 화면에서, 다음 경험으로.</span>
    </>,
    <>
      <span className="syntax-purple">export default function</span>{" "}
      <span className="syntax-blue">Portfolio</span>() {"{"}
    </>,
    <>
      {" "}
      <span className="syntax-purple">const</span> [chapter, setChapter] =
    </>,
    <>
      {" "}
      <span className="syntax-blue">useState</span>(<span className="syntax-lime">'frontend'</span>
      );
    </>,
    "",
    <>
      {" "}
      <span className="syntax-purple">return</span> (
    </>,
    <>
      {" "}
      &lt;<span className="syntax-blue">main</span> <span className="syntax-cream">className</span>=
      <span className="syntax-lime">"my-next-chapter"</span>&gt;
    </>,
    <>
      {" "}
      &lt;<span className="syntax-blue">Interface</span> /&gt;
    </>,
    <>
      {" "}
      &lt;<span className="syntax-blue">Interaction</span> /&gt;
    </>,
    <>
      {" "}
      &lt;<span className="syntax-blue">Experience</span> /&gt;
    </>,
    <>
      {" "}
      &lt;/<span className="syntax-blue">main</span>&gt;
    </>,
    <> );</>,
    <>{"}"}</>,
  ];
  function textLength(node) {
    if (typeof node === "string" || typeof node === "number") return String(node).length;
    if (React.isValidElement(node)) return textLength(node.props.children);
    return React.Children.toArray(node).reduce((sum, child) => sum + textLength(child), 0);
  }
  const totalCharacters = lines.reduce((sum, line) => sum + textLength(line), 0);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const typing = { count: 0 };
      setTypedCharacters(0);
      const animation = gsap.to(typing, {
        count: totalCharacters,
        duration: totalCharacters * 0.025,
        delay: 1.3,
        ease: "none",
        snap: { count: 1 },
        onUpdate: () => setTypedCharacters(typing.count),
      });
      return () => {
        animation.kill();
        setTypedCharacters(Infinity);
      };
    });
    return () => mm.revert();
  }, [totalCharacters]);
  let remaining = typedCharacters;
  function typedCode(node) {
    if (typeof node === "string" || typeof node === "number") {
      const text = String(node);
      const visible = text.slice(0, remaining);
      remaining = Math.max(0, remaining - text.length);
      return visible;
    }
    if (React.isValidElement(node)) {
      return React.cloneElement(
        node,
        undefined,
        React.Children.map(node.props.children, typedCode),
      );
    }
    return null;
  }
  return (
    <div className="code-editor" aria-label="React 코드가 담긴 에디터 디자인">
      <div className="editor-title">
        <span className="traffic" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>OKM / WORKSPACE</span>
        <span className="editor-live">
          {typedCharacters >= totalCharacters ? "✓ SAVED" : "● EDITING"}
        </span>
      </div>
      <div className="editor-layout">
        <div className="editor-rail" aria-hidden="true">
          <span>▱</span>
          <span>⌕</span>
          <span>⑂</span>
          <span>⌘</span>
        </div>
        <div className="editor-content">
          <div className="editor-tab">
            <span>⚛</span> Portfolio.jsx <span>×</span>
          </div>
          <div className="editor-breadcrumb">
            src <span>/</span> Portfolio.jsx
          </div>
          <div className="editor-code" aria-hidden="true">
            {lines.map((line, i) => (
              <div className={`code-line ${i === 11 ? "current-line" : ""}`} key={i}>
                <span className="line-number">{i + 1}</span>
                <code>{typedCode(line)}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="editor-status">
        <span>⎇ main</span>
        <span>React JSX　 UTF-8</span>
        <span>Ln 12, Col 22</span>
      </div>
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="오경민 포트폴리오 처음으로">
      OKM /<br />
      PORTFOLIO
    </a>
  );
}
function BrowserBar({ label, badge }) {
  return (
    <div className="browser-bar">
      <span className="traffic" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
      {badge && <span className="browser-badge">{badge}</span>}
    </div>
  );
}
function CarPreview({ compact = false }) {
  return (
    <div
      className={`car-preview ${compact ? "compact" : ""}`}
      aria-label="카파트너스 기능 소개용 화면"
    >
      <div className="car-nav">
        <b>CARPARTNERS</b>
        <span>수출 안내　 상담 신청</span>
      </div>
      <div className="car-screen">
        <div className="car-copy">
          <span className="car-eyebrow">YOUR CAR, NEXT CHAPTER</span>
          <h3>
            내 차의 다음 여정,
            <br />
            좋은 조건으로.
          </h3>
          <p>차량 매각 상담을 간편하게 남겨보세요.</p>
          <div className="mock-form">
            <span>차량 매각 상담 신청</span>
            <div>
              차종을 입력해 주세요 <span>⌄</span>
            </div>
            <div>연락처를 입력해 주세요</div>
            <strong>무료 상담 신청하기 ↗</strong>
          </div>
        </div>
        <img src="/images/car.jpg" alt="카파트너스 프로젝트의 차량 사진" />
      </div>
      <div className="car-foot">
        <span>01 상담 접수</span>
        <span>02 차량 확인</span>
        <span>03 수출 진행</span>
      </div>
    </div>
  );
}
function Hero() {
  const stage = useRef(null);
  const motion = useRef({ frame: 0, x: 0, y: 0, tx: 0, ty: 0, bounds: null, enabled: false });
  useEffect(() => {
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const update = () => {
      const m = motion.current;
      m.enabled = media.matches;
      m.bounds = null;
      if (!m.enabled) {
        cancelAnimationFrame(m.frame);
        m.frame = 0;
        m.x = m.y = m.tx = m.ty = 0;
        stage.current?.style.removeProperty("transform");
      }
    };
    const invalidate = () => {
      motion.current.bounds = null;
    };
    update();
    media.addEventListener("change", update);
    window.addEventListener("resize", invalidate);
    window.addEventListener("scroll", invalidate, { passive: true });
    return () => {
      cancelAnimationFrame(motion.current.frame);
      media.removeEventListener("change", update);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("scroll", invalidate);
    };
  }, []);
  function animate() {
    const m = motion.current;
    m.frame = 0;
    if (!m.enabled || !stage.current) return;
    m.x += (m.tx - m.x) * 0.18;
    m.y += (m.ty - m.y) * 0.18;
    if (Math.abs(m.tx - m.x) < 0.008 && Math.abs(m.ty - m.y) < 0.008) {
      m.x = m.tx;
      m.y = m.ty;
    }
    stage.current.style.transform = `translate3d(0,0,0) rotateX(${m.y.toFixed(3)}deg) rotateY(${m.x.toFixed(3)}deg)`;
    if (m.x !== m.tx || m.y !== m.ty) m.frame = requestAnimationFrame(animate);
  }
  function request() {
    const m = motion.current;
    if (m.enabled && !m.frame) m.frame = requestAnimationFrame(animate);
  }
  function move(event) {
    const m = motion.current;
    if (!m.enabled || event.pointerType === "touch") return;
    if (!m.bounds) m.bounds = event.currentTarget.getBoundingClientRect();
    const r = m.bounds;
    m.tx = Math.max(-1, Math.min(1, ((event.clientX - r.left) / r.width - 0.5) * 2)) * 2;
    m.ty = -Math.max(-1, Math.min(1, ((event.clientY - r.top) / r.height - 0.5) * 2)) * 1.5;
    request();
  }
  function reset() {
    const m = motion.current;
    m.tx = m.ty = 0;
    m.bounds = null;
    request();
  }

  return (
    <section className="hero section-dark" id="home">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">
            UI PUBLISHER <Arrow direction="right" /> FRONTEND DEVELOPER
          </p>
          <h1>
            작은 차이까지,
            <br />
            <em>
              완성도
              <svg
                className="hero-handdrawn-underline"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path pathLength="1" d="M5 13 C35 5 62 7 90 10 S151 7 174 8 Q186 8 195 5" />
              </svg>
            </em>{" "}
            있게.
          </h1>
          <p className="hero-intro">
            디자인을 화면으로 구현하고,
            <br />
            데이터와 기능을 연결하는 오경민입니다.
          </p>
          <div className="hero-actions">
            <a className="key-button" href="#work">
              작업물 살펴보기 <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-art" onPointerMove={move} onPointerLeave={reset}>
          <div className="art-stage" ref={stage}>
            <div className="identity-card">
              <b>
                DESIGN <Arrow direction="right" /> CODE
              </b>
              <span>PUBLISHER / FRONTEND</span>
              <svg viewBox="0 0 50 60" aria-hidden="true">
                <path d="M10 5 10 47 22 36 31 53 39 49 30 32 46 30Z" />
              </svg>
            </div>
            <div className="note-card">
              <span>01　INTERFACE</span>
              <span>02　INTERACTION</span>
              <span>03　DATA</span>
            </div>
            <a
              href="#skills"
              className="hero-browser hero-code-browser"
              aria-label="코드 화면과 함께 사용 기술 살펴보기"
            >
              <CodeEditor />
            </a>
            <a className="art-key art-key-js" href="#skills" aria-label="JavaScript 활용 경험 보기">
              <b>JS</b>
              <span>INTERACTION</span>
            </a>
            <a className="art-key art-key-code" href="#skills" aria-label="UI 구현 기술 보기">
              <b>&lt;/&gt;</b>
              <span>UI / CODE</span>
            </a>
            <span className="art-caption">
              <i />
              내가 만든 화면, 연결되는 경험
            </span>
          </div>
        </div>
      </div>
      <div className="hero-bottom mono">
        <span>SELECTED WORK / {String(projects.length).padStart(2, "0")}+</span>
        <span className="hero-projects">
          {projects.map((project) => project.title).join("　 ")}
        </span>
        <a href="#work">
          SCROLL <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}
function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const closeDialog = useRef(() => {});
  const onClosed = useRef(onClose);
  onClosed.current = onClose;
  useLayoutEffect(() => {
    const el = dialog.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    let closing = false;
    let exit;
    document.body.style.overflow = "hidden";
    el.showModal();
    const intro = [
      el.querySelector(".dialog-top"),
      ...Array.from(el.querySelector(".dialog-inner").children).slice(0, 4),
    ];
    let enter;
    if (reduceMotion()) {
      gsap.set(el, { "--dialog-backdrop-opacity": 1 });
    } else {
      el.dataset.motion = "entering";
      enter = gsap.timeline({
        onComplete: () => {
          delete el.dataset.motion;
        },
      });
      enter
        .fromTo(
          el,
          { opacity: 0, y: 26, scale: 0.975, "--dialog-backdrop-opacity": 0 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            "--dialog-backdrop-opacity": 1,
            duration: 0.38,
            ease: "power3.out",
          },
          0,
        )
        .fromTo(
          intro,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            stagger: 0.035,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0.09,
        );
    }
    closeDialog.current = () => {
      if (closing) return;
      closing = true;
      enter?.kill();
      el.dataset.motion = "leaving";
      const finish = () => {
        el.close();
        onClosed.current();
      };
      if (reduceMotion()) {
        finish();
        return;
      }
      exit = gsap.to(el, {
        opacity: 0,
        y: 16,
        scale: 0.985,
        "--dialog-backdrop-opacity": 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: finish,
      });
    };
    return () => {
      closeDialog.current = () => {};
      enter?.kill();
      exit?.kill();
      if (el.open) el.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className="project-dialog"
      ref={dialog}
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-summary"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog.current();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDialog.current();
      }}
    >
      <div className="dialog-top mono">
        <span>PROJECT / {project.num}</span>
        <button
          className="close-dialog"
          onClick={() => closeDialog.current()}
          aria-label="프로젝트 상세 닫기"
          autoFocus
        >
          닫기 ×
        </button>
      </div>
      <div className="dialog-inner" tabIndex={-1}>
        <p className="eyebrow">{project.category}</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p className="dialog-summary" id="project-dialog-summary">
          {project.summary}
        </p>
        {project.id === "onetop" && !project.detailImage ? (
          <div className="onetop-detail-cover">
            <OnetopCover />
          </div>
        ) : project.id === "car" ? (
          <CarDetailSequence project={project} />
        ) : (
          <>
            <div className="dialog-preview">
              <DetailMedia
                src={project.detailImage}
                label={`${project.ko} 작업 화면`}
                poster={project.detailPoster}
                loop={project.id === "cardit"}
              />
            </div>
            {project.detailCaption && (
              <p className="detail-media-caption">{project.detailCaption}</p>
            )}
          </>
        )}
        <div className="dialog-role">
          <span>담당 범위</span>
          <b>{project.role}</b>
        </div>
        <p className="dialog-desc">{project.desc}</p>
        {project.detailGallery && (
          <div className="project-detail-gallery">
            {project.detailGallery.map(({ src, label }) => (
              <figure key={src}>
                <img src={src} alt={label} loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="dialog-details">
          {project.details.map(([title, body], i) => (
            <article key={title}>
              <span className="mono">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        {project.caseStudy && (
          <section className="project-case" aria-labelledby={`case-title-${project.id}`}>
            <div className="project-case-heading">
              <span className="mono">IMPLEMENTATION NOTE</span>
              <h3 id={`case-title-${project.id}`}>{project.caseStudy.title}</h3>
            </div>
            <dl className="project-case-steps">
              {project.caseStudy.steps.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <p className="project-caveat">
          {project.caveat ||
            "실무 참여 당시의 작업 범위입니다. 외부 사이트는 이후 변경되거나 접속이 제한될 수 있습니다."}
        </p>
        {project.url && (
          <a className="key-button" href={project.url} target="_blank" rel="noreferrer">
            {project.link}
            <Arrow />
          </a>
        )}
        {project.playUrl && (
          <a
            className="key-button onetop-play-button"
            href={project.playUrl}
            target="_blank"
            rel="noreferrer"
          >
            Google Play에서 보기 <Arrow />
          </a>
        )}
      </div>
    </dialog>
  );
}
function CarDetailSequence({ project }) {
  const [step, setStep] = useState("main");
  const [replay, setReplay] = useState(0);
  const adminScreen = useRef(null);

  useEffect(() => {
    if (step !== "transition") return;
    const timer = window.setTimeout(() => {
      adminScreen.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "center",
      });
      setStep("admin");
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [step]);

  return (
    <div className="dialog-screenshots car-detail-sequence" data-step={step}>
      <figure className="dialog-screenshot">
        <figcaption>
          <span className="mono">01</span> 고객 메인 화면
        </figcaption>
        <DetailMedia
          key={`main-${replay}`}
          src={project.detailImage}
          label="고객 메인 화면"
          autoPlay={step === "main"}
          onEnded={() => setStep("transition")}
        />
      </figure>
      <div className="car-detail-flow" role="status">
        <span className="car-detail-flow-arrow" aria-hidden="true">
          ↓
        </span>
        <span>
          {step === "main" ? "고객 화면에서 관리자 화면으로" : "관리자 화면으로 이어집니다"}
        </span>
      </div>
      <figure className="dialog-screenshot car-admin-screen" ref={adminScreen}>
        <figcaption>
          <span className="mono">02</span> 관리자 화면
          <span className="car-detail-status">
            {step === "main" || step === "transition"
              ? "재생 대기"
              : step === "admin"
                ? "재생 중"
                : "재생 완료"}
          </span>
        </figcaption>
        <DetailMedia
          key={`admin-${replay}`}
          src={project.detailAdminImage}
          label="관리자 화면"
          poster={project.coverAdminImage}
          autoPlay={step === "admin"}
          onEnded={() => setStep("complete")}
        />
      </figure>
      {step === "complete" && (
        <button
          className="car-detail-replay"
          onClick={() => {
            setReplay((value) => value + 1);
            setStep("main");
            adminScreen.current?.parentElement
              ?.querySelector("figure")
              ?.scrollIntoView({ block: "start", behavior: "instant" });
          }}
        >
          처음부터 다시 보기 ↺
        </button>
      )}
    </div>
  );
}
function DetailMedia({ src, label, autoPlay = true, onEnded, poster, controls = false, loop = false }) {
  const video = useRef(null);
  useEffect(() => {
    if (!video.current) return;
    if (autoPlay) {
      video.current.play().catch(() => {
        // Keep playback accessible if the browser blocks autoplay.
        if (video.current) video.current.controls = true;
      });
    } else {
      video.current.pause();
    }
  }, [autoPlay, src]);
  if (/\.(mp4|webm|mov|m4v)(?:[?#]|$)/i.test(src || "")) {
    return (
      <video
        ref={video}
        className="detail-video"
        controls={controls}
        loop={loop}
        src={src}
        autoPlay={autoPlay}
        muted
        playsInline
        onEnded={onEnded}
        poster={poster}
        aria-label={label}
      >
        동영상을 재생할 수 없습니다. <a href={src}>동영상 파일 보기</a>
      </video>
    );
  }
  return <CoverScreenshot src={src} label={label} />;
}
function CoverScreenshot({ src, label }) {
  return src ? (
    <img className="cover-screenshot" src={src} alt={label} loading="lazy" />
  ) : (
    <div className="cover-screenshot-placeholder">
      <span aria-hidden="true">▧</span>
      <span>{label}</span>
    </div>
  );
}
function OnetopCover() {
  return (
    <div className="onetop-scene">
      <div className="onetop-screen-pair">
        {[
          ["mypage", "원탑 앱 마이페이지 화면"],
          ["products", "원탑 앱 상품 목록 화면"],
        ].map(([screen, label]) => (
          <div className={`onetop-phone onetop-phone-${screen}`} key={screen}>
            <div className={`onetop-screen-crop onetop-crop-${screen}`}>
              <img src="/images/onetop.webp" alt={label} loading="lazy" />
            </div>
          </div>
        ))}
      </div>
      <span className="onetop-capture-label mono">ONETOP / WEBVIEW APP</span>
    </div>
  );
}
function ProjectCover({ project }) {
  if (project.id === "onetop" && !project.coverImage) return <OnetopCover />;
  const isCar = project.id === "car";
  return (
    <div className="folder-car-scene">
      <div className="folder-main-browser">
        <BrowserBar
          badge={project.status}
          label={
            project.coverLabel ||
            (isCar
              ? "CARPARTNERS / CUSTOMER"
              : project.id === "jworld"
                ? "J WORLD / CORPORATE WEBSITE"
                : `${project.title} / ${project.id === "onetop" ? "WEBVIEW APP" : "SERVICE UI"}`)
          }
        />
        <CoverScreenshot src={project.coverImage} label={`${project.ko} 실제 화면 캡처`} />
      </div>
      <div className="folder-admin">
        <div className="admin-window-bar">
          <span className="mono">
            {project.coverSubLabel ||
              (isCar
                ? "ADMIN WORKSPACE"
                : project.id === "jworld"
                  ? "R&D / RESEARCH"
                  : project.id === "onetop"
                    ? "WEBVIEW APP"
                    : "SERVICE UI")}
          </span>
          <i />
        </div>
        <CoverScreenshot
          src={isCar ? project.coverAdminImage : project.coverSubImage || project.coverImage}
          label={isCar ? "관리자 화면 이미지" : `${project.ko} 추가 화면 캡처`}
        />
      </div>
      <span className="folder-cover-caption">
        {project.coverCaption || (isCar ? "고객 접수 · 관리자 화면" : "실제 작업 화면 캡처")}
      </span>
    </div>
  );
}
function Work() {
  const [active, setActive] = useState(null);
  function moveCover(event) {
    if (
      event.pointerType === "touch" ||
      !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
    )
      return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left,
      y = event.clientY - rect.top;
    el.style.setProperty("--cursor-x", `${x}px`);
    el.style.setProperty("--cursor-y", `${y}px`);
    el.style.setProperty("--scene-x", `${(x / rect.width - 0.5) * 12}px`);
    el.style.setProperty("--scene-y", `${(y / rect.height - 0.5) * 10}px`);
    el.classList.add("is-pointing");
  }
  function leaveCover(event) {
    const el = event.currentTarget;
    el.classList.remove("is-pointing");
    el.style.setProperty("--scene-x", "0px");
    el.style.setProperty("--scene-y", "0px");
  }

  return (
    <section className="work section-light" id="work">
      <div className="work-heading">
        <div>
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2>
            화면에서
            <br />
            서비스까지<span>.</span>
          </h2>
        </div>
        <div className="work-heading-note">
          <span className="work-count" aria-hidden="true">
            <span className="work-count-value">{String(projects.length).padStart(2, "0")}</span>
            <span>+</span>
          </span>
          <p>
            대표 작업과,
            <br />그 밖에 쌓아온 경험들.
          </p>
        </div>
      </div>
      <div className="project-folders">
        {projects.map((p) => (
          <article className={`project-folder folder-${p.id}`} id={`project-${p.id}`} key={p.id}>
            <div className="folder-tab">
              <span className="folder-tab-icon" aria-hidden="true" />
              <span className="mono">PROJECT / {p.num}</span>
              <span>{p.category === "PERSONAL PROJECT" ? "개인 프로젝트" : "실무 프로젝트"}</span>
            </div>
            <div className="folder-body">
              <button
                className="folder-cover"
                onPointerMove={moveCover}
                onPointerLeave={leaveCover}
                onClick={() => setActive(p)}
                aria-label={`${p.title} 프로젝트 상세 열기`}
              >
                <span className="cover-index" aria-hidden="true">
                  {p.num}
                </span>
                <span className="cover-topline mono">
                  {p.coverTopline ||
                    (p.id === "car"
                      ? "A SERVICE, FROM END TO END"
                      : p.id === "jworld"
                        ? "TURN SCROLL INTO A SCENE"
                        : p.id === "onetop"
                          ? "WEB INTERFACE, APP EXPERIENCE"
                          : "DESIGN, CONNECTED TO DATA")}
                </span>
                <ProjectCover project={p} />
                <span className="cover-open">
                  <Arrow />
                </span>
                <span className="project-follow-cursor" aria-hidden="true">
                  <Arrow />
                  <span>자세히 보기</span>
                </span>
              </button>
              <div className="folder-info">
                <div className="folder-info-top">
                  <span className="mono">{p.category}</span>
                  {p.status ? (
                    <span className="folder-status">
                      <i />
                      {p.status}
                    </span>
                  ) : (
                    <span className="folder-info-index mono">
                      {p.num} / {String(projects.length).padStart(2, "0")}
                    </span>
                  )}
                </div>
                <h3>{p.title}</h3>
                <p className="folder-subtitle">{p.ko}</p>
                <p className="folder-statement">{p.summary}</p>
                <div className="folder-role">
                  <span className="mono">MY ROLE</span>
                  <p>{p.role}</p>
                </div>
                <div className="folder-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="folder-links">
                  <button onClick={() => setActive(p)} aria-label={`${p.title} 프로젝트 상세 보기`}>
                    작업 이야기 보기 <Arrow />
                  </button>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer">
                      {p.id === "onetop" ? "App Store" : "사이트"}
                      <Arrow />
                    </a>
                  )}
                  {p.playUrl && (
                    <a href={p.playUrl} target="_blank" rel="noreferrer">
                      Google Play <Arrow />
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="folder-bottom">
              <span className="mono">FOCUS</span>
              <p>{p.details.map(([title]) => title).join("　 /　 ")}</p>
              <span className="folder-bottom-mark" aria-hidden="true">
                {"{ }"}
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className="work-more reveal">
        <div>
          <span className="eyebrow">ALSO IN MY WORKSPACE</span>
          <h3>이런 작업도 더했어요.</h3>
          <p>
            이벤트 페이지 인터랙션 구현 · 카페24·워드프레스·아임웹 커스터마이징 · 기존 웹사이트 UI
            개선 및 유지보수
          </p>
          <p>고객사 PLM 시스템(PARTNER Portal) 프론트엔드 유지보수 및 UI 개선 — jQuery</p>
        </div>
      </div>
      {active && <ProjectDialog project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function JourneyIcon({ step }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {step === 0 ? (
        <>
          <path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7" />
        </>
      ) : step === 1 ? (
        <>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V4h8v3M3 12c6 4 12 4 18 0m-11 1v3h4v-3" />
        </>
      ) : (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m8 10-3 3 3 3m8-6 3 3-3 3m-3-7-2 8M3 7h18" />
        </>
      )}
    </svg>
  );
}
function About() {
  const journeyRef = useRef(null);
  useEffect(() => {
    const el = journeyRef.current;
    const cards = [...el.querySelectorAll(".journey-card")];
    const dots = cards.map((card) => card.querySelector(".journey-track>span"));
    const fill = el.querySelector(".journey-rail-fill");
    let positions = [];
    function measure() {
      const origin = el.getBoundingClientRect().top;
      positions = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return r.top - origin + r.height / 2;
      });
      el.style.setProperty("--rail-start", `${positions[0]}px`);
      el.style.setProperty("--rail-length", `${positions[positions.length - 1] - positions[0]}px`);
    }
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      measure();
      const playback = { progress: 0 };
      function render() {
        const progress = playback.progress;
        fill.style.transform = `scaleY(${progress})`;
        const distance = positions[positions.length - 1] - positions[0];
        let current = -1;
        cards.forEach((card, i) => {
          const threshold = distance ? (positions[i] - positions[0]) / distance : 0;
          const reached = progress + 0.001 >= threshold;
          card.classList.toggle("is-reached", reached);
          if (reached) current = i;
        });
        cards.forEach((card, i) => card.classList.toggle("is-active", current === i));
        el.dataset.activeStep = String(current + 1);
      }
      const animation = gsap.to(playback, {
        progress: 1,
        duration: 1.5,
        ease: "none",
        paused: true,
        onStart: render,
        onUpdate: render,
      });
      const trigger = ScrollTrigger.create({
        trigger: dots[0],
        start: "top 85%",
        onEnter: () => animation.play(),
      });
      const observer = new ResizeObserver(() => {
        measure();
        if (animation.progress() > 0) render();
      });
      observer.observe(el);
      return () => {
        observer.disconnect();
        trigger.kill();
        animation.kill();
        fill.style.removeProperty("transform");
        cards.forEach((card) => card.classList.remove("is-reached", "is-active"));
        delete el.dataset.activeStep;
      };
    });
    const resize = () => {
      measure();
    };
    window.addEventListener("resize", resize);
    measure();
    return () => {
      mm.revert();
      window.removeEventListener("resize", resize);
    };
  }, []);
  const journey = [
    {
      start: "2025-05",
      end: "2025-11",
      title: "연희직업전문학교",
      label: "웹 퍼블리셔 과정 수료",
      desc: "HTML·CSS·JavaScript·jQuery를 기반으로 웹 화면과 인터랙션을 구현하는 기초를 익혔습니다.",
      type: "EDUCATION",
      award: "표창장",
    },
    {
      start: "2025-12",
      end: "2026-08",
      title: "다섯달란트",
      label: "웹 퍼블리셔",
      type: "EXPERIENCE",
      summary: "신규 화면 제작부터 운영 중인 사이트 개선까지 담당했습니다.",
      tasks: [
        {
          title: "화면 구현",
          detail:
            "기업·서비스·이벤트 및 웹뷰 앱 전체 화면 퍼블리싱, JavaScript·jQuery·GSAP 기반 인터랙션 구현",
        },
        {
          title: "서비스 수정·유지보수",
          detail:
            "Java·Spring·Thymeleaf 서비스의 게시판·계정별 화면 일부 수정 및 카페24·워드프레스 유지보수",
        },
        {
          title: "협업",
          detail:
            "기획자·디자이너·백엔드 개발자와 화면 구성을 조율하고, 추가 요청과 변경 사항 반영",
        },
      ],
      workLinks: [
        { id: "jworld", label: "제이월드" },
        { id: "teemo", label: "티모골프" },
        { id: "onetop", label: "원탑" },
      ],
      otherWork: "요즘 이벤트 등",
    },
    {
      title: "프론트엔드 개발로 확장",
      label: "AI 활용 개발 · React 학습",
      desc: "AI와 함께 카파트너스를 개발하고, React는 기초를 학습하면서 포트폴리오 구현에 활용하고 있습니다.",
      type: "IN PROGRESS",
    },
  ];
  return (
    <section className="about about-open section-dark" id="about">
      <div className="about-open-heading reveal">
        <div>
          <p className="eyebrow">02 / BEHIND THE SCREEN</p>
          <h2>
            화면을 만드는 사람,
            <br />
            <em>
              경험
              <svg
                className="hero-handdrawn-underline about-handdrawn-underline"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path pathLength="1" d="M5 13 C35 5 62 7 90 10 S151 7 174 8 Q186 8 195 5" />
              </svg>
            </em>
            을 이어가는 개발자.
          </h2>
        </div>
        <div className="about-open-intro">
          <span className="mono">
            PUBLISHER
            <Arrow direction="down" />
            FRONTEND
          </span>
          <p>
            기업 홈페이지와 서비스 UI를 구현해온 경험을 바탕으로,
            <br />
            프론트엔드로 작업 범위를 넓히고 있습니다.
          </p>
        </div>
      </div>
      <div className="about-open-layout">
        <div className="about-dossier-wrap">
          <article className="about-dossier">
            <span className="dossier-bookmark" aria-hidden="true" />
            <div className="dossier-header mono">
              <span>PROFILE / 01</span>
              <span>OKM</span>
            </div>
            <div className="dossier-name">
              <h3>
                오경민<span>.</span>
              </h3>
              <span className="dossier-code-key" aria-hidden="true">
                {"</>"}
              </span>
            </div>
            <p className="dossier-lead">
              디자인을 화면으로 구현하고,
              <br />
              인터랙션과 기능을 더합니다.
            </p>
            <div className="dossier-description">
              <p>
                웹사이트와 웹뷰 앱의 전체 화면을 구현해왔습니다. 기획자·디자이너·백엔드 개발자와
                협업하며 인터랙션과 UI를 다듬었습니다.
              </p>
              <p>
                개인 프로젝트에서는 AI와 함께 Java·Spring 기반의 서비스를 만들며, 화면 구현부터
                데이터 처리까지 개발 경험을 넓혀가고 있습니다.
              </p>
              <p>
                React를 학습하며 이 포트폴리오에 적용하고 있습니다. Claude·ChatGPT와 CLI 도구를
                활용하고, 생성된 코드를 검토·수정하며 구현을 이어갑니다.
              </p>
            </div>
            <section className="dossier-qualifications" aria-labelledby="certificates-title">
              <div className="dossier-qualifications-heading">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 20H5V3h14v10M8 7h8M8 11h5" />
                  <circle cx="17" cy="16" r="3" />
                  <path d="m15 18-1 4 3-1 3 1-1-4" />
                </svg>
                <h4 id="certificates-title">자격·시험 현황</h4>
              </div>
              <ul className="dossier-certificate-list">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <div className="dossier-certificate-title">
                      <h5>{cert.name}</h5>
                      {cert.status && <span>{cert.status}</span>}
                    </div>
                    {cert.previousName && (
                      <p className="dossier-certificate-meta">{cert.previousName}</p>
                    )}
                    {(cert.issuer || cert.date) && (
                      <p className="dossier-certificate-meta">
                        {cert.issuer}
                        {cert.issuer && cert.date ? " · " : ""}
                        {cert.date && (
                          <time dateTime={cert.date}>{cert.date.replace("-", ".")}</time>
                        )}
                      </p>
                    )}
                    {cert.nextStep && <p className="dossier-certificate-next">{cert.nextStep}</p>}
                  </li>
                ))}
              </ul>
            </section>
            <div className="dossier-footer mono">UI / INTERACTION / DEVELOPMENT</div>
          </article>
        </div>
        <div className="journey open-journey" ref={journeyRef}>
          <div className="journey-rail" aria-hidden="true">
            <span className="journey-rail-fill" />
          </div>
          {journey.map((item, i) => (
            <article
              className={`journey-card ${i === 1 ? "journey-featured" : ""} ${i === 2 ? "journey-current" : ""}`}
              key={item.title}
            >
              <div className="journey-track" aria-hidden="true">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="journey-card-body">
                <div className="open-journey-header">
                  <span className="journey-icon" aria-hidden="true">
                    <JourneyIcon step={i} />
                  </span>
                  <div className="open-journey-identity">
                    <div className="journey-meta">
                      <div className="journey-period">
                        {item.start ? (
                          <>
                            <time dateTime={item.start}>{item.start.replace("-", ".")}</time>
                            <span>—</span>
                            <time dateTime={item.end}>{item.end.replace("-", ".")}</time>
                          </>
                        ) : (
                          <span className="journey-now">NOW / NEXT CHAPTER</span>
                        )}
                      </div>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="open-journey-role">{item.label}</p>
                  </div>
                </div>
                {item.award && (
                  <div className="open-journey-award">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 3h8v5a4 4 0 0 1-8 0V3Zm0 2H4v2c0 3 2 4 5 4m7-6h4v2c0 3-2 4-5 4m-3 1v5m-4 4h8m-6-4h4v4h-4Z" />
                    </svg>
                    <span>{item.award}</span>
                    <small>코딩 역량을 인정받았습니다.</small>
                  </div>
                )}
                {item.tasks ? (
                  <>
                    <ul className="open-journey-tasks">
                      {item.tasks.map((task) => (
                        <li key={task.title}>{task.detail}</li>
                      ))}
                    </ul>
                    <div className="open-journey-work">
                      <span className="mono">SELECTED WORK</span>
                      <nav className="journey-project-links" aria-label="회사 경력 관련 프로젝트">
                        {item.workLinks.map(({ id, label }) => (
                          <a
                            href={`#project-${id}`}
                            key={id}
                            aria-label={`${label} 프로젝트로 이동`}
                          >
                            {label}
                            <Arrow />
                          </a>
                        ))}
                      </nav>
                      <span className="journey-other-work">그 외 {item.otherWork}</span>
                    </div>
                  </>
                ) : i === 2 ? (
                  <p className="open-journey-next">AI 활용 서비스 개발 · React 학습과 구현</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="about-open-workflow workflow-strip">
        <div className="workflow-heading">
          <span className="mono">HOW I WORK</span>
          <p>생각을 화면으로 옮기는 과정</p>
        </div>
        {[
          [
            "디자인을 함께 풀고",
            "디자이너와 의도를 맞추고 화면 구조를 정리합니다.",
            "M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4V4Zm18 0h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5V4Z",
          ],
          [
            "화면에 동작을 더하고",
            "인터랙션과 데이터 연동을 구현합니다.",
            "m9 7-5 6 5 6m8-12 5 6-5 6M15 4l-4 18",
          ],
          [
            "사용성을 다듬습니다",
            "다양한 화면에서 동작을 확인하고 개선합니다.",
            "M20 8a8 8 0 0 0-14-2L3 9m0-6v6h6m-3 9a8 8 0 0 0 14-2l3-3m0 6v-6h-6",
          ],
        ].map(([title, desc, icon]) => (
          <div className="workflow-step" key={title}>
            <div className="workflow-step-top">
              <span className="workflow-symbol" aria-hidden="true">
                <svg viewBox="0 0 26 26">
                  <path d={icon} />
                </svg>
              </span>
            </div>
            <div className="workflow-copy">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillGlyph({ index }) {
  if (index === 8)
    return (
      <svg className="skill-glyph gsap-logo" viewBox="0 0 82 30" aria-hidden="true">
        <path
          fill="currentColor"
          stroke="none"
          d="M23.81 14.013v.013l-1.075 4.665c-.058.264-.322.458-.626.458H20.81a.218.218 0 0 0-.208.155c-1.198 4.064-2.82 6.858-4.962 8.535-1.822 1.428-4.068 2.093-7.069 2.093-2.696 0-4.514-.867-6.056-2.578C.478 25.09-.364 21.388.146 16.926 1.065 8.549 5.41.096 13.776.096c2.545-.023 4.543.762 5.933 2.33 1.47 1.657 2.216 4.154 2.22 7.421a.55.55 0 0 1-.549.536h-6.13a.42.42 0 0 1-.407-.41c-.05-2.259-.72-3.36-2.052-3.36-2.35 0-3.736 3.19-4.471 4.959-1.027 2.47-1.55 5.152-1.447 7.824.049 1.244.249 2.994 1.43 3.718 1.047.643 2.541.217 3.446-.495.904-.711 1.632-1.942 1.938-3.065.043-.156.046-.277.005-.332-.043-.055-.162-.068-.253-.068h-1.574a.572.572 0 0 1-.438-.202.42.42 0 0 1-.087-.362l1.076-4.674c.053-.24.27-.42.537-.453v-.011h10.33c.024 0 .049 0 .072.005.268.034.457.284.452.556h.002Z"
        />
        <path
          fill="currentColor"
          stroke="none"
          d="M41.594 8.65a.548.548 0 0 1-.548.531H35.4c-.37 0-.679-.3-.679-.665 0-1.648-.57-2.45-1.736-2.45s-1.918.717-1.94 1.968c-.025 1.395.764 2.662 3.01 4.84 2.957 2.774 4.142 5.232 4.085 8.48C38.047 26.605 34.476 30 29.042 30c-2.775 0-4.895-.743-6.305-2.207-1.431-1.486-2.087-3.668-1.95-6.485a.548.548 0 0 1 .549-.53h5.84a.55.55 0 0 1 .422.209.48.48 0 0 1 .106.384c-.065 1.016.112 1.775.512 2.195.256.272.613.41 1.058.41 1.079 0 1.711-.763 1.735-2.09.02-1.148-.343-2.155-2.321-4.19-2.555-2.496-4.846-5.075-4.775-9.13.042-2.351.976-4.502 2.631-6.056C28.294.868 30.687 0 33.465 0c2.783.02 4.892.813 6.269 2.359 1.304 1.466 1.932 3.582 1.862 6.29h-.002Z"
        />
        <path
          fill="currentColor"
          stroke="none"
          d="m59.096 29.012.037-27.932a.525.525 0 0 0-.529-.533h-8.738c-.294 0-.423.252-.507.42L36.707 28.842v.005l-.005.006c-.14.343.126.71.497.71h6.108c.33 0 .548-.1.656-.308l1.213-2.915c.149-.388.177-.424.601-.424h5.836c.406 0 .415.008.408.405l-.131 2.71a.525.525 0 0 0 .529.532h6.17a.522.522 0 0 0 .403-.182.458.458 0 0 0 .104-.369Zm-10.81-9.326c-.057 0-.102-.001-.138-.005a.146.146 0 0 1-.13-.183c.012-.041.029-.095.053-.163l4.377-10.827c.038-.107.086-.212.136-.314.071-.145.157-.155.184-.047.023.09-.502 11.118-.502 11.118-.041.413-.06.43-.467.464l-3.509-.041h-.008l.003-.002Z"
        />
        <path
          fill="currentColor"
          stroke="none"
          d="M71.545.547h-4.639c-.245 0-.52.13-.585.422l-6.455 28.029a.423.423 0 0 0 .088.364.572.572 0 0 0 .437.202h5.798c.311 0 .525-.153.583-.418 0 0 .703-3.168.704-3.178.05-.247-.036-.439-.258-.555-.105-.054-.209-.108-.312-.163l-1.005-.522-1-.522-.387-.201a.186.186 0 0 1-.102-.17.199.199 0 0 1 .198-.194l3.178.014c.95.005 1.901-.062 2.836-.234 6.58-1.215 10.95-6.485 11.076-13.656.107-6.12-3.309-9.221-10.15-9.221l-.005.003Zm-1.579 16.68h-.124c-.278 0-.328-.03-.337-.04-.004-.007 1.833-8.073 1.834-8.084.047-.233.045-.367-.099-.446-.184-.102-2.866-1.516-2.866-1.516a.188.188 0 0 1-.101-.172.197.197 0 0 1 .197-.192h4.241c1.32.04 2.056 1.221 2.021 3.237-.061 3.492-1.721 7.09-4.766 7.214Z"
        />
      </svg>
    );
  const paths = [
    <>
      <path d="m8 5 3 24 9 3 9-3 3-24Z" />
      <path d="M26 12H15l1 5h9l-1 7-4 1-4-1" />
    </>,
    <>
      <path d="m8 5 3 24 9 3 9-3 3-24Z" />
      <path d="M14 12h12l-1 6h-9m9 0-1 6-4 1-4-1" />
    </>,
    <>
      <rect x="5" y="5" width="30" height="30" rx="3" />
      <path d="M20 14v11c0 5-7 5-7 0m16-9c-6-5-10 3-4 5s8 9-1 8l-3-2" />
    </>,
    <path
      fill="currentColor"
      stroke="none"
      transform="translate(3 3) scale(1.42)"
      d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6A4.7 4.7 0 0 1 5.6 9c-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z"
    />,
    <>
      <path d="M10 28C3 11 19 7 32 7c-1 15-6 28-20 24m1-2L27 13m-9 8 8 1m-8-1-1-7" />
    </>,
    <>
      <path d="M8 16h21v7c0 9-21 9-21 0Zm21 1h3c6 0 5 8-3 8M8 33h23M17 11c-5-5 6-5 1-10m6 10c-4-4 5-5 2-9" />
    </>,
    <>
      <ellipse cx="20" cy="20" rx="18" ry="7" />
      <ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(60 20 20)" />
      <ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(120 20 20)" />
      <circle cx="20" cy="20" r="2" />
    </>,
    <>
      <rect x="4" y="6" width="32" height="28" rx="4" />
      <path d="m11 15 6 5-6 5m11 0h7" />
    </>,
    <>
      <path d="M5 12h10M3 20h9M5 28h10" />
      <path d="m25 5-11 17h10l-3 13 14-20H24Z" />
    </>,
  ];
  return (
    <svg className="skill-glyph" viewBox="0 0 40 40" aria-hidden="true">
      {paths[index]}
    </svg>
  );
}
const skillLevelLabels = { 1: "학습·부분 활용", 2: "구현에 활용", 3: "자주 사용" };
function SkillLevel({ level }) {
  return (
    <span
      className="skill-level"
      role="img"
      aria-label={`활용 단계 ${level}/3: ${skillLevelLabels[level]}`}
      title={skillLevelLabels[level]}
    >
      {[1, 2, 3].map((step) => (
        <i key={step} className={step <= level ? "filled" : ""} aria-hidden="true" />
      ))}
    </span>
  );
}
function Skills() {
  const [selected, setSelected] = useState(2);
  const [displayed, setDisplayed] = useState(2);
  const content = useRef(null);
  const skill = skills[displayed];
  const number = String(displayed + 1).padStart(2, "0");
  useLayoutEffect(() => {
    const el = content.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { clearProps: "opacity,transform" });
      if (displayed !== selected) setDisplayed(selected);
      return;
    }
    let transition;
    if (displayed !== selected) {
      transition = gsap.to(el, {
        opacity: 0,
        y: -5,
        duration: 0.12,
        ease: "power1.in",
        onComplete: () => setDisplayed(selected),
      });
    } else {
      transition = gsap.timeline();
      transition
        .fromTo(
          el,
          { opacity: 0, y: 7 },
          { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", clearProps: "opacity,transform" },
          0,
        )
        .from(
          el.querySelector(".sheet-icon"),
          {
            opacity: 0,
            scale: 0.92,
            y: 5,
            duration: 0.32,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          0.03,
        )
        .from(
          el.querySelectorAll(".sheet-identity>div:first-child,.sheet-statement,.sheet-points>li"),
          {
            opacity: 0,
            y: 6,
            duration: 0.25,
            stagger: 0.035,
            ease: "power2.out",
            clearProps: "opacity,transform",
          },
          0.04,
        );
    }
    return () => transition?.kill();
  }, [selected, displayed]);
  return (
    <section className="skills section-dark" id="skills">
      <div className="section-heading reveal">
        <p className="eyebrow">03 / THE TOOLBOX</p>
        <div>
          <h2>나의 작업 도구들{/*<span className="lime">.</span>*/}</h2>
          <p>
            익숙한 도구부터, 새롭게 배우는 기술까지.
            <br />
            하나씩 눌러 경험을 살펴보세요.
          </p>
        </div>
      </div>
      <div className="toolbox-composition">
        <div className="toolbox-left">
          <div className="instrument-case">
            <i className="case-screw screw-tl" aria-hidden="true" />
            <i className="case-screw screw-tr" aria-hidden="true" />
            <i className="case-screw screw-bl" aria-hidden="true" />
            <i className="case-screw screw-br" aria-hidden="true" />
            <div className="case-header">
              <span className="mono">OKM / WORKING TOOLS</span>
              <span className="case-indicator">
                <i />
                READY TO BUILD
              </span>
            </div>
            <div className="instrument-grid" role="group" aria-label="기술별 경험 선택">
              {skills.map((s, i) => (
                <button
                  key={s.name}
                  className={`instrument-key ${selected === i ? "is-selected" : ""}`}
                  onClick={() => setSelected(i)}
                  aria-label={`${s.name}, ${skillLevelLabels[s.level]}`}
                  aria-pressed={selected === i}
                  aria-controls="skill-sheet"
                >
                  <span className="instrument-face">
                    <span className="instrument-index" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <SkillGlyph index={i} />
                    <b>{s.name}</b>
                    <SkillLevel level={s.level} />
                    <i className="key-light" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
            <div className="case-footer mono">
              <span>{skills.length} TOOLS / ONE WORKFLOW</span>
              <span>
                SELECT TO EXPLORE <Arrow direction="right" />
              </span>
            </div>
          </div>
          <div className="skill-level-legend" aria-label="점 표시의 활용 단계 기준">
            {[3, 2, 1].map((level) => (
              <span key={level}>
                <SkillLevel level={level} />
                <span>{skillLevelLabels[level]}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="skill-sheet" id="skill-sheet">
          <span className="sheet-tab" aria-hidden="true">
            TOOL NOTES
          </span>
          <div className="sheet-header">
            <span className="mono">
              <i /> SKILL PROFILE / {number}
            </span>
            <SkillLevel level={skill.level} />
          </div>
          <div className="sheet-live" aria-live="polite" aria-atomic="true">
            <div className="sheet-content" key={displayed} ref={content}>
              <div className="sheet-hero">
                <div className="sheet-identity">
                  <div>
                    <span className="sheet-kicker mono">IN MY TOOLBOX</span>
                    <h3>{skill.name}</h3>
                    <span className="sheet-note">{skill.note}</span>
                  </div>
                  <div className="sheet-icon">
                    <SkillGlyph index={displayed} />
                  </div>
                </div>
                <span className="sheet-hero-watermark" aria-hidden="true">
                  {number}
                </span>
              </div>
              <div className="sheet-statement">
                <span className="statement-mark" aria-hidden="true">
                  “
                </span>
                <p className="sheet-title">{skill.title}</p>
              </div>
              <ul className="sheet-points">
                {skill.points.map((p, i) => (
                  <li key={p}>
                    <span className="point-number mono">0{i + 1}</span>
                    <p>{p}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="sheet-controls">
            <button
              aria-label="이전 기술"
              onClick={() =>
                setSelected((current) => (current + skills.length - 1) % skills.length)
              }
            >
              <Arrow direction="left" />
            </button>
            <div className="sheet-pagination" aria-hidden="true">
              {skills.map((s, i) => (
                <i key={s.name} className={i === selected ? "is-current" : ""} />
              ))}
            </div>
            <span className="mono">
              {number} / {String(skills.length).padStart(2, "0")}
            </span>
            <button
              aria-label="다음 기술"
              onClick={() => setSelected((current) => (current + 1) % skills.length)}
            >
              <Arrow direction="right" />
            </button>
          </div>
        </div>
      </div>
      <div className="toolbox-bottom">
        <span className="mono">ALWAYS LEARNING, ALWAYS BUILDING.</span>
        <a href="#work">
          도구가 쓰인 작업 보기 <Arrow />
        </a>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
function Contact() {
  const [values, setValues] = useState({ name: "", replyTo: "", message: "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);
  const requestId = useRef(null);
  const inFlight = useRef(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const formRef = useRef(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function fieldError(name, value) {
    const text = value.trim();
    if (!text)
      return {
        name: "이름을 입력해 주세요.",
        replyTo: "답장받을 이메일 또는 전화번호를 입력해 주세요.",
        message: "메시지를 입력해 주세요.",
      }[name];
    if (name === "replyTo") {
      const input = document.createElement("input");
      input.type = "email";
      input.value = text;
      const isEmail = !input.validity.typeMismatch && text.length <= 254;
      const digits = text.replace(/\D/g, "");
      const isPhone = /^\+?[\d().\s-]+$/.test(text) && digits.length >= 7 && digits.length <= 15;
      if (!isEmail && !isPhone) return "이메일 주소 또는 전화번호 형식을 확인해 주세요.";
    }
    if (name === "name" && text.length > 60) return "이름은 60자 이내로 입력해 주세요.";
    if (name === "message" && text.length > 2000) return "메시지는 2,000자 이내로 입력해 주세요.";
    return "";
  }

  function change(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setResult(null);
    requestId.current = null;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: fieldError(name, value) }));
  }
  function blur(event) {
    const { name, value } = event.target;
    setErrors((prev) => ({ ...prev, [name]: fieldError(name, value) }));
  }
  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const next = Object.fromEntries(
      Object.entries(values).map(([name, value]) => [name, fieldError(name, value)]),
    );
    setErrors(next);
    const first = Object.keys(next).find((name) => next[name]);
    if (first) {
      setResult(null);
      formRef.current.elements.namedItem(first).focus();
      return;
    }
    inFlight.current = true;
    setSending(true);
    setResult(null);
    requestId.current ||= crypto.randomUUID();
    try {
      await sendContact({
        ...values,
        requestId: requestId.current,
        website: formRef.current.elements.namedItem("website").value,
      });
      setResult({
        type: "success",
        message: "문의가 접수됐어요. 남겨주신 연락처로 답변드리겠습니다.",
      });
      setValues({ name: "", replyTo: "", message: "" });
      requestId.current = null;
    } catch (error) {
      setResult({
        type: "error",
        message:
          error.name === "TimeoutError"
            ? "접수 결과를 확인하지 못했어요. 입력 내용을 유지했으니 잠시 후 다시 시도해 주세요."
            : error instanceof TypeError
              ? "문의 서버에 연결하지 못했어요. 접속 주소와 네트워크 상태를 확인하거나 이메일로 연락해 주세요."
              : error.message || "연결하지 못했어요. 잠시 후 다시 시도해 주세요.",
      });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyError(false);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  const draftHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`[포트폴리오 문의] ${values.name.trim()}`)}&body=${encodeURIComponent(`보내는 분: ${values.name.trim()}\n답장 연락처: ${values.replyTo.trim()}\n\n${values.message.trim()}`)}`;
  const hasDraft = Object.values(values).some((v) => v.trim());
  return (
    <section className="contact section-light contact-end contact-compose" id="contact">
      <div className="contact-end-heading reveal">
        <p className="eyebrow">04 / LET’S TALK</p>
        <span className="mono">YOUR MESSAGE, OUR NEXT CHAPTER.</span>
      </div>
      <div className="compose-layout">
        <div className="compose-intro reveal">
          <span className="contact-overline">
            <i /> A CONVERSATION STARTS HERE
          </span>
          <h2>
            함께 만들
            <br />
            다음 화면을 기다립니다<span>.</span>
          </h2>
          <p>
            프론트엔드 채용 제안이나
            <br />
            작업에 관한 이야기를 남겨주세요.
          </p>
          <div className="compose-direct">
            <span className="mono">PREFER EMAIL?</span>
            <div>
              <a href={`mailto:${EMAIL}`} aria-label="오경민에게 이메일 보내기">
                {EMAIL}
                <Arrow />
              </a>
              <button onClick={copy} aria-label="이메일 주소 복사">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {copied ? (
                    <path d="m5 12 5 5L20 7" />
                  ) : (
                    <>
                      <rect x="8" y="8" width="12" height="12" rx="2" />
                      <path d="M15 8V4H4v11h4" />
                    </>
                  )}
                </svg>
              </button>
            </div>
            <p role="status">
              {copied
                ? "이메일 주소를 복사했어요."
                : copyError
                  ? "주소를 직접 선택해 복사해 주세요."
                  : "메일 앱으로 바로 연락하셔도 좋아요."}
            </p>
          </div>
          <a
            className="compose-phone"
            href={`tel:${PHONE.replaceAll("-", "")}`}
            aria-label={`오경민에게 전화하기 ${PHONE}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z" />
            </svg>
            <span>{PHONE}</span>
            <Arrow />
          </a>
          <div className="compose-note" aria-hidden="true">
            <span>HELLO</span>
            <MailIcon />
            <span>LET’S MAKE IT HAPPEN.</span>
          </div>
        </div>
        <div className="composer-wrap reveal">
          <div className="composer-back" aria-hidden="true">
            <span className="mono">A NOTE FOR YOUR TEAM</span>
          </div>
          <div className="composer-window">
            <div className="composer-chrome">
              <span className="traffic" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="mono">NEW MESSAGE</span>
              <span className="composer-draft">
                <i />
                {hasDraft ? "작성 중" : "DRAFT"}
              </span>
            </div>
            <div className="composer-to">
              <span className="mono">TO</span>
              <span className="composer-avatar" aria-hidden="true">
                O
              </span>
              <b>오경민</b>
              <span>{EMAIL}</span>
              <MailIcon />
            </div>
            <form
              className="contact-form"
              ref={formRef}
              onSubmit={submit}
              noValidate
              aria-busy={sending}
            >
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">웹사이트</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="composer-form-heading">
                <span className="mono">LET’S START SOMETHING.</span>
                <h3>
                  함께할 기회를 남겨주세요<span>.</span>
                </h3>
              </div>
              <div className="composer-fields-row">
                <div className={`composer-field ${errors.name ? "has-error" : ""}`}>
                  <label htmlFor="contact-name">
                    이름<span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={60}
                    required
                    disabled={sending}
                    placeholder="어떻게 불러드릴까요?"
                    value={values.name}
                    onChange={change}
                    onBlur={blur}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className={`composer-field ${errors.replyTo ? "has-error" : ""}`}>
                  <label htmlFor="contact-reply">
                    답장받을 이메일 또는 전화번호<span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-reply"
                    name="replyTo"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={254}
                    required
                    disabled={sending}
                    placeholder="이메일 주소 또는 전화번호"
                    value={values.replyTo}
                    onChange={change}
                    onBlur={blur}
                    aria-invalid={!!errors.replyTo}
                    aria-describedby={errors.replyTo ? "contact-reply-error" : undefined}
                  />
                  {errors.replyTo && (
                    <p id="contact-reply-error" className="field-error">
                      {errors.replyTo}
                    </p>
                  )}
                </div>
              </div>
              <div
                className={`composer-field composer-message ${errors.message ? "has-error" : ""}`}
              >
                <div className="message-label-row">
                  <label htmlFor="contact-message">
                    메시지<span aria-hidden="true">*</span>
                  </label>
                  <span className="mono">{values.message.length.toLocaleString()} / 2,000</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  disabled={sending}
                  maxLength={2000}
                  rows={5}
                  placeholder="채용 포지션이나 함께할 업무, 궁금한 점을 편하게 남겨주세요."
                  value={values.message}
                  onChange={change}
                  onBlur={blur}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>
              <div className="composer-submit-row">
                <span className="composer-preview">
                  <i />
                  {sending ? "접수 중" : "메시지를 남겨주세요"}
                </span>
                <button className="composer-send" type="submit" disabled={sending}>
                  <span>{sending ? "보내는 중…" : "메시지 보내기"}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m3 11 18-8-8 18-2-8-8-2Zm8 2L21 3" />
                  </svg>
                </button>
              </div>
              <div
                className={`composer-notice ${result ? `is-${result.type}` : ""}`}
                role="status"
                aria-live="polite"
              >
                {result ? (
                  <>
                    <b>{result.message}</b>
                    {result.type === "error" && (
                      <a href={draftHref}>
                        메일 앱으로 연락하기 <Arrow />
                      </a>
                    )}
                  </>
                ) : (
                  <p>남겨주신 이름과 연락처는 문의 확인 및 답변을 위해 사용됩니다.</p>
                )}
              </div>
            </form>
            <div className="composer-bottom">
              <span className="mono">FROM A MESSAGE TO A NEW BEGINNING</span>
              <span className="mono">OKM /</span>
            </div>
          </div>
          <span className="composer-under-note">작은 인사 하나로, 다음 이야기가 시작됩니다.</span>
        </div>
      </div>
      <footer className="contact-end-footer">
        <a className="footer-wordmark" href="#home" aria-label="오경민 포트폴리오 처음으로">
          OKM /<br />
          PORTFOLIO
        </a>
        <span className="contact-footer-thanks">
          끝까지 봐주셔서 감사합니다.<small>© {new Date().getFullYear()} 오경민</small>
        </span>
        <a className="contact-top-link" href="#home">
          <span>BACK TO TOP</span>
          <span className="top-key">
            <Arrow direction="up" />
          </span>
        </a>
      </footer>
    </section>
  );
}

function ReadingProgress() {
  const line = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - innerHeight;
      const progress = distance > 0 ? Math.max(0, Math.min(1, scrollY / distance)) : 0;
      if (line.current) line.current.style.transform = `scaleX(${progress})`;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="reading-progress" aria-hidden="true">
      <span ref={line} />
    </div>
  );
}
function App() {
  const root = useRef(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const hero = root.current.querySelector(".hero");
        hero.dataset.intro = "playing";
        const heroIntro = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          onComplete: () => {
            delete hero.dataset.intro;
          },
        });
        heroIntro
          .from(".hero-copy > .eyebrow", { opacity: 0, y: 8, duration: 0.32 }, 0)
          .from(
            ".hero-copy h1",
            {
              opacity: 0,
              y: 18,
              duration: 0.55,
              onComplete: () => hero.querySelector("h1 em")?.classList.add("is-underlined"),
            },
            0.08,
          )
          .from(
            ".hero-intro,.hero-actions",
            {
              opacity: 0,
              y: 10,
              duration: 0.36,
              stagger: 0.07,
            },
            0.32,
          )
          .from(
            ".hero-code-browser",
            {
              opacity: 0,
              y: 30,
              scale: 0.975,
              duration: 0.58,
            },
            0.5,
          )
          .from(
            ".hero-art .identity-card,.hero-art .note-card",
            {
              opacity: 0,
              y: 14,
              duration: 0.42,
              stagger: 0.07,
            },
            0.62,
          )
          .from(
            ".hero-art .art-key",
            {
              opacity: 0,
              y: -18,
              scale: 0.92,
              duration: 0.38,
              stagger: 0.11,
              ease: "back.out(1.15)",
            },
            0.96,
          )
          .from(
            ".hero-art .art-caption,.hero-bottom",
            {
              opacity: 0,
              duration: 0.35,
              stagger: 0.06,
            },
            1.05,
          );
        const workIntro = gsap.timeline({
          scrollTrigger: {
            trigger: ".work-heading",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
        workIntro
          .from(".work-heading .eyebrow", { opacity: 0, x: -10, duration: 0.4 })
          .fromTo(
            ".work-heading .eyebrow",
            { "--work-rule-scale": 0 },
            { "--work-rule-scale": 1, duration: 0.5, ease: "power2.out" },
            0.1,
          )
          .from(
            ".work-heading h2",
            {
              opacity: 0,
              y: 18,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.15,
          )
          .from(
            ".work-heading-note",
            {
              opacity: 0,
              x: 16,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.4,
          );
        workIntro.fromTo(
          ".work-count-value",
          { textContent: 0 },
          {
            textContent: projects.length,
            duration: 0.8,
            ease: "none",
            snap: { textContent: 1 },
            modifiers: {
              textContent: (value) => String(Math.round(Number(value))).padStart(2, "0"),
            },
          },
          0.45,
        );
        gsap.utils.toArray(".project-folder").forEach((folder, i) => {
          const arrival = gsap.timeline({
            delay: i === 0 ? 0.3 : 0,
            scrollTrigger: {
              trigger: folder,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          });
          arrival
            .from(
              folder,
              {
                opacity: 0,
                y: 48,
                rotation: i % 2 === 0 ? -1.4 : 1.4,
                transformOrigin: "50% 90%",
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,transformOrigin,opacity",
              },
              0,
            )
            .from(
              folder.querySelector(".folder-tab"),
              {
                y: 18,
                scaleY: 0.7,
                transformOrigin: "bottom left",
                duration: 0.45,
                ease: "back.out(1.4)",
                clearProps: "transform,transformOrigin",
              },
              0,
            )
            .from(
              folder.querySelector(".folder-body"),
              {
                y: 24,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0.15,
            )
            .from(
              folder.querySelector(".folder-car-scene,.folder-screenshot-scene"),
              {
                y: 18,
                scale: 0.96,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0.4,
            );
        });
        const toolbox = root.current.querySelector(".toolbox-composition");
        const toolsIntro = gsap.timeline({
          scrollTrigger: {
            trigger: toolbox,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          onStart: () => {
            toolbox.dataset.toolsIntro = "playing";
          },
          onComplete: () => {
            delete toolbox.dataset.toolsIntro;
          },
        });
        toolsIntro
          .from(
            toolbox.querySelectorAll(".instrument-key"),
            {
              opacity: 0,
              y: 28,
              scale: 0.94,
              duration: 0.5,
              stagger: { each: 0.065, from: "start" },
              ease: "power3.out",
              clearProps: "opacity,transform",
            },
            0,
          )
          .from(
            toolbox.querySelector(".skill-sheet"),
            {
              opacity: 0,
              x: 14,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "opacity,transform",
            },
            0.18,
          );
        const profile = root.current.querySelector(".about-dossier");
        const profileIntro = gsap.timeline({
          scrollTrigger: {
            trigger: profile,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          onStart: () => {
            profile.dataset.aboutMotion = "playing";
          },
          onComplete: () => {
            delete profile.dataset.aboutMotion;
          },
          defaults: { ease: "power3.out", clearProps: "opacity,transform,transformOrigin" },
        });
        profileIntro
          .from(
            profile,
            { y: 36, rotation: "-=3", opacity: 0, transformOrigin: "50% 80%", duration: 0.75 },
            0,
          )
          .from(profile.querySelector(".dossier-header"), { opacity: 0, y: 6, duration: 0.3 }, 0.18)
          .from(
            profile.querySelector(".dossier-name h3"),
            { opacity: 0, y: 12, duration: 0.4 },
            0.27,
          )
          .from(
            profile.querySelector(".dossier-code-key"),
            { opacity: 0, scale: 0.88, y: -10, duration: 0.4, ease: "back.out(1.2)" },
            0.35,
          )
          .from(
            profile.querySelector(".dossier-bookmark"),
            { opacity: 0, y: -13, scaleY: 0.7, transformOrigin: "top", duration: 0.4 },
            0.35,
          )
          .from(
            profile.querySelectorAll(".dossier-lead,.dossier-description>p"),
            { opacity: 0, y: 8, duration: 0.36, stagger: 0.065 },
            0.38,
          )
          .from(
            profile.querySelector(".dossier-qualifications"),
            { opacity: 0, y: 8, duration: 0.4 },
            0.65,
          )
          .from(profile.querySelector(".dossier-footer"), { opacity: 0, duration: 0.3 }, 0.78);
        const workflow = root.current.querySelector(".workflow-strip");
        gsap.from(workflow, {
          opacity: 0,
          y: 16,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: workflow,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        });
        workflow.querySelectorAll(".workflow-step").forEach((step, i) => {
          const sequence = gsap.timeline({
            delay: matchMedia("(min-width: 761px)").matches ? i * 0.32 : 0,
            scrollTrigger: {
              trigger: step,
              start: "top 88%",
              toggleActions: "play none none none",
            },
            onStart: () => {
              step.dataset.aboutMotion = "playing";
            },
            onComplete: () => {
              delete step.dataset.aboutMotion;
            },
            defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          });
          sequence
            .from(
              step.querySelector(".workflow-symbol"),
              { opacity: 0, scale: 0.87, y: 9, duration: 0.38, ease: "back.out(1.15)" },
              0,
            )
            .from(step.querySelector(".workflow-copy"), { opacity: 0, y: 8, duration: 0.36 }, 0.12);
        });
        gsap.utils.toArray(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", toggleActions: "play none none none" },
          }),
        );
        gsap.utils.toArray(".folder-cover").forEach((el) =>
          gsap.fromTo(
            el,
            { "--scroll-shift": "14px" },
            {
              "--scroll-shift": "-14px",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          ),
        );
        gsap.from(".journey-card", {
          x: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.13,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".journey",
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
        gsap.utils.toArray(".about h2 em").forEach((el) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            onEnter: () => el.classList.add("is-underlined"),
          }),
        );
      }, root);
      return () => {
        ctx.revert();
        root.current?.querySelectorAll("[data-tools-intro]").forEach((el) => {
          delete el.dataset.toolsIntro;
        });
        root.current?.querySelectorAll("[data-about-motion]").forEach((el) => {
          delete el.dataset.aboutMotion;
        });
        const hero = root.current?.querySelector(".hero");
        if (hero) delete hero.dataset.intro;
      };
    });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
    return () => {
      mm.revert();
      observer.disconnect();
    };
  }, []);
  return (
    <div ref={root}>
      <ReadingProgress />
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <header className="site-header">
        <Brand />
        <span className="header-line" />
        <button
          className="menu-toggle"
          aria-expanded={menu}
          aria-controls="site-nav"
          aria-label={menu ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "닫기 ×" : "메뉴 +"}
        </button>
        <nav id="site-nav" className={menu ? "is-open" : ""} aria-label="주 메뉴">
          {[
            ["work", "WORK"],
            ["about", "ABOUT"],
            ["skills", "SKILLS"],
            ["contact", "CONTACT"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
          <span className="nav-dot" aria-hidden="true" />
        </nav>
      </header>
      <main id="main" tabIndex="-1">
        <Hero />
        <Work />
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
