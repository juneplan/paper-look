# paper-look (종이 테마)

Claude 데스크톱·모바일 앱의 대화 화면을 따뜻한 종이 느낌으로 바꾸는 mod입니다.

- **밝은 모드**: 베이지 종이 바탕에 진한 갈색 글자
- **어두운 모드**: 램프 불빛 아래 종이 같은 짙은 갈색 바탕
- **글꼴**: 본문과 제목을 세리프로, 줄 간격을 넓게
- **내 메시지**: 바탕보다 살짝 밝은 종이 카드 모양

앱의 밝게/어둡게 설정을 그대로 따릅니다. 터미널에는 그려지지 않습니다. 입력창, 코드 블록, 권한 확인 창은 앱 기본 모양 그대로입니다.

## 설치

터미널 세션의 프롬프트에서:

```
/plugin install paper-look --marketplace juneplan/paper-look
```

`Add marketplace?`에 `y`로 답한 뒤, 범위를 고르고 Enter를 누릅니다.

셸에서:

```
claude plugin install paper-look --marketplace juneplan/paper-look
```

데스크톱 앱에서는 `/plugin`이 실행되지 않습니다. 입력창 옆의 +를 누르고 Plugins → Add marketplace에 `juneplan/paper-look`을 넣은 뒤 Add plugin을 누릅니다.

## 바꾸기

색과 글꼴은 `hooks/register.ts`에 있습니다. 글자 크기는 `fontSize`, 줄 간격은 `lineHeight`, 색은 위쪽의 색상 값입니다. `hooks/make-colors.js`는 Claude Code의 mod 작성 도구가 제공하는 파일을 그대로 복사한 것이니 손대지 않습니다.
