# btm-web

부산 동래 BTM 빌딩의 건물 사진, 층별 입점 현황, 위치와 문의처를 안내하는 반응형 웹사이트입니다. [기존 BTM 페이지](https://btm-beta.vercel.app/)의 공개 화면을 Next.js App Router와 TypeScript로 재구성했습니다.

## 개발

Node.js 24와 npm을 사용했습니다.

```sh
npm ci
npm run dev
```

[로컬 개발 서버](http://localhost:3000)에서 확인하세요. 배포 전에 `npm run typecheck`와 `npm run build`를 실행합니다. 빌드 결과는 `npm start`로 확인할 수 있습니다.

## 콘텐츠 관리

- `app/building.ts`에서 주소, 전화번호, 이메일과 층별 정보를 수정합니다. 전화번호를 변경할 때는 표시용 번호와 전화 연결 주소를 함께 수정합니다.
- `app/gallery.tsx`에서 사진 순서와 대체 텍스트, 자동 재생 간격을 관리합니다. 기기에서 동작 줄이기를 켜면 사진 자동 전환과 눈 효과가 멈춥니다.
- `public/images`에 BTM 건물 사진과 대표 이미지가 있습니다. 층별 이미지는 AI로 생성한 예시입니다. 파일은 ‘public/images/floors’에 1280×720 WebP 형식으로 저장되어 있습니다.
- `app/page.tsx`에서 섹션 문구와 메뉴를, `app/globals.css`에서 반응형 스타일을 수정합니다.

## 배포

Vercel의 Next.js 기본 설정을 사용합니다. 프로젝트 루트는 저장소 최상위이며 프로덕션 브랜치는 `main`입니다. 별도 환경 변수나 데이터베이스가 필요하지 않습니다.
