/* 월드콘텍 공통 데이터·도구 (홈페이지와 관리자 화면이 함께 씀) — 3판: 케이토목식 분류 페이지 구조 */
const WC=(()=>{
const TREE={"cats":[{"id":"c1","name":"철근콘크리트","groups":[{"id":"g1","name":"암거"},{"id":"g2","name":"플륨관/수로관"},{"id":"g3","name":"플륨관/수로관뚜껑"},{"id":"g4","name":"측구수로관"},{"id":"g5","name":"사각수로관"},{"id":"g6","name":"원심력사각수로관"},{"id":"g7","name":"흄관/VR관/레진관"},{"id":"g8","name":"PC방호벽(중앙분리)"},{"id":"g9","name":"PHC파일(고강도파일)"},{"id":"g10","name":"PC판넬옹벽"}]},{"id":"c2","name":"콘크리트","groups":[{"id":"g11","name":"맨홀(전기,통신,상하수도)"},{"id":"g12","name":"인터로킹(보도블럭)"},{"id":"g13","name":"점토블럭"},{"id":"g14","name":"식생축조블록"},{"id":"g15","name":"보강토옹벽블록"},{"id":"g16","name":"콘크리트경계석"},{"id":"g17","name":"호안블록"},{"id":"g18","name":"잔디블록"},{"id":"g19","name":"담장블록"},{"id":"g20","name":"콘크리트기초"},{"id":"g21","name":"수목보호틀(인조석)"},{"id":"g22","name":"빗물받이블록"},{"id":"g23","name":"PC트렌치"},{"id":"g24","name":"중력식옹벽블록"},{"id":"g25","name":"콘크리트주차블록"}]},{"id":"c3","name":"스틸","groups":[{"id":"g26","name":"주철뚜껑"},{"id":"g27","name":"무소음트렌치"},{"id":"g28","name":"그레이팅"},{"id":"g29","name":"중하중그레이팅"},{"id":"g30","name":"디자인그레이팅"},{"id":"g31","name":"SUS/AL그레이팅"},{"id":"g32","name":"파형강관"},{"id":"g33","name":"기타 스틸제품"},{"id":"g34","name":"도로안전용품"}]},{"id":"c4","name":"석재","groups":[{"id":"g35","name":"화강경계석"},{"id":"g36","name":"기타화강제품"},{"id":"g37","name":"화산석(현무암)"},{"id":"g38","name":"돌망태(개비온)"}]},{"id":"c5","name":"PE·PVC","groups":[{"id":"g39","name":"PE이중벽관(1,2,3종,KS)"},{"id":"g40","name":"PE다중벽관"},{"id":"g41","name":"고강성PVC이중벽관"},{"id":"g42","name":"PE 기타제품"},{"id":"g43","name":"THP관"},{"id":"g44","name":"PVC관"},{"id":"g45","name":"HIVP/HIVG관"},{"id":"g46","name":"HDPE관"},{"id":"g47","name":"분기구"},{"id":"g48","name":"그레이팅덮개"},{"id":"g49","name":"도로안전"},{"id":"g50","name":"기타"}]}],"prods":[["p1","c1","g1","1련 암거"],["p2","c1","g1","2련 암거"],["p3","c1","g1","상하분리 1련 암거"],["p4","c1","g1","상하분리 2련 암거"],["p5","c1","g1","개거"],["p6","c1","g2","U형플륨관(벤치1종)"],["p7","c1","g2","벤치플륨관(벤치2종)"],["p8","c1","g2","수로관(벤치3종)"],["p9","c1","g2","환경수로관"],["p10","c1","g2","개거수로관"],["p11","c1","g2","보강수로관(무개생태)"],["p12","c1","g2","생태탈출로"],["p13","c1","g2","건널목수로관(1종)"],["p14","c1","g2","건널목수로관(2종)"],["p15","c1","g2","플륨관/수로관집게"],["p16","c1","g3","플륨관/수로관뚜껑"],["p17","c1","g4","측구수로관A형(앵글미부착)"],["p18","c1","g4","측구수로관B형(앵글부착)"],["p19","c1","g4","측구수로관AN형(앵글부착)"],["p20","c1","g4","측구수로관Z형(앵글부착)"],["p21","c1","g4","측구수로관유공(앵글부착)"],["p22","c1","g4","침투측구수로관(앵글부착)"],["p23","c1","g5","원형사각수로관(RDG형)"],["p24","c1","g5","돌무늬원형사각수로관NS-02"],["p25","c1","g5","돌무늬원형사각수로관NS-03"],["p26","c1","g5","NS용집수정(사각수로관용)"],["p27","c1","g5","사각수로관(AN형)"],["p28","c1","g5","사각수로관(BN형)"],["p29","c1","g5","사각수로관(CN형)"],["p30","c1","g5","사각수로관(DN형)"],["p31","c1","g5","사각수로관(무공)"],["p32","c1","g6","원심력사각수로관(무개)"],["p33","c1","g6","원심력사각수로관(유개)"],["p34","c1","g7","흄관(B형)"],["p35","c1","g7","흄관(A형)"],["p36","c1","g7","유공흄관"],["p37","c1","g7","접속흄관(B형)"],["p38","c1","g7","VR관(흄관대용)"],["p39","c1","g7","레진관"],["p40","c1","g8","PC방호벽(중앙분리)"],["p41","c1","g9","PHC파일A종(고강도파일)"],["p42","c1","g10","PC판넬옹벽"],["p43","c2","g11","사각맨홀(집수정)"],["p44","c2","g11","사각노바시(사각인상맨홀)"],["p45","c2","g11","원형맨홀"],["p46","c2","g11","원형노바시(원형인상맨홀)"],["p47","c2","g11","침투집수정"],["p48","c2","g11","전기맨홀"],["p49","c2","g11","통신맨홀"],["p50","c2","g11","조립식원형맨홀(상부.연직.하부구체)"],["p51","c2","g11","조립식사각맨홀(상부.연직.하부구체)"],["p52","c2","g11","PE사다리"],["p53","c2","g12","인터로킹U형블럭"],["p54","c2","g12","인터로킹I2형블럭"],["p55","c2","g12","인조화강블록(투수)"],["p56","c2","g12","인조화강블록(불투수)"],["p57","c2","g12","다칼라블랜딩블록(투수)"],["p58","c2","g12","다칼라블랜딩블록(불투수)"],["p59","c2","g12","장애인사각블럭(점자블럭)"],["p60","c2","g12","규사"],["p61","c2","g13","점토블럭"],["p62","c2","g13","계단마감재"],["p63","c2","g13","조경경계블록"],["p64","c2","g14","축조블록(곡선형)"],["p65","c2","g14","축조블록(평면형)"],["p66","c2","g14","축조블록집게"],["p67","c2","g15","보강토블록(줄무늬)"],["p68","c2","g15","보강토블록(민무늬)"],["p69","c2","g15","보강토블록(혼합무늬)"],["p70","c2","g15","보강토마감형"],["p71","c2","g15","조립식옹벽블록"],["p72","c2","g15","그리드"],["p73","c2","g15","보강토집게"],["p74","c2","g16","콘크리트경계석"],["p75","c2","g16","고강도콘크리트경계석"],["p76","c2","g16","녹지경계블록"],["p77","c2","g16","인조화강경계석"],["p78","c2","g16","경계석집게"],["p79","c2","g17","호안블록(저류용)"],["p80","c2","g17","호안블록(식생용)"],["p81","c2","g18","잔디블록"],["p82","c2","g18","원형잔디블록"],["p83","c2","g18","조경잔디블록"],["p84","c2","g18","라인잔디블록"],["p85","c2","g19","디자인블록(큐블록)"],["p86","c2","g19","콘크리트벽돌"],["p87","c2","g19","속빈콘크리트블록"],["p88","c2","g20","가로등기초"],["p89","c2","g20","휀스기초"],["p90","c2","g21","수목보호틀(인조석)"],["p91","c2","g22","빗물받이블록"],["p92","c2","g23","PC트렌치"],["p93","c2","g24","중력식옹벽블록"],["p94","c2","g25","콘크리트주차블록"],["p95","c3","g26","주철뚜껑(우수/오수/전기/통신)"],["p96","c3","g26","사각주철(수로용/닥타일)"],["p97","c3","g26","주철우수통"],["p98","c3","g26","조화(디자인)맨홀뚜껑"],["p99","c3","g26","각종주철(칼라.정화조.제수변)"],["p100","c3","g27","무소음트렌치"],["p101","c3","g27","삼각트렌치"],["p102","c3","g27","알루미늄트렌치"],["p103","c3","g28","그레이팅수로용"],["p104","c3","g28","그레이팅맨홀(집수정)용"],["p105","c3","g28","플륨관용(날개형U-TYPE)"],["p106","c3","g28","톱니바그레이팅(세레트바)"],["p107","c3","g28","안전그레이팅"],["p108","c3","g28","악취차단오물망그레이팅"],["p109","c3","g28","EX메탈망그레이팅"],["p110","c3","g28","스틸타공그레이팅"],["p111","c3","g29","중하중그레이팅수로용"],["p112","c3","g29","중하중그레이팅맨홀(집수정)용"],["p113","c3","g29","안전중하중그레이팅수로용"],["p114","c3","g29","안전중하중그레이팅맨홀(집수정)용"],["p115","c3","g30","디자인그레이팅수로용"],["p116","c3","g30","디자인그레이팅맨홀(집수정)용"],["p117","c3","g30","원형디자인"],["p118","c3","g30","칼라맨홀뚜껑"],["p119","c3","g30","수목보호판"],["p120","c3","g31","SUS그레이팅"],["p121","c3","g31","SUS그레이팅(타공)"],["p122","c3","g31","알루미늄그레이팅"],["p123","c3","g32","파형강관"],["p124","c3","g32","파형강관(유공관)"],["p125","c3","g32","파형강관(내면피복)"],["p126","c3","g32","파형강관(내면피복)유공관"],["p127","c3","g32","파형강관(양면피복)"],["p128","c3","g32","파형강관(양면피복)유공관"],["p129","c3","g33","체크무늬철판"],["p130","c3","g33","EX메탈거름망"],["p131","c3","g33","와이어메쉬"],["p132","c3","g33","앵글(직선앵글)"],["p133","c3","g33","고정클립"],["p134","c3","g34","스텐바리케이드"],["p135","c3","g34","스텐볼라드"],["p136","c3","g34","낙엽방지덮개"],["p137","c4","g35","화강경계도로"],["p138","c4","g35","화강경계경사"],["p139","c4","g35","화강경계낮춤"],["p140","c4","g35","경계석집게"],["p141","c4","g36","험프석"],["p142","c4","g36","볼라드"],["p143","c4","g36","계단석"],["p144","c4","g36","판석"],["p145","c4","g36","사구석/소포석"],["p146","c4","g36","사비석"],["p147","c4","g36","배수(빗물받이)경계석"],["p148","c4","g36","수목보호틀(화강석)"],["p149","c4","g37","현무암경계석"],["p150","c4","g37","현무암구들장"],["p151","c4","g37","현무암이맛돌"],["p152","c4","g37","현무암판석"],["p153","c4","g37","현무암디딤석"],["p154","c4","g37","현무암벽돌"],["p155","c4","g37","현무암사고석"],["p156","c4","g37","현무암담장석"],["p157","c4","g38","돌망태(개비온)"],["p158","c5","g39","PE이중벽관1종"],["p159","c5","g39","PE이중벽관2종"],["p160","c5","g39","PE이중벽관3종"],["p161","c5","g39","PE이중벽관(KS)"],["p162","c5","g39","PE이중벽관1종(유공관)"],["p163","c5","g39","PE이중벽관2종(유공관)"],["p164","c5","g39","PE이중벽관3종(유공관)"],["p165","c5","g39","PE이경소켓"],["p166","c5","g40","PE다중벽관"],["p167","c5","g40","PE다중벽관(KS)"],["p168","c5","g40","PE다중벽관(유공관)"],["p169","c5","g41","고강성PVC이중벽관"],["p170","c5","g41","고강성PVC이경소켓"],["p171","c5","g42","PE배수로"],["p172","c5","g42","PE빗물받이"],["p173","c5","g42","PE오수받이"],["p174","c5","g42","PE홈통받이"],["p175","c5","g43","THP주름관"],["p176","c5","g43","THP유공관"],["p177","c5","g44","PVC관VN(구VG1)"],["p178","c5","g44","PVC관VN(구VG2)"],["p179","c5","g44","PVC소형맨홀"],["p180","c5","g44","PVC오수받이"],["p181","c5","g44","PVC배수관이경소켓"],["p182","c5","g45","HIVP내충격용수도관"],["p183","c5","g45","HIVG1직관"],["p184","c5","g45","HIVG1편수칼라관"],["p185","c5","g45","HIVG2직관"],["p186","c5","g45","HIVG2편수칼라관"],["p187","c5","g45","HIVP내충격용수도관이경소켓"],["p188","c5","g45","HIVG하수관이경소켓"],["p189","c5","g46","HDPE이중벽관(직관)"],["p190","c5","g46","HDPE이중벽관(유공관)"],["p191","c5","g47","PE이중벽관분기구"],["p192","c5","g47","PVC이중벽관분기구"],["p193","c5","g47","PVC관(VN)분기구"],["p194","c5","g47","흄관분기구"],["p195","c5","g47","맨홀분기구"],["p196","c5","g47","분기구밀봉캡"],["p197","c5","g48","그레이팅덮개"],["p198","c5","g48","PE망"],["p199","c5","g49","카스토퍼"],["p200","c5","g49","과속방지턱"],["p201","c5","g49","우레탄볼라드"],["p202","c5","g50","플라스틱그레이팅"],["p203","c5","g50","몰탈용고무시트"],["p204","c5","g50","PE사다리"],["p205","c5","g50","PE전원박스"],["p206","c5","g50","부직포"],["p207","c5","g50","야자매트"]],"main":["p6","p7","p8","p43","p45","p50","p95","p103"],"img":{"p12":"img/p12.webp?v=2","p166":"img/p166.webp?v=2","p198":"img/p198.webp?v=2","p137":"img/p137.webp?v=2","p156":"img/p156.webp?v=2","p176":"img/p176.webp?v=2","p122":"img/p122.webp?v=2","p94":"img/p94.webp?v=2","p93":"img/p93.webp?v=2","p149":"img/p149.webp?v=2","p74":"img/p74.webp?v=2","p197":"img/p197.webp?v=2","p70":"img/p70.webp?v=2","p203":"img/p203.webp?v=2","p184":"img/p184.webp?v=2","p163":"img/p163.webp?v=2","p20":"img/p20.webp?v=2","p96":"img/p96.webp?v=2","p192":"img/p192.webp?v=2","p105":"img/p105.webp?v=2","p183":"img/p183.webp?v=2","p85":"img/p85.webp?v=2","p114":"img/p114.webp?v=2","p169":"img/p169.webp?v=2","p162":"img/p162.webp?v=2","p177":"img/p177.webp?v=2","p17":"img/p17.webp?v=2","p144":"img/p144.webp?v=2","p77":"img/p77.webp?v=2","p2":"img/p2.webp?v=2","p10":"img/p10.webp?v=2","p111":"img/p111.webp?v=2","p205":"img/p205.webp?v=2","p92":"img/p92.webp?v=2","p127":"img/p127.webp?v=2","p98":"img/p98.webp?v=2","p13":"img/p13.webp?v=2","p133":"img/p133.webp?v=2","p27":"img/p27.webp?v=2","p73":"img/p73.webp?v=2","p130":"img/p130.webp?v=2","p26":"img/p26.webp?v=2","p64":"img/p64.webp?v=2","p168":"img/p168.webp?v=2","p103":"img/p103.webp?v=2","p30":"img/p30.webp?v=2","p170":"img/p170.webp?v=2","p123":"img/p123.webp?v=2","p171":"img/p171.webp?v=2","p143":"img/p143.webp?v=2","p78":"img/p78.webp?v=2","p140":"img/p140.webp?v=2","p124":"img/p124.webp?v=2","p53":"img/p53.webp?v=2","p83":"img/p83.webp?v=2","p201":"img/p201.webp?v=2","p110":"img/p110.webp?v=2","p199":"img/p199.webp?v=2","p3":"img/p3.webp?v=2","p152":"img/p152.webp?v=2","p206":"img/p206.webp?v=2","p145":"img/p145.webp?v=2","p121":"img/p121.webp?v=2","p159":"img/p159.webp?v=2","p189":"img/p189.webp?v=2","p112":"img/p112.webp?v=2","p35":"img/p35.webp?v=2","p43":"img/p43.webp?v=2","p34":"img/p34.webp?v=2","p1":"img/p1.webp?v=2","p62":"img/p62.webp?v=2","p139":"img/p139.webp?v=2","p172":"img/p172.webp?v=2","p141":"img/p141.webp?v=2","p99":"img/p99.webp?v=2","p188":"img/p188.webp?v=2","p38":"img/p38.webp?v=2","p56":"img/p56.webp?v=2","p28":"img/p28.webp?v=2","p57":"img/p57.webp?v=2","p14":"img/p14.webp?v=2","p125":"img/p125.webp?v=2","p41":"img/p41.webp?v=2","p51":"img/p51.webp?v=2","p193":"img/p193.webp?v=2","p207":"img/p207.webp?v=2","p71":"img/p71.webp?v=2","p116":"img/p116.webp?v=3","p187":"img/p187.webp?v=2","p65":"img/p65.webp?v=2","p19":"img/p19.webp?v=2","p126":"img/p126.webp?v=2","p48":"img/p48.webp?v=2","p160":"img/p160.webp?v=2","p180":"img/p180.webp?v=2","p173":"img/p173.webp?v=2","p148":"img/p148.webp?v=2","p46":"img/p46.webp?v=2","p75":"img/p75.webp?v=2","p61":"img/p61.webp?v=2","p16":"img/p16.webp?v=2","p44":"img/p44.webp?v=2","p191":"img/p191.webp?v=2","p178":"img/p178.webp?v=2","p81":"img/p81.webp?v=2","p175":"img/p175.webp?v=2","p185":"img/p185.webp?v=2","p9":"img/p9.webp?v=2","p202":"img/p202.webp?v=2","p182":"img/p182.webp?v=2","p154":"img/p154.webp?v=2","p47":"img/p47.webp?v=2","p95":"img/p95.webp?v=2","p90":"img/p90.webp?v=2","p29":"img/p29.webp?v=2","p82":"img/p82.webp?v=2","p155":"img/p155.webp?v=2","p55":"img/p55.webp?v=2","p32":"img/p32.webp?v=2","p52":"img/p52.webp?v=2","p204":"img/p204.webp?v=2","p190":"img/p190.webp?v=2","p11":"img/p11.webp?v=2","p128":"img/p128.webp?v=2","p86":"img/p86.webp?v=2","p88":"img/p88.webp?v=2","p150":"img/p150.webp?v=2","p84":"img/p84.webp?v=2","p194":"img/p194.webp?v=2","p37":"img/p37.webp?v=2","p179":"img/p179.webp?v=2","p120":"img/p120.webp?v=2","p7":"img/p7.webp?v=2","p89":"img/p89.webp?v=2","p60":"img/p60.webp?v=2","p80":"img/p80.webp?v=2","p21":"img/p21.webp?v=2","p108":"img/p108.webp?v=2","p186":"img/p186.webp?v=2","p91":"img/p91.webp?v=2","p100":"img/p100.webp?v=2","p58":"img/p58.webp?v=2","p49":"img/p49.webp?v=2","p132":"img/p132.webp?v=2","p174":"img/p174.webp?v=2","p33":"img/p33.webp?v=2","p15":"img/p15.webp?v=2","p79":"img/p79.webp?v=2","p63":"img/p63.webp?v=2","p142":"img/p142.webp?v=2","p102":"img/p102.webp?v=2","p147":"img/p147.webp?v=2","p4":"img/p4.webp?v=2","p69":"img/p69.webp?v=2","p18":"img/p18.webp?v=2","p40":"img/p40.webp?v=2","p5":"img/p5.webp?v=2","p45":"img/p45.webp?v=2","p67":"img/p67.webp?v=2","p104":"img/p104.webp?v=2","p196":"img/p196.webp?v=2","p24":"img/p24.webp?v=2","p97":"img/p97.webp?v=2","p54":"img/p54.webp?v=2","p146":"img/p146.webp?v=2","p107":"img/p107.webp?v=2","p59":"img/p59.webp?v=2","p138":"img/p138.webp?v=2","p76":"img/p76.webp?v=2","p36":"img/p36.webp?v=2","p101":"img/p101.webp?v=2","p153":"img/p153.webp?v=2","p39":"img/p39.webp?v=2","p8":"img/p8.webp?v=2","p23":"img/p23.webp?v=2","p115":"img/p115.webp?v=3","p87":"img/p87.webp?v=2","p200":"img/p200.webp?v=2","p68":"img/p68.webp?v=2","p158":"img/p158.webp?v=2","p181":"img/p181.webp?v=2","p161":"img/p161.webp?v=2","p113":"img/p113.webp?v=2","p72":"img/p72.webp?v=2","p165":"img/p165.webp?v=2","p22":"img/p22.webp?v=2","p50":"img/p50.webp?v=2","p151":"img/p151.webp?v=2","p109":"img/p109.webp?v=2","p6":"img/p6.webp?v=2","p42":"img/p42.webp?v=2","p157":"img/p157.webp?v=2","p164":"img/p164.webp?v=2","p25":"img/p25.webp?v=2","p118":"img/p118.webp?v=3","p117":"img/p117.webp?v=3","p66":"img/p66.webp?v=3","p129":"img/p129.webp?v=3","p106":"img/p106.webp?v=3","p119":"img/p119.webp?v=3","p136":"img/p136.webp?v=3","p135":"img/p135.webp?v=3","p134":"img/p134.webp?v=3","p131":"img/p131.webp?v=3","p167":"img/p167.webp?v=3","p31":"img/p31.webp?v=3","p195":"img/p195.webp?v=3"}};

/* 사이트 설정 기본값 — 관리자 '사이트 설정'에서 바꿈 */
const DEF_SET={
 company:'월드콘텍',ceo:'장형일',bizno:'888-09-02212',
 addr:'(31529) 충청남도 아산시 배미로 69-6 (배미동)',
 tel:'041-549-7884',fax:'041-549-7886',mobile:'010-9900-7912',email:'jang5442375@naver.com',hours:'',
 notifyEmail:true,notifySms:false,smsButton:false,heroImg:'',
 guideLabel:'주문·견적안내',
 certs:'콘크리트맨홀블록|2025.03.31 ~ 2027.01.02\n철근콘크리트벤치플룸관|2025.01.03 ~ 2027.01.02\n철근콘크리트용배수로관|2025.07.17 ~ 2027.07.16'
};

const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const has=v=>v!=null&&String(v).trim()!=='';
const num=v=>{const s=String(v??'').replace(/,/g,'').trim();if(!/^\d+(\.\d+)?$/.test(s))return 0;const n=+s;return n>0?n:0};
const won=v=>num(v)?num(v).toLocaleString('ko-KR')+'원':esc(v);
const okUrl=u=>/^https:\/\//i.test(String(u||'').trim());

/* ── 단가표 열 ── */
const MONEY=new Set(['price','freight','install','sgp','pallet']);
const isMoney=c=>MONEY.has(c.k)||/원|단가/.test(c.label||'');
const fmtCell=(c,v)=>{if(!has(v))return '';if(c.k==='spec'||c.k==='name'||c.k==='unit'||c.k==='memo'||c.k==='color')return esc(v);if(isMoney(c)&&num(v))return num(v).toLocaleString('ko-KR');return num(v)?num(v).toLocaleString('ko-KR'):esc(v)};
const C_=(k,label,note='')=>({k,label,note});
function preset(n){
 const base=(spec,specNote='',u='본',w='중량(kg)')=>[C_('name','품명'),C_('spec',spec,specNote),C_('unit','단위'),C_('weight',w),C_('price','도매단가(VAT별도)')];
 const lf=(u,ton='25톤',fee='30만원')=>[C_('load',`상차수량(${u}/${ton})`),C_('freight',`운반비예상(${u}/${fee}/${ton})`)];
 const memo=C_('memo','상세설명');
 if(/뚜껑/.test(n)&&/플륨|수로/.test(n))return [...base('규격(외경 폭X길이X두께)'),...lf('개'),C_('pallet','파레트(원/개)','회수시 환불'),memo];
 if(/주철|맨홀뚜껑|각종주철|원형디자인|칼라맨홀|수목보호판/.test(n))return [...base('규격','외경기준'),memo];
 if(/그레이팅|트렌치|사각주철/.test(n))return [...base('규격(폭X길이X높이)'),C_('c1','직선앵글(원/M)','직선앵글 미포함'),memo];
 if(/암거|^개거$/.test(n))return [...base('규격(폭X높이X길이_상하두께X벽체두께)','내경기준'),...lf('본'),C_('install','설치비예상(원/M)','기본 50M, 장비 포함, 기초공사 별도')];
 if(/측구|플륨|수로관|생태|건널목/.test(n))return [...base('규격(폭X깊이X길이X두께)','내경기준'),...lf('본'),C_('sg','S/G규격'),C_('sgp','S/G단가(뚜껑)')];
 if(/흄관|VR관|레진관/.test(n))return [...base('규격(내경X길이X두께)','내경기준'),...lf('본')];
 if(/맨홀|노바시|집수정/.test(n))return [...base('규격(내경X높이X두께)','내경기준'),...lf('조'),memo];
 if(/^(PE|PVC|HDPE|THP|HIV|고강성)/.test(n))return [...base('규격(내경X길이)','내경기준'),...lf('본','5톤','20만원'),memo];
 if(/파형강관/.test(n))return [...base('규격(내경X길이)','내경기준'),memo];
 if(/인터로킹|블럭|화강블록|블랜딩|점토|잔디블록|규사/.test(n))return [...base('규격(가로X세로X두께)','',undefined,'중량(kg/m2)'),...lf('m2'),memo];
 if(/경계/.test(n))return [...base('규격(윗면X밑면X높이)'),...lf('개'),memo];
 if(/보강토|축조|옹벽블록|중력식/.test(n))return [...base('규격(폭X높이X길이)'),...lf('개'),C_('install','설치비예상(원/m2)'),C_('pallet','파레트(원/개)','회수시 환불'),memo];
 return [...base('규격'),...lf('개'),memo];
}
const PRESETS=[['암거','1련 암거'],['수로관·플륨관','U형플륨관(벤치1종)'],['플륨관 뚜껑','플륨관/수로관뚜껑'],['흄관','흄관(B형)'],['맨홀·집수정','원형맨홀'],['PE·PVC관','PE이중벽관1종'],['그레이팅·트렌치','그레이팅수로용'],['주철뚜껑','주철뚜껑(우수/오수/전기/통신)'],['보도블럭·잔디블록','인터로킹U형블럭'],['경계석','콘크리트경계석'],['보강토·옹벽블록','보강토블록(줄무늬)'],['기본','기타']];

/* 이름으로 대표 그림 고르기 (사진이 없을 때) */
function kindOf(n){
 const t=[[/유개/,'boxlid'],[/뚜껑|맨홀뚜껑|원형디자인|수목보호판|주철우수통|각종주철|칼라맨홀/,'cover'],[/측구/,'lgutter'],
  [/그레이팅|트렌치|사각주철|철판|메탈|메쉬|PE망|앵글|클립/,'grating'],
  [/사각수로관|원심력사각|원형사각|NS용|암거|개거$|사각맨홀|사각노바시|집수정|전기맨홀|통신맨홀/,'box'],
  [/벤치|U형플륨|플륨관용/,'bench'],[/플륨|수로관|생태|건널목/,'flume'],
  [/경계|험프|계단석|사구석|사비석|이맛돌|사고석|방호벽|주차블록|카스토퍼|과속방지|바리케이드/,'curb'],
  [/원형맨홀|원형노바시|조립식원형|가로등기초|휀스기초|볼라드|소형맨홀|빗물받이(?!블록)|오수받이|홈통받이/,'manhole'],
  [/관|소켓|분기구|밀봉캡|파일/,'pipe'],[/인터로킹|블럭|화강블록|블랜딩|점토|판석|구들장|규사|디딤석|계단마감|매트|부직포|시트/,'paver'],
  [/보강토|축조|옹벽|호안|담장|벽돌|블록|돌망태|그리드|집게/,'blocks']];
 for(const [r,k] of t)if(r.test(n))return k;return 'box';
}
const blankItem=(o={})=>({id:'',cat:'',grp:'',name:'',kind:'box',main:false,summary:'',thumb:'',cols:preset(''),rows:[],related:[],similar:[],
 info:{use:'',material:'',place:'',method:''},detail:'',note:'',photos:[],draws:[],site:[],drawing:'',priceRef:'',...o});
function defaults(){
 const SP=window.WC_SPECS||{};
 const items=TREE.prods.map(([id,cat,grp,name])=>blankItem({id,cat,grp,name,kind:kindOf(name),main:TREE.main.includes(id),cols:SP[id]?structuredClone(SP[id].cols):preset(name),rows:SP[id]?structuredClone(SP[id].rows):[],thumb:(TREE.img||{})[id]||''}));
 return {cats:structuredClone(TREE.cats),items};
}
const newId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* 저장 (시안: 이 브라우저의 localStorage, 사진은 IndexedDB) */
let warn=m=>console.warn(m);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){warn('브라우저 저장 공간이 부족해 저장하지 못했습니다.');return false}}};
/* 규격표 데이터(specs.js): 이 브라우저에 저장된 제품 중 규격 행이 비어 있는 제품만 채움 */
const loadData=()=>{const d=store.get('wc3-data',null);if(!d)return defaults();const im=TREE.img||{},SP=window.WC_SPECS||{};
 d.items.forEach(it=>{if(!it._noimg&&im[it.id]&&(!it.thumb||isFile(it.thumb)))it.thumb=im[it.id];
  if(SP[it.id]&&!(it.rows||[]).length){it.cols=structuredClone(SP[it.id].cols);it.rows=structuredClone(SP[it.id].rows)}});return d};
const saveData=d=>store.set('wc3-data',d);
const loadSet=()=>{const s={...DEF_SET,...store.get('wc2-set',{})};if(s.tel==='041-549-7886'&&s.fax!=='041-549-7886'){s.tel=DEF_SET.tel;s.fax=DEF_SET.fax}return s};
const saveSet=s=>store.set('wc2-set',s);
const loadInq=()=>store.get('wc3-inq',[]);
const saveInq=l=>store.set('wc3-inq',l);
const addInq=q=>{const l=loadInq();l.unshift({id:'q'+Date.now().toString(36),at:new Date().toLocaleString('ko-KR'),done:false,...q});saveInq(l)};

/* 사진 저장소 (IndexedDB) — 참조는 'idb:아이디', 사이트에 포함된 파일은 파일 이름 */
const cache=new Map();let dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('wc-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
const tx=(mode,fn)=>db().then(d=>new Promise((res,rej)=>{const t=d.transaction('img',mode),s=t.objectStore('img'),r=fn(s);t.oncomplete=()=>res(r?.result);t.onerror=()=>rej(t.error)}));
async function putImg(dataUrl){const id=newId('i');await tx('readwrite',s=>s.put(dataUrl,id));cache.set('idb:'+id,dataUrl);return 'idb:'+id}
async function getImg(ref){if(cache.has(ref))return cache.get(ref);try{const v=await tx('readonly',s=>s.get(ref.slice(4)));if(v)cache.set(ref,v);return v||''}catch(e){return ''}}
function delImg(ref){if(typeof ref==='string'&&ref.startsWith('idb:')){cache.delete(ref);tx('readwrite',s=>s.delete(ref.slice(4))).catch(()=>{})}}
const isFile=r=>typeof r==='string'&&/^[\w\-./]+\.(webp|jpe?g|png|gif)(\?v=\d+)?$/i.test(r)&&!r.includes('..');
const isRef=r=>isFile(r)||(typeof r==='string'&&/^idb:[\w]+$/.test(r));
const pic=(ref,alt,cls='')=>!isRef(ref)?'':isFile(ref)?`<img src="${esc(ref)}" alt="${esc(alt)}" class="${cls}" loading="lazy">`:`<img data-ref="${esc(ref)}" alt="${esc(alt)}" class="${cls}" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">`;
function hydrate(root=document){root.querySelectorAll('img[data-ref]').forEach(async im=>{const r=im.dataset.ref;im.removeAttribute('data-ref');const v=await getImg(r);if(v&&/^data:image\//.test(v))im.src=v})}

/* 제품 그림 (사진이 없을 때) */
const sh=['#dde1e5','#c3c9cf','#a7afb7'];
const pts=a=>a.map(p=>p.join(',')).join(' ');
function ext(ps,dx,dy){
 let s=`<polygon points="${pts(ps.map(([x,y])=>[x+dx,y+dy]))}" fill="${sh[2]}"/>`;
 ps.forEach((p,i)=>{const q=ps[(i+1)%ps.length];const hz=Math.abs(q[1]-p[1])<Math.abs(q[0]-p[0]);
  s+=`<polygon points="${pts([p,q,[q[0]+dx,q[1]+dy],[p[0]+dx,p[1]+dy]])}" fill="${hz?sh[0]:sh[2]}" stroke="#8a929a" stroke-width=".6" stroke-linejoin="round"/>`});
 return s+`<polygon points="${pts(ps)}" fill="${sh[1]}" stroke="#8a929a" stroke-width=".8" stroke-linejoin="round"/>`;
}
const cyl=(cx,y,rx,ry,h,inner)=>`<path d="M${cx-rx} ${y} v${h} a${rx} ${ry} 0 0 0 ${rx*2} 0 v${-h}" fill="${sh[1]}" stroke="#8a929a" stroke-width=".8"/><ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${sh[0]}" stroke="#8a929a" stroke-width=".8"/>`+(inner?`<ellipse cx="${cx}" cy="${y}" rx="${rx*inner}" ry="${ry*inner}" fill="#6d757e"/>`:'');
const ART={
 flume:()=>ext([[30,44],[52,44],[52,98],[108,98],[108,44],[130,44],[130,120],[30,120]],42,-26),
 bench:()=>ext([[30,44],[52,44],[64,98],[96,98],[108,44],[130,44],[130,120],[30,120]],42,-26),
 lgutter:()=>ext([[24,70],[44,70],[50,98],[132,98],[132,120],[24,120]],46,-24),
 box:()=>ext([[38,44],[122,44],[122,120],[38,120]],38,-24)+'<rect x="54" y="60" width="52" height="44" fill="#6d757e"/>',
 boxlid:()=>ext([[38,52],[122,52],[122,120],[38,120]],38,-24)+'<rect x="54" y="66" width="52" height="40" fill="#6d757e"/>'+ext([[34,40],[126,40],[126,52],[34,52]],38,-24),
 manhole:()=>cyl(100,104,46,14,20,0)+cyl(100,78,40,12,24,0)+cyl(100,52,40,12,24,.45)+cyl(100,40,22,7,10,0),
 pipe:()=>`<path d="M48 44 L150 30 L150 104 L48 118 Z" fill="${sh[1]}" stroke="#8a929a" stroke-width=".8"/><ellipse cx="150" cy="67" rx="18" ry="37" fill="${sh[2]}" stroke="#8a929a" stroke-width=".8"/><ellipse cx="48" cy="81" rx="18" ry="37" fill="${sh[0]}" stroke="#8a929a" stroke-width=".8"/><ellipse cx="48" cy="81" rx="12" ry="27" fill="#6d757e"/>`,
 blocks:()=>{let s='';[[0,0],[56,0],[28,-26]].forEach(([x,y])=>{s+=ext([[30+x,86+y],[80+x,86+y],[80+x,118+y],[30+x,118+y]],22,-14)});return s},
 curb:()=>ext([[26,72],[100,72],[110,82],[110,116],[26,116]],56,-26),
 paver:()=>{let s='';for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=22+c*24+r*10,y=50+r*15;s+=`<polygon points="${pts([[x,y],[x+22,y],[x+32,y+13],[x+10,y+13]])}" fill="${(r+c)%3?sh[1]:sh[0]}" stroke="#8a929a" stroke-width=".7"/>`}return s},
 grating:()=>{let s=`<polygon points="40,96 150,96 172,56 62,56" fill="#8c98a6" stroke="#5e6a77"/>`;for(let i=1;i<14;i++){const t=i/14;s+=`<line x1="${40+110*t}" y1="96" x2="${62+110*t}" y2="56" stroke="#4d5966" stroke-width="2"/>`}return s+`<polygon points="40,96 150,96 150,102 40,102" fill="#6d7884"/>`},
 cover:()=>{let s=`<ellipse cx="100" cy="80" rx="64" ry="30" fill="#55606c"/><ellipse cx="100" cy="74" rx="64" ry="30" fill="#7d8894" stroke="#4d5966"/><ellipse cx="100" cy="74" rx="48" ry="22" fill="none" stroke="#5a6571" stroke-width="2"/>`;for(let i=-3;i<=3;i++)s+=`<line x1="${100+i*12-14}" y1="60" x2="${100+i*12+14}" y2="88" stroke="#5a6571" stroke-width="2"/>`;return s}
};
const art=(k,label)=>`<svg viewBox="0 0 200 140" role="img" aria-label="${esc(label||'')} 그림"><rect width="200" height="140" style="fill:light-dark(#eef1f4,#14283b)"/>${(ART[k]||ART.box)()}</svg>`;
/* 사진 대체 텍스트: 용도(중분류)+제품명 */
const GN={};TREE.cats.forEach(c=>c.groups.forEach(g=>{GN[g.id]=g.name}));
const altOf=it=>{const g=GN[it.grp]||'',b=g.replace(/\(.*\)/,'');return (g&&!/기타/.test(g)&&!it.name.includes(b)?g+' ':'')+it.name+' 제품 사진'};
const thumb=it=>isRef(it.thumb)?pic(it.thumb,altOf(it)):isRef(it.photos?.[0])?pic(it.photos[0],altOf(it)):art(it.kind,it.name);
const KINDS=[['flume','U형 수로관'],['bench','벤치형 수로관'],['lgutter','측구'],['box','사각 구조물'],['boxlid','뚜껑형 수로관'],['manhole','원형 구조물'],['pipe','관'],['blocks','블록'],['curb','경계석'],['paver','포장재'],['grating','그레이팅'],['cover','주철 뚜껑']];

function shrink(file,max=1400){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const r=Math.min(1,max/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*r);cv.height=Math.round(im.height*r);const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',.84))};im.src=fr.result};fr.readAsDataURL(file)})}

/* 가격 '부터' */
const fromPrice=it=>{const v=(it.rows||[]).map(r=>num(r.price)).filter(Boolean);return v.length?Math.min(...v).toLocaleString('ko-KR')+'원':''};

return {TREE,DEF_SET,esc,has,num,won,okUrl,isMoney,fmtCell,preset,PRESETS,kindOf,blankItem,defaults,newId,store,loadData,saveData,loadSet,saveSet,loadInq,saveInq,addInq,
 putImg,getImg,delImg,isRef,isFile,pic,hydrate,art,ART,thumb,KINDS,shrink,fromPrice,onWarn:f=>{warn=f}};
})();
