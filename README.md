# 박세은 포트폴리오

데이터 분석 인턴 경험과 데이터 파이프라인·웹·앱 개발 프로젝트를 소개하는 포트폴리오입니다.

## 구성

- 어디로그: 동행과 함께하는 여행 준비·사진·경비·기록 앱
- FIT: 공시 데이터 기반 기업 분석과 취업 준비 서비스
- SAFY (Safe Area For You): 시민 제보와 공공데이터를 활용한 안전 서비스
- SQLP AI Coach: 이해도 점검과 복습 추천 서비스
- 갈수있슈: 동행자의 이동 조건을 고려한 대전 특화 여행 서비스

## 로컬 실행

별도 패키지 설치나 빌드 없이 실행합니다.

```sh
python3 -m http.server 4174 --directory dist --bind 127.0.0.1
```

브라우저에서 http://127.0.0.1:4174 를 엽니다.

## 수정

- `dist/index.html`: 첫 화면, 소개, 이력, 수상, 사용 기술, 연락처
- `dist/content.js`: 프로젝트와 인턴 업무 내용
- `dist/app.js`: 폴더 탭, 상세 내용, 슬라이드 갤러리, 이미지 확대와 복사
- `dist/styles.css`: 레몬 버터 색상과 반응형 레이아웃
- `dist/interest-audio.js`: 관심사 아이콘 효과음과 소리 설정 저장
- `dist/assets/`: 캐릭터, 서비스 화면, 기술 로고

## Vercel 배포

GitHub 저장소를 Vercel에 연결합니다. 저장소 루트를 프로젝트 루트로 사용하며 `vercel.json`의 설정을 적용합니다.

- Framework Preset: Other
- Output Directory: dist
- Build Command: 없음
- Install Command: 없음

운영 브랜치에 수정 내용을 push하면 Vercel이 자동 배포합니다.

## 검증

```sh
node --check dist/content.js
node --check dist/app.js
node --check dist/interest-audio.js
git diff --check
```

## 자산 출처

기술 로고는 Devicon 및 Simple Icons를 사용합니다. 출처는 `dist/assets/skills/SOURCES.md`에 기록했습니다.
글꼴은 Pretendard CDN을 사용합니다.

관심사 효과음은 Creative Claw의 ElevenLabs Sound Effects v2로 제작했으며, 음악 아이콘은 Web Audio로 짧은 세 음을 합성합니다. 효과음은 클릭할 때만 재생하며 소리 설정은 브라우저에 저장됩니다.
