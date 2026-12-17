# 라디오 개인용 플레이어 (EBS·KBS·MBC·SBS·CBS 15개 채널)

## 1. GitHub Pages에 올리기
1. github.com 로그인 → + → New repository → 이름 `ebs-radio` → Public → Create
2. "uploading an existing file" → 이 폴더의 파일을 모두 끌어다 놓기 → Commit changes
   (이미 올린 저장소가 있으면 같은 방식으로 다시 올리면 덮어써집니다)
3. Settings → Pages → Branch: main / (root) → Save
4. 1~2분 뒤 `https://<내아이디>.github.io/ebs-radio/` 접속 → 홈 화면에 추가

여기까지만 해도 EBS·KBS·SBS·CBS 11개 채널은 앱 안에서 바로 재생됩니다.
MBC 2개 채널은 MBC mini 웹앱으로 열립니다.

## 2. (선택) MBC도 앱 안에서 듣기 — Cloudflare Workers, 무료
MBC는 재생 주소를 받아 오는 곳이 외부 페이지의 요청을 막아서, 주소만 대신 받아 주는 중계가 필요합니다.
1. dash.cloudflare.com 가입 → 왼쪽 메뉴 Workers & Pages → Create → Create Worker
2. 이름을 `mbc-radio`로 정하고 Deploy
3. Edit code → 기존 코드를 모두 지우고 mbc-worker.js 내용을 붙여넣기 → Deploy
4. 주소(`https://mbc-radio.<내아이디>.workers.dev`)를 복사
5. 휴대폰 라디오 앱 아래쪽 "MBC 중계 주소"에 붙여넣고 저장 (현재 https://mbc-radio.wodnrskrka131.workers.dev 가 기본값으로 들어가 있음)

## 참고
- EBS 채널은 보이는 라디오 영상이 섞여 있어 시간당 약 280MB를 씁니다.
- 아이폰은 'EBS 영상 보기'를 끈 상태여야 화면을 꺼도 계속 재생될 가능성이 높습니다.
- KBS·SBS 주소는 재생할 때마다 새로 받아 옵니다. 방송사가 방식을 바꾸면 그 채널이 안 될 수 있습니다.
- 개인 청취용입니다. 사이트 주소를 다른 사람과 공유하지 마세요.
