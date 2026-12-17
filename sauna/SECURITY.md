# 찜콩 보안 설정 (2026.12.17 적용)

## 1. Firebase 웹 API 키 제한 (Google Cloud 콘솔 → API 및 서비스 → 사용자 인증 정보)

키 이름: `Browser key (auto created by Firebase)` — `admin.html`의 `FB.apiKey`가 쓰는 키입니다.

| 항목 | 값 |
| --- | --- |
| 애플리케이션 제한 | **웹사이트(HTTP 리퍼러)** |
| 허용 리퍼러 | `https://blackduck012.github.io/*`<br>`http://localhost/*`<br>`http://127.0.0.1/*`<br>`https://studio-nao-office.firebaseapp.com/*` |
| API 제한 | **선택한 API만** — `Identity Toolkit API`, `Token Service API` |

### 왜 firebaseapp.com을 넣었나
Google 로그인 팝업은 `https://studio-nao-office.firebaseapp.com/__/auth/handler` 페이지를 거칩니다.
이 페이지가 같은 API 키로 인증을 초기화하기 때문에, 리퍼러 목록에 이 도메인이 없으면
팝업이 **"The requested action is invalid."** 로 즉시 실패합니다(실측 확인).
이 도메인은 이 프로젝트 전용 Firebase 인증 도메인이며 앱 자체가 배포된 곳은 아닙니다.

### 확인 방법 (터미널)
```bash
K=<apiKey>
# 1) 앱 도메인 리퍼러로는 허용 (200)
curl -s -o /dev/null -w '%{http_code}\n' -H "Referer: https://blackduck012.github.io/" \
  "https://identitytoolkit.googleapis.com/v1/projects?key=$K"
# 2) 리퍼러 없이/다른 도메인에서는 거부 (403 Permission denied on the service)
curl -s -o /dev/null -w '%{http_code}\n' "https://identitytoolkit.googleapis.com/v1/projects?key=$K"
# 3) 목록에 없는 API는 거부 (403 ACCESS_DENIED)
curl -s -o /dev/null -w '%{http_code}\n' -H "Referer: https://blackduck012.github.io/" \
  "https://firebaserules.googleapis.com/v1/projects/studio-nao-office/releases?key=$K"
```

> 참고: Firebase 웹 `apiKey`는 원래 브라우저에 노출되는 공개 식별자입니다(비밀번호가 아님).
> 실제 접근 통제는 Realtime Database 보안 규칙(`rules.json`)이 하고, API 키 제한은
> 이 키로 다른 Google API를 함부로 부르지 못하게 막는 2차 방어선입니다.
> GitHub secret scanning이 이 값을 알림으로 띄우는 것은 오탐에 가깝지만, 제한을 걸어 두는 편이 안전합니다.

## 2. API 키를 새로 만들어야 할 때
1. Cloud 콘솔 → 사용자 인증 정보 → `API 키 만들기`
2. 위 표와 같은 제한(웹사이트 4개 + API 2개)을 설정
3. `sauna/admin.html`의 `FB.apiKey` 값 교체 → 커밋·푸시
4. 기존 키는 `삭제` (삭제하면 그 키로는 더 이상 아무 요청도 되지 않습니다)

## 3. 관리자 판정 (Realtime Database 보안 규칙)
`auth.token.email_verified == true` 이고 이메일이 아래 중 하나일 때만 관리자입니다.
- `blackduck0822@gmail.com`
- `studionaolab@gmail.com`

계정을 바꾸려면 `rules.json`의 두 이메일 문자열만 고쳐 콘솔에 게시하면 됩니다(UID 하드코딩 없음).
