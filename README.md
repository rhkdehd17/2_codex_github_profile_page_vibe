# GitHub Pages Developer Portfolio (One Page)

정적 HTML/CSS/JS 기반의 개발자 포트폴리오 템플릿입니다.  
GitHub Pages 프로젝트 페이지(`username.github.io/repo`)에 바로 배포할 수 있도록 구성되어 있습니다.

## 프로젝트 구조

```text
.
├── index.html
├── 404.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── profile.svg
│       ├── project-01.svg
│       ├── project-02.svg
│       └── project-03.svg
└── .github/workflows/deploy.yml
```

## 로컬 미리보기

아래 중 하나로 로컬 서버를 실행합니다.

```bash
python3 -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속.

## 커스터마이징 포인트

1. 기본 텍스트/섹션 내용
- 파일: `index.html`
- `data-lang="ko"` / `data-lang="en"` 텍스트를 원하는 내용으로 교체

2. 프로필/프로젝트 링크
- 파일: `index.html`
- `mailto:hello@example.com`, `https://github.com/your-username`, `https://www.linkedin.com/in/your-linkedin-id`

3. 프로젝트 카드
- 파일: `index.html`
- 현재 3개 카드(`Funnel Studio`, `System Atlas`, `Launch Pad`)를 실제 프로젝트로 변경

4. 비주얼 스타일
- 파일: `assets/css/styles.css`
- `:root` CSS 변수(색상, 폰트, 간격) 수정

5. 언어 토글 / 스크롤 스파이 동작
- 파일: `assets/js/main.js`
- 언어 버튼은 `data-lang-switch`, 섹션 스파이는 `about/skills/projects/contact` id를 사용

## GitHub Pages 배포

1. 이 저장소를 GitHub에 push
2. GitHub 저장소 `Settings > Pages > Build and deployment`에서 `GitHub Actions` 선택
3. `main` 브랜치에 push 시 `.github/workflows/deploy.yml`이 자동 실행
4. 배포 완료 후 제공된 Pages URL 접속

## 점검 체크리스트

- 언어 토글(KO/EN) 시 모든 섹션 문구가 정상 전환되는지
- 내비게이션 클릭 이동 및 현재 섹션 활성화 표시가 정상인지
- `360px`, `768px`, `1440px`에서 레이아웃이 깨지지 않는지
- Pages 배포 후 정적 리소스 404가 없는지

## 참고

- 모든 리소스 경로는 상대경로(`./assets/...`)로 작성되어 프로젝트 페이지 경로 이슈를 피합니다.
- `404.html`은 잘못된 경로 접근 시 홈으로 복귀하도록 구성되어 있습니다.
