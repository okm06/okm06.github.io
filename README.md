# 오경민 · 프론트엔드 포트폴리오

React + Vite + CSS + GSAP으로 구현한 개인 포트폴리오입니다.

## 실행

```sh
npm ci
npm run dev
```

## 빌드와 미리보기

```sh
npm run build
npm run preview
```

Node.js 22 이상을 권장합니다. `dist/`가 정적 배포 결과입니다.

## 구성

- `src/main.jsx`: 메인, 프로젝트 상세 모달, 소개, 기술 선택, 연락처
- `src/style.css`: 입체 카드와 키캡, 반응형, 동작 줄이기 설정
- `public/images/`: 기존 프로젝트 실제 캡처와 카파트너스 저장소의 차량 사진
- `.github/workflows/deploy.yml`: main push 또는 수동 실행 시 GitHub Pages 배포

사이트의 데이터와 이메일은 `src/main.jsx` 상단 및 프로젝트 배열에서 수정합니다.

대표 작업은 제이월드, 티모골프, 원탑, 카파트너스, 쓸모집, Cardit입니다. 실무 프로젝트를 먼저, 개인 프로젝트를 뒤에 배치합니다. 프로젝트별 제공된 실제 화면과 녹화 영상을 사용합니다. 원탑은 웹뷰 앱의 전체 화면 퍼블리싱 경험이며, 앱스토어와 Google Play 링크를 제공합니다.

Java / Spring Boot / MySQL은 AI를 활용한 개인 프로젝트 경험, React는 학습·적용 중으로 구분합니다. 실무 9개월과 교육 6개월은 사용자 제공 정보입니다.

## 배포

GitHub 저장소 Settings → Pages → Build and deployment의 Source를 **GitHub Actions**로 지정합니다. main에 코드를 올리거나 Actions에서 Deploy portfolio를 실행하면 배포합니다. 기존 브랜치 루트 방식과는 설정이 다릅니다. 소스의 index.html을 파일로 직접 열지 말고 Vite 개발 서버나 빌드 결과를 사용하세요.

의도하지 않은 공개 변경을 막기 위해 자동 커밋·push는 수행하지 않습니다.


## 연락폼 (Supabase + Resend)

- `src/contact-api.js`: 브라우저용 공개 키와 접수 함수 URL. 비밀 키는 포함하지 않습니다.
- `supabase/migrations/202612090001_contact.sql`: 문의 테이블, RLS 및 서버 전용 접수 함수.
- `supabase/functions/contact/index.ts`: 출처·공개 키·입력값 확인, 중복 방지, 문의 저장 및 메일 알림.
- Supabase Secrets에 `RESEND_API_KEY`를 등록합니다. 메일 수신자는 서버 코드에서만 지정합니다.
- `supabase/config.toml`의 contact 설정은 방문자 로그인 없이 사용하는 접수 함수 기준입니다. 함수 내부에서 요청을 검증하며, 문의 데이터는 anon/authenticated에 공개하지 않습니다.
- 접수는 IP별 15분 3건, 전체 24시간 30건으로 제한합니다. IP 원문 대신 서버에서 해시한 값을 보관합니다.
- 접수 ID와 Resend idempotency key로 재시도 시 중복 접수·메일을 방지합니다. 오류 시 폼 내용을 유지합니다.
- 메일 알림 실패 시에도 문의는 `portfolio_contacts`에 저장됩니다. `notification_status`에서 알림 결과를 확인합니다.
- 현재 기본 발신 주소는 `onboarding@resend.dev`이므로 수신자는 Resend 가입 주소입니다. 다른 주소로 직접 수신하려면 발신 도메인을 인증하고 서버의 발신·수신 주소를 변경합니다.

Cardit은 AI와 함께 개발 중인 React·TypeScript 기반 SNS 카드뉴스 편집 도구입니다. 공개 사이트 링크 없이 템플릿 홈과 Canvas 편집기 캡처로 소개합니다.
