/* ---------------------------------------------------------------
   구글 장소 정보 (별점 · 리뷰 수 · 리뷰 요약 · 사진 · 지도 링크)
   tools/fetch_places.py 가 `maps places` 결과로 채웁니다.
   비어 있으면 카드는 기존과 똑같이 보이고, 확인되지 않은 수치는 넣지 않습니다.

   key   = PLACES[].q
   value = { r: 별점, c: 리뷰 수, s: 리뷰 요약(한국어), m: 구글맵 URL,
             p: 사진 경로(img/*.webp), n: 장소 이름,
             at: 출처 제목, au: 출처 URL }
--------------------------------------------------------------- */
window.PLACE_INFO = {
 "OGAWA COFFEE 京都駅店": {
  "r": 4.0,
  "c": 491,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=987370766366522503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p01.webp",
  "n": "OGAWA COFFEE 京都駅店",
  "a": "〒600-8216 Kyoto, Shimogyo Ward, Higashishiokōjichō, ５７９−１６ 地下鉄京都駅コンコース 中央 １改札口北側コトチカ京都内",
  "gn": "오가와 커피 교토 스테이션"
 },
 "つくもうどん 塩小路本店": {
  "r": 4.1,
  "c": 1704,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=14487329995985695804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p02.webp",
  "n": "つくもうどん 塩小路本店",
  "a": "〒600-8216 Kyoto, Shimogyo Ward, Higashishiokōjichō, ９０１ JR京都駅構内地下東口",
  "gn": "츠쿠모 우동"
 },
 "ホテルグランヴィア京都 浮橋": {
  "r": 4.0,
  "c": 188,
  "m": "https://maps.google.com/?cid=8327912429312749886&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p03.webp",
  "n": "호텔 그랜비아 교토 和食 浮橋",
  "a": "〒600-8216 Kyoto, Shimogyo Ward, Higashishiokōjichō, JR京都駅 Central Entrance, ホテルグランヴィア京都M3F",
  "gn": "和食 浮橋"
 },
 "志津屋 京都駅店": {
  "r": 4.1,
  "c": 943,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=14879762682579087494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p04.webp",
  "n": "志津屋 京都駅店",
  "a": "〒600-8215 Kyoto, Shimogyo Ward, Higashishiokōji Takakurachō, ８−３ 京都駅八条口 アスティロード内",
  "gn": "시즈야 교토역점"
 },
 "瓢斗 京都駅前本店": {
  "r": 4.7,
  "c": 3177,
  "m": "https://maps.google.com/?cid=4117951174647441713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p05.webp",
  "n": "瓢斗 京都駅前본점",
  "a": "607-12 Higashishiokōjichō, Shimogyo Ward, Kyoto, 600-8216",
  "gn": "Kyōto Hyōto Kyōto Ekimae Honten"
 },
 "京都千両 東九条室町": {
  "r": 4.8,
  "c": 1657,
  "m": "https://maps.google.com/?cid=12449567984981194694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p06.webp",
  "n": "京都千両",
  "a": "〒601-8001 Kyoto, Minami Ward, Higashikujō Muromachi, ４８ J'Sビル １F",
  "gn": "교토 센료（Kyoto Sen-ryo）"
 },
 "こらく 梅小路 朱雀内畑町": {
  "r": 4.8,
  "c": 50,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=15858406566087522799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p07.webp",
  "n": "こらく",
  "a": "44-3 Sujakuuchihatachō, Shimogyo Ward, Kyoto, 600-8843",
  "gn": "こらく"
 },
 "串焼き 満天 先斗町店": {
  "r": 4.1,
  "c": 1881,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=15297538513900928490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p08.webp",
  "n": "串焼き 만텐 폰토초",
  "a": "179-1 Zaimokuchō, Nakagyo Ward, Kyoto, 604-8017",
  "gn": "쿠시야키 만텐 폰토쵸점"
 },
 "スシアサバ スシトフジ 京都": {
  "r": 4.6,
  "c": 1523,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=18066220431479295096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p09.webp",
  "n": "スシアサバ スシトフジ",
  "a": "〒600-8310 Kyoto, Shimogyo Ward, Ebisunochō, ７１４ 番 エビススクエア 2F",
  "gn": "Sushisakaba Sushitofuji"
 },
 "だし茶漬け えん エキマルシェ大阪": {
  "r": 4.1,
  "c": 211,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=5578857007074375241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p10.webp",
  "n": "だし茶漬け えん エキマルシェ大阪",
  "a": "〒530-0001 Osaka, Kita Ward, Umeda, 3-chōme−1−１ エキマルシェ大阪",
  "gn": "Dashi Chazuke En Eki Marche Osaka branch"
 },
 "麺家 大阪みどう": {
  "r": 3.6,
  "c": 466,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=315246158036780288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p11.webp",
  "n": "麺家 大阪みどう",
  "a": "〒530-0001 Osaka, Kita Ward, Umeda, 3-chōme−1−１ イーストコート JR大阪駅構内",
  "gn": "Men'ya"
 },
 "喫茶サンシャイン 大阪駅前第3ビル": {
  "r": 4.2,
  "c": 1500,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=13646114304569648359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p12.webp",
  "n": "喫茶サンシャイン",
  "a": "〒531-0001 Osaka, Kita Ward, Umeda, 1-chōme−1−３ Osaka Station 3 Building, B2-89",
  "gn": "Sunshine"
 },
 "THE CITY BAKERY グランフロント大阪": {
  "r": 4.0,
  "c": 1108,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=8775769219498221999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p13.webp",
  "n": "THE CITY BAKERY グランフロント大阪",
  "a": "〒530-0011 Osaka, Kita Ward, Ōfukachō, 4−１ Umekita Plaza, B１F グランフロント大阪",
  "gn": "The City Bakery"
 },
 "ぼんたぼんた LINKS UMEDA": {
  "r": 4.0,
  "c": 197,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=15850379858821072464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p14.webp",
  "n": "金のおにぎり ぼんたぼんた LINKS UMEDA",
  "a": "〒530-0011 Osaka, Kita Ward, Ōfukachō, 1−１ LINKS UMEDA 1F",
  "gn": "오니기리 본타본타"
 },
 "Adee インターコンチネンタルホテル大阪": {
  "r": 4.4,
  "c": 79,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=14692475117263722630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p15.webp",
  "n": "adee",
  "a": "インターコンチネンタルホテル大阪 20F, 3-60 Ōfukachō, Kita Ward, Osaka, 530-0011",
  "gn": "Adee"
 },
 "40 Sky Bar & Lounge コンラッド大阪": {
  "r": 4.4,
  "c": 502,
  "pl": "가격대 높음",
  "m": "https://maps.google.com/?cid=1075887963926166115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p16.webp",
  "n": "40 Sky Bar & Lounge",
  "a": "3-chōme-2-4 Nakanoshima, Kita Ward, Osaka, 530-0005",
  "gn": "40 Sky Bar & Lounge"
 },
 "スターダスト 梅田スカイビル": {
  "r": 3.9,
  "c": 110,
  "m": "https://maps.google.com/?cid=541198059905277318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p17.webp",
  "n": "스타더스트",
  "a": "〒531-6039 Osaka, Kita Ward, Ōyodonaka, 1-chōme−1−８８ 梅田スカイビル タワーイースト39階",
  "gn": "Stardust"
 },
 "焼肉GUTS 離れ 上本町西": {
  "r": 4.6,
  "c": 157,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=8395723647080655917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p18.webp",
  "n": "야키니쿠 GUTS ~離れ~",
  "a": "2-chōme-6-24 Uehonmachinishi, Chuo Ward, Osaka, 542-0062",
  "gn": "焼肉GUTS～離れ～"
 },
 "ゆかり 曽根崎本店": {
  "r": 4.2,
  "c": 2247,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=9013084633853151532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p19.webp",
  "n": "유카리 曽根崎본점",
  "a": "2-chōme-14-13 Sonezaki, Kita Ward, Osaka, 530-0057",
  "gn": "오코노미야키 유카리 소네자키 본점"
 },
 "いづも ルクア大阪": {
  "r": 4.7,
  "c": 8127,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=16948402278081890035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p20.webp",
  "n": "이즈모 루쿠아",
  "a": "〒530-0001 Osaka, Kita Ward, Umeda, 3-chōme−1−３ ルクア B2F バルチカ",
  "gn": "이즈모 루쿠아"
 },
 "文の里松寿し": {
  "r": 4.8,
  "c": 152,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=6556575465191224954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p21.webp",
  "n": "마츠스시 후미노사토",
  "a": "4-chōme-1-5 Fuminosato, Abeno Ward, Osaka, 545-0004",
  "gn": "후미노사토 마츠스시"
 },
 "はり重 道頓堀本店": {
  "r": 4.1,
  "c": 411,
  "m": "https://maps.google.com/?cid=6129541567121181724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p22.webp",
  "n": "하리쥬 도톤보리본점",
  "a": "1-chōme-9-17 Dōtonbori, Chuo Ward, Osaka, 542-0071",
  "gn": "하리쥬 도톤보리 본점"
 },
 "鬼嫁 大阪 阿倍野区三明町": {
  "r": 4.8,
  "c": 5,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=2347140422270397997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p23.webp",
  "n": "오니요메 (鬼嫁)",
  "a": "〒545-0005 Osaka, Abeno Ward, Sanmeichō, 2-chōme−10 10番10号",
  "gn": "Oniyome"
 },
 "桃太郎 グラングリーン大阪": {
  "r": 4.3,
  "c": 588,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=10154569305326960415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p24.webp",
  "n": "모모타로 그랑그린",
  "a": "〒530-0011 Osaka, Kita Ward, Ōfukachō, 5−４５ グラングリーン大阪 B１F 南館",
  "gn": "Momotaro"
 },
 "いつ徳 大阪駅前第3ビル": {
  "r": 4.2,
  "c": 2263,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=12002923400295504149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p25.webp",
  "n": "잇토쿠 오사카역앞",
  "a": "1-chōme-1-3 Umeda, Kita Ward, Osaka, 530-0001",
  "gn": "Shinsekai Kushikatsu Ittoku Osaka Ekimae Building No.3 Branch"
 },
 "たいのたい 梅田": {
  "r": 4.7,
  "c": 2179,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=16781019030524774734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p26.webp",
  "n": "타이노타이 우메다",
  "a": "〒530-0027 Osaka, Kita Ward, Dōyamachō, 1−２ R&Eビル 地下１階",
  "gn": "타이노타이 우메다점"
 },
 "たこ焼 寛子 天神橋": {
  "r": 4.5,
  "c": 670,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=3821056650814223864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p27.webp",
  "n": "히로코 (たこ焼 寛子)",
  "a": "5-chōme-6-3 Tenjinbashi, Kita Ward, Osaka, 530-0041",
  "gn": "히로코 타코야키"
 },
 "居酒屋とよ 京橋": {
  "r": 4.4,
  "c": 2636,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=11050747874980278285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p28.webp",
  "n": "이자카야 토요",
  "a": "3-chōme-2-26 Higashinodamachi, Miyakojima Ward, Osaka, 534-0024",
  "gn": "토요"
 },
 "串かつ ひげ勝": {
  "r": 4.5,
  "c": 553,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=6613827825495769257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p29.webp",
  "n": "히게카츠",
  "a": "1-chōme-3-20 Asahi, Nishinari Ward, Osaka, 557-0032",
  "gn": "히게카츠"
 },
 "わらやき屋 北新地": {
  "r": 4.3,
  "c": 486,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=1516292725260582110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p30.webp",
  "n": "와라야키야 기타신치",
  "a": "〒530-0002 Osaka, Kita Ward, Sonezakishinchi, 1-chōme−3−２３ FOODEARビル 1F",
  "gn": "Warayaki Kitashinchi Osaka Honten"
 },
 "WWW.W グランフロント大阪": {
  "r": 4.7,
  "c": 1699,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=9215407729618337134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p31.webp",
  "n": "WWW.W (Whisky Dining)",
  "a": "〒530-0011 Osaka, Kita Ward, Ōfukachō, 3−１ グランフロント大阪 ナレッジキャピタル 2F",
  "gn": "Whisky Dining WWW.W"
 },
 "ちいかわラーメン 豚 心斎橋PARCO": {
  "r": 4.5,
  "c": 2377,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=17511960120236065727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p32.webp",
  "n": "치이카와 라멘 신사이바시",
  "a": "〒542-0085 Osaka, Chuo Ward, Shinsaibashisuji, 1-chōme−8−３ 心斎橋PARCOB2F",
  "gn": "Chiikawa Ramen Buta Shinsaibashi PARCO"
 },
 "麦と麺助 大阪 豊崎": {
  "r": 4.4,
  "c": 2102,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=3279025535520593386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p33.webp",
  "n": "무기토 멘스케",
  "a": "3-chōme-4-12 Toyosaki, Kita Ward, Osaka, 531-0072",
  "gn": "무기토 멘스케"
 },
 "世界一暇なラーメン屋": {
  "r": 4.2,
  "c": 2218,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=5078452780384267527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p34.webp",
  "n": "세계에서 가장 한가한 라멘집",
  "a": "〒530-0005 Osaka, Kita Ward, Nakanoshima, 3-chōme−3−２３ 2階",
  "gn": "The Most Deserted Ramen-Bar in the World"
 },
 "Ramen KURUMU 北堀江": {
  "r": 4.5,
  "c": 368,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=13483897455635924858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p35.webp",
  "n": "라멘 KURUMU",
  "a": "〒550-0014 Osaka, Nishi Ward, Kitahorie, 1-chōme−9−１１ リップル北堀江 1F",
  "gn": "라멘 쿠루무"
 },
 "三豊麺 難波日本橋": {
  "r": 4.1,
  "c": 648,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=15913856588329297089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p36.webp",
  "n": "산포멘 난바니혼바시",
  "a": "2-chōme-1-23 Nanbanaka, Naniwa Ward, Osaka, 556-0011",
  "gn": "산포멘 난바니혼바시점"
 },
 "三豊麺 谷町": {
  "r": 4.0,
  "c": 49,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=963349813921305717&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p37.webp",
  "n": "산포멘 타니마치",
  "a": "3-chōme-2-6 Tanimachi, Chuo Ward, Osaka, 540-0012",
  "gn": "三豊麺 谷町店"
 },
 "かつくら 京都ポルタ": {
  "r": 4.4,
  "c": 1370,
  "pl": "가격대 보통",
  "m": "https://maps.google.com/?cid=2658070174394966790&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p38.webp",
  "n": "かつくら 京都ポルタ",
  "a": "〒600-8216 Kyoto, Shimogyo Ward, Higashishiokōjichō, ９０１ 京都ポルタ 11F",
  "gn": "돈카츠 가츠쿠라 교토포르타점"
 },
 "さち福や JO-TERRACE OSAKA": {
  "r": 3.5,
  "c": 244,
  "pl": "가격대 낮음",
  "m": "https://maps.google.com/?cid=9404728981361400552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p39.webp",
  "n": "さち福や JO-TERRACE OSAKA",
  "a": "3-chōme-1-101区画 Ōsakajō, Chuo Ward, Osaka, 540-0002",
  "gn": "Sachifukuya JO-TERRACE OSAKA"
 },
 "ZARA 心斎橋筋店": {
  "r": 3.8,
  "c": 970,
  "m": "https://maps.google.com/?cid=5023908042118997794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p40.webp",
  "n": "ZARA 신사이바시 · 신사이바시스지",
  "a": "2-chōme-3-23 Shinsaibashisuji, Chuo Ward, Osaka, 542-0085",
  "gn": "Zara"
 },
 "ちいかわランド 心斎橋PARCO": {
  "r": 3.9,
  "c": 261,
  "m": "https://maps.google.com/?cid=11289912436164517478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p41.webp",
  "n": "치이카와 랜드 心斎橋PARCO",
  "a": "〒542-0085 Osaka, Chuo Ward, Shinsaibashisuji, 1-chōme−8−８ 心斎橋パルコ 6F",
  "gn": "치이카와랜드 파르코 신사이바시점"
 },
 "清水寺": {
  "r": 4.6,
  "c": 76141,
  "m": "https://maps.google.com/?cid=7111013964196361402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p42.webp",
  "n": "청수사 (清水寺)",
  "a": "1-chōme-294 Kiyomizu, Higashiyama Ward, Kyoto, 605-0862",
  "gn": "기요미즈데라"
 },
 "東寺 京都": {
  "r": 4.5,
  "c": 20765,
  "m": "https://maps.google.com/?cid=15271193799445412112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p43.webp",
  "n": "東寺 (도지)",
  "a": "1 Kujōchō, Minami Ward, Kyoto, 601-8473",
  "gn": "도지(교왕호국사)"
 },
 "大阪城天守閣": {
  "r": 4.5,
  "c": 6017,
  "m": "https://maps.google.com/?cid=4831865609044200129&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p44.webp",
  "n": "오사카성 천수각·공원",
  "a": "1-1 Ōsakajō, Chuo Ward, Osaka, 540-0002",
  "gn": "오사카성 천수각"
 },
 "サントリー 山崎蒸溜所": {
  "r": 4.5,
  "c": 1652,
  "m": "https://maps.google.com/?cid=11670717660837342493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p45.webp",
  "n": "산토리 야마자키 위스키관",
  "a": "5-chōme-2-1 Yamazaki, Shimamoto, Mishima District, Osaka 618-0001",
  "gn": "산토리 야마자키 증류소"
 },
 "アサヒビールミュージアム 吹田": {
  "r": 4.6,
  "c": 1244,
  "m": "https://maps.google.com/?cid=1343710205142062162&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p46.webp",
  "n": "아사히 맥주 뮤지엄",
  "a": "1-45 Nishinoshōchō, Suita, Osaka 564-0071",
  "gn": "아사히맥주 뮤지엄 스이타 공장"
 },
 "メリケンパーク 神戸": {
  "r": 4.3,
  "c": 12431,
  "m": "https://maps.google.com/?cid=9515080856934503895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p47.webp",
  "n": "메리켄파크 · 구거류지",
  "a": "2-2 Hatobachō, Chuo Ward, Kobe, Hyogo 650-0042",
  "gn": "메리켄 파크"
 },
 "京都 梅小路 花伝抄": {
  "r": 4.3,
  "c": 1082,
  "m": "https://maps.google.com/?cid=15076599074815837317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p48.webp",
  "n": "교토 우메코지 카덴쇼",
  "a": "41-10 Sujakuuchihatachō, Shimogyo Ward, Kyoto, 600-8843",
  "gn": "교토 우메코지 카덴쇼"
 },
 "ホテル阪急グランレスピア 大阪": {
  "r": 4.1,
  "c": 517,
  "m": "https://maps.google.com/?cid=14606643419894988792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  "p": "img/p49.webp",
  "n": "호텔 한큐 그랑 레스피아 오사카",
  "a": "〒530-0011 Osaka, Kita Ward, Ōfukachō, ５番５４ グラングリーン大阪 南館",
  "gn": "한큐 그란 레스파이어 오사카"
 }
};
