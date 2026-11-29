# 급수 검사용 기준 데이터

JLPT는 2010년 이후 공식 단어·한자·문법 목록을 공개하지 않아요. 아래는 널리 쓰이는 비공식 참고 목록이에요.

| 파일 | 출처 | 라이선스 |
|---|---|---|
| vocab-n5~n1.csv | jamsinclair/open-anki-jlpt-decks (Jonathan Waller의 tanos.co.uk 목록 기반) | CC BY |
| kanji-slim.json | davidluzgouveia/kanji-data (KANJIDIC2 등에서 만든 한자 급수·학년·빈도) | KANJIDIC2: CC BY-SA |
| app-words.json | 앱 단어장(APP.ALL)을 내보낸 것 (브라우저에서 다시 내보내면 갱신돼요) | 이 앱 |
| vocab-report.json, item-report.json | 검사 결과 (다시 돌리면 갱신) | 이 앱 |

검사기: `node tools/level-lint/vocab-compare.js` (단어), `node tools/level-lint/item-lint.js` (문제·지문·청해·뉴스).
