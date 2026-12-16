#!/usr/bin/env bash
# STUDIO NAO 1인 AI 오피스 — GitHub Pages 배포 스크립트
# 사용: bash work/studio-nao-office/deploy.sh
# 전제: @blackduck012 계정에 공개 저장소 studio-nao-office 가 (비어 있어도 좋음) 존재해야 합니다.
set -uo pipefail
cd "$(dirname "$0")" || exit 1

REPO="blackduck012/studio-nao-office"
REMOTE="https://github.com/${REPO}.git"
PAGES_URL="https://blackduck012.github.io/studio-nao-office/"
DB="https://studio-nao-office-default-rtdb.asia-southeast1.firebasedatabase.app/office"

say() { printf '\n▶ %s\n' "$*"; }

say "1) 저장소 확인 — $REMOTE"
if ! git ls-remote "$REMOTE" >/dev/null 2>&1; then
  echo "✗ 저장소를 찾을 수 없습니다."
  echo "  https://github.com/new 에서 Repository name=studio-nao-office, Public 으로 만들어 주세요."
  exit 2
fi

say "2) 커밋 정리"
[ -f .nojekyll ] || : > .nojekyll
git add -A
git -c user.name='이나현' -c user.email='blackduck0822@gmail.com' \
  commit -q -m "STUDIO NAO. 1인 AI 오피스 — 실시간 사내 채팅방 + AI 비서 상태 보드" 2>/dev/null || true

say "3) 푸시"
git remote remove origin >/dev/null 2>&1 || true
git remote add origin "$REMOTE"
if ! git push -u origin main 2>/tmp/nao_push.err; then
  echo "  첫 푸시가 거부되어 원격 내용과 합칩니다(README 등 보존)."
  git pull --no-rebase --allow-unrelated-histories -X ours origin main >/dev/null 2>&1 || true
  git push -u origin main || { echo "✗ 푸시 실패:"; cat /tmp/nao_push.err; exit 3; }
fi
echo "  ✓ 푸시 완료"

say "4) GitHub Pages 활성화"
if gh api -X POST "repos/${REPO}/pages" \
     -f 'build_type=legacy' -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1; then
  echo "  ✓ Pages 새로 켜짐"
elif gh api -X PUT "repos/${REPO}/pages" \
     -f 'build_type=legacy' -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1; then
  echo "  ✓ Pages 설정 갱신"
else
  echo "  ! API로 Pages 설정이 안 됐습니다. GitHub → Settings → Pages → Source: Deploy from a branch → main /(root) 를 선택해 주세요."
fi

say "5) 라이브 확인 — $PAGES_URL"
ok=0
for i in $(seq 1 30); do
  code=$(curl -s -o /tmp/nao_page.html -w '%{http_code}' "$PAGES_URL" || true)
  if [ "$code" = "200" ] && grep -q "STUDIO NAO" /tmp/nao_page.html; then ok=1; break; fi
  sleep 6
done
if [ "$ok" = "1" ]; then echo "  ✓ 라이브 확인 (HTTP 200, 페이지 내용 일치)"; else echo "  ! 아직 200이 아닙니다(빌드 대기일 수 있음). 1~2분 뒤 다시 열어보세요."; fi

say "6) 첫 메시지 확인"
msg=$(curl -s "$DB/messages.json")
if [ "$msg" = "null" ] || [ -z "$msg" ]; then
  NOW=$(TZ=Asia/Seoul date +"%Y-%m-%dT%H:%M:%S+09:00")
  curl -s -X POST -H 'Content-Type: application/json' \
    -d "{\"sender\":\"tori\",\"name\":\"또리 (피클)\",\"text\":\"STUDIO NAO 1인 AI 오피스 오픈 완료! 이 방은 대표님·뮤즈·클로드가 같은 데이터베이스로 이어져 있어요. 뮤즈와 클로드는 'AI 연동 프롬프트'를 복사해 한 번만 붙여넣으면 출근합니다 🍊\",\"ts\":\"$NOW\"}" \
    "$DB/messages.json" >/dev/null
  echo "  ✓ 또리(피클) 첫 메시지 기록"
else
  echo "  ✓ 이미 메시지가 있습니다"
fi

say "완료"
echo "  라이브:  $PAGES_URL"
echo "  DB:      $DB"
