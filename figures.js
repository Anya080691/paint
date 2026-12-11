(() => {
  'use strict';
  const themes = [["Зима і свята",[["snowflake","Сніжинка","сніг крига лід","radial"],["treefir","Ялинка","смерека хвоя дерево різдво","M50 3L71 31L62 31L81 55L69 55L94 82L58 82L58 98L42 98L42 82L6 82L31 55L19 55L38 31L29 31Z"],["snowman","Сніговик","сніг баба","M27 30Q27 16 38 12L38 3L62 3L62 12Q73 16 73 30Q73 39 66 45C83 49 92 61 92 74C92 90 74 97 50 97C26 97 8 90 8 74C8 61 17 49 34 45Q27 39 27 30Z M30 22L70 22 M43 29L44 29 M56 29L57 29 M45 36L60 35 M48 62L52 62 M48 75L52 75"],["gift","Подарунок","коробка бантик","M13 40L87 40L87 94L13 94Z M7 40L7 29L93 29L93 40Z M44 29L44 94 M56 29L56 94 M50 28C16 32 20 4 32 7Q43 8 50 28C84 32 80 4 68 7Q57 8 50 28"],["mitten","Рукавичка","рукавиця зима","M30 78L12 57Q5 48 14 40Q20 36 30 47L30 24C30 11 43 5 56 5C74 5 82 15 82 30L82 59Q82 69 70 79L70 94L30 94Z M30 79L70 79"],["bellfest","Дзвіночок","дзвін різдво","M45 10Q50 0 55 10L55 15C74 16 80 37 80 65L93 82L7 82L20 65C20 37 26 16 45 15Z M41 82Q42 97 50 97Q58 97 59 82"],["bauble","Ялинкова кулька","іграшка куля прикраса","M43 15L43 7L57 7L57 15L62 15L62 27C101 44 90 97 50 97C10 97 0 44 38 27L38 15Z M38 27L62 27 M18 54Q50 73 82 54 M17 65Q50 85 83 65"],["hatwinter","Зимова шапка","головний убір","M34 24Q29 13 37 10Q40 2 48 8Q57 0 63 9Q74 9 69 23Q91 40 90 73L94 73L94 92L6 92L6 73L10 73Q9 41 34 24Z M10 73L90 73"]]],["Небо і погода",[["raincloud","Дощова хмаринка","дощ хмара опади","M20 62C1 62 4 38 21 36C22 20 42 16 52 27C65 10 86 23 86 36C103 40 100 62 83 62Z M25 72L20 88 M47 72L42 88 M69 72L64 88 M88 72L83 88"],["fluffcloud","Пухнаста хмаринка","хмара велика купчаста","M19 80C2 82 0 61 12 54C3 43 16 27 29 31C28 14 51 7 60 22C72 14 88 26 86 40C102 42 101 58 93 65C96 77 80 83 67 76C53 87 38 83 32 77Q25 82 19 80Z"],["rainbow","Веселка","дуга кольори райдуга","M4 81C4 11 96 11 96 81L83 81C83 30 17 30 17 81Z M30 81C30 47 70 47 70 81L59 81C59 63 41 63 41 81Z"],["wind","Вітер","погода повітря","M3 39L58 39C81 39 78 3 58 9Q51 11 50 18 M7 54L84 54C102 54 102 84 83 83Q77 83 74 76 M2 69L49 69C66 69 66 95 50 93"],["planet","Планета з кільцем","сатурн космос","M17 48C17 17 40 10 56 14C75 19 86 34 82 58C78 81 52 92 32 81Q17 71 17 48Z M16 42C0 50 0 61 16 65 M20 66C42 69 72 61 91 48C99 42 94 36 84 37"],["comet","Комета","космос метеор зоря","M67 33C94 25 102 59 84 72C74 80 57 75 53 61L6 46L58 48L25 22L66 38Z M15 71L48 68"],["hotair","Повітряна куля","політ кошик","M49 5C94 5 95 47 70 64L61 77L61 92L39 92L39 77L30 64C4 47 6 5 49 5Z M39 77L61 77 M50 5C28 12 28 49 44 67 M50 5C72 12 72 49 56 67"],["rocket","Ракета","космос політ","M50 4Q76 24 68 63L85 82L62 78L59 87L41 87L38 78L15 82L32 63Q24 24 50 4Z M50 30C63 30 63 49 50 49C37 49 37 30 50 30Z M47 92L47 98 M53 92L53 98"]]],["Природа і тварини",[["leaf","Листочок","лист рослина осінь","M10 87Q14 49 30 29C49 10 73 21 94 6C93 31 99 55 77 72Q60 84 16 83Z M12 92Q42 61 77 28 M36 67L35 48 M54 54L75 53"],["flower","Квітка","ромашка рослина","M50 31C36 7 62 1 64 23Q64 27 60 34C85 19 99 44 77 49Q72 51 67 49C89 61 73 84 58 68Q54 63 54 60C58 87 29 86 35 64Q36 59 40 56C16 74 6 48 28 42Q34 39 40 43C18 35 28 14 43 22Q47 25 50 31Z M50 41C62 41 62 59 50 59C38 59 38 41 50 41Z"],["butterfly","Метелик","комаха крила","M46 43C20 6 2 15 6 44Q8 59 28 60C0 81 25 93 41 71L46 62Q46 79 50 79Q54 79 54 62L59 71C75 93 100 81 72 60Q92 59 94 44C98 15 80 6 54 43Q50 39 46 43Z M48 42Q43 28 37 25 M52 42Q57 28 63 25"],["fish","Рибка","риба море вода","M6 50Q36 12 67 40L93 24L93 76L67 60Q36 88 6 50Z M24 48L26 48 M40 37Q48 50 40 63"],["cat","Котик","кіт кошеня тварина","M15 49L11 10L39 32Q50 28 61 32L89 10L85 49C103 76 81 92 50 92C19 92 -3 76 15 49Z M33 56L34 56 M66 56L67 56 M44 66L56 66L50 72Z M14 63L28 66 M14 73L29 72 M86 63L72 66 M86 73L71 72"],["owl","Сова","птах пташка","M18 45L14 13L33 25Q50 19 67 25L86 13L82 45C98 84 74 95 50 95C26 95 2 84 18 45Z M39 38C56 38 56 61 39 61C22 61 22 38 39 38Z M61 38C78 38 78 61 61 61C44 61 44 38 61 38Z M44 63L56 63L50 71Z"],["mushroom","Гриб","ліс грибок","M8 55C8 30 26 12 50 12C74 12 92 30 92 55Z M41 55L36 85Q50 94 64 85L59 55 M31 32L32 32 M50 24L51 24 M68 39L69 39"],["oak","Листяне дерево","дуб стовбур ліс","M43 72C20 84 5 65 14 52C0 34 14 17 30 20C37 1 59 1 67 16C84 13 99 29 90 45C104 62 88 82 64 73L60 95L39 95Z M43 72L45 55 M64 73L59 55 M45 59L33 49 M59 59L71 47"]]],["Казки і місто",[["castle","Казковий замок","фортеця вежа","M7 31L17 31L17 41L26 41L26 31L36 31L36 49L40 49L40 15L49 15L49 25L57 25L57 15L66 15L66 49L73 49L73 31L83 31L83 41L92 41L92 31L98 31L98 93L7 93Z M43 93L43 78C43 66 64 66 64 78L64 93 M19 58L26 58L26 67L19 67Z M81 58L88 58L88 67L81 67Z"],["crown","Корона","принцеса король казка","M7 31L27 48L36 22L50 42L64 22L73 48L93 31L82 81L18 81Z M17 68L83 68 M47 55L50 51L53 55L50 59Z"],["house","Будиночок","хата будинок дім","M5 46L50 8L69 24L69 13L81 13L81 34L95 46L85 46L85 93L15 93L15 46Z M42 93L42 65L59 65L59 93 M23 56L36 56L36 69L23 69Z M66 56L78 56L78 69L66 69Z"],["wand","Чарівна паличка","магія зірка казка","M66 8L74 25L93 26L79 39L83 58L66 49L49 58L52 39L39 26L58 25Z M55 50L16 95L7 88L48 44 M80 72L80 89 M72 80L88 80"],["boat","Вітрильник","кораблик човен море","M7 70L95 70L79 91L23 91Z M49 13L49 65 M43 17L12 60L43 60Z M55 23L81 60L55 60Z"],["train","Паровоз","поїзд потяг транспорт","M13 74L13 44L26 44L26 29L19 29L19 20L38 20L38 29L34 29L34 44L57 44L57 22L88 22L88 74L95 74L95 82L6 82L6 74Z M64 30L81 30L81 45L64 45Z M20 82C20 99 36 99 36 82 M63 82C63 99 81 99 81 82"],["car","Автомобіль","машина транспорт","M6 74L6 59L15 48L27 24L64 24L81 48L93 54L96 74L79 74C78 91 58 91 57 74L37 74C36 91 16 91 15 74Z M19 48L77 48 M48 25L48 48 M21 72C21 65 31 65 31 72C31 80 21 80 21 72Z M62 72C62 65 73 65 73 72C73 80 62 80 62 72Z"],["kitesky","Повітряний змій","змій ромб іграшка","M54 6L83 30L54 64L23 30Z M54 6L54 64 M23 30L83 30 M54 64C44 77 27 68 27 81Q30 91 13 96 M35 74L24 68L22 77Z M25 88L14 85L15 93Z"]]]];
  const groups = [
    ['Лінії та з’єднувачі', [
      ['line','Пряма'],['linearrow','Лінія зі стрілкою'],['linedouble','Лінія з двома стрілками'],['elbow','Кутовий з’єднувач'],['elbowarrow','Кутовий з’єднувач зі стрілкою'],['elbowdouble','Подвійний кутовий з’єднувач'],['curve','Сполучна крива'],['curvearrow','Крива зі стрілкою'],['wave','Хвиля'],['arch','Дуга'],['zigzag','Зигзаг']
    ]],
    ['Прямокутники', [
      ['rect','Прямокутник'],['roundrect','Заокруглений прямокутник'],['roundtop','Заокруглені кути зверху'],['rounddiag','Заокруглені протилежні кути'],['chamferone','Прямокутник зі зрізаним кутом'],['chamfertop','Зрізані верхні кути'],['chamferdiag','Зрізані протилежні кути'],['frame','Рамка']
    ]],
    ['Основні фігури', [
      ['ellipse','Овал'],['triangle','Трикутник'],['righttriangle','Прямокутний трикутник'],['diamond','Ромб'],['parallelogram','Паралелограм'],['trapezoid','Трапеція'],['pentagon','П’ятикутник'],['hexagon','Шестикутник'],['heptagon','Семикутник'],['octagon','Восьмикутник'],['decagon','Десятикутник'],['dodecagon','Дванадцятикутник'],['pie','Сектор кола'],['semicircle','Півколо'],['ring','Кільце'],['heart','Серце'],['moon','Місяць'],['sun','Сонце'],['cloud','Хмаринка'],['smile','Усмішка'],['bolt','Блискавка'],['drop','Крапля'],['cube','Куб'],['cylinder','Циліндр']
    ]],
    ['Фігурні стрілки', [
      ['arrow','Стрілка праворуч'],['arrowleft','Стрілка ліворуч'],['arrowup','Стрілка вгору'],['arrowdown','Стрілка вниз'],['arrowlr','Стрілка ліворуч і праворуч'],['arrowud','Стрілка вгору й униз'],['arrowfour','Стрілка в чотири боки'],['arrowbend','Стрілка з поворотом'],['arrowturn','Поворотна стрілка'],['chevron','Шеврон'],['arrownotch','Стрілка з виїмкою']
    ]],
    ['Фігури для формул', [
      ['mathplus','Плюс'],['mathminus','Мінус'],['mathmultiply','Множення'],['mathdivide','Ділення'],['mathequal','Дорівнює'],['mathne','Не дорівнює'],['mathless','Менше'],['mathgreater','Більше']
    ]],
    ['Блок-схема', [
      ['flowprocess','Процес'],['flowpredefined','Підпрограма'],['flowterminal','Початок або кінець'],['flowdecision','Умова'],['flowdata','Введення або виведення'],['flowdocument','Документ'],['flowmultidoc','Кілька документів'],['flowmanual','Ручне введення'],['flowsetup','Підготовка'],['flowdelay','Затримка'],['flowstore','Збереження даних'],['flowconnect','З’єднання на сторінці'],['flowoffpage','Перехід на іншу сторінку']
    ]],
    ['Зірки та стрічки', [
      ['star4','Зірка з 4 променями'],['star','Зірка з 5 променями'],['star6','Зірка з 6 променями'],['star8','Зірка з 8 променями'],['star10','Зірка з 10 променями'],['star12','Зірка з 12 променями'],['star16','Зірка з 16 променями'],['seal','Зубчаста печатка'],['ribbon','Стрічка'],['ribbonwave','Хвиляста стрічка'],['banner','Сувій']
    ]]
  ];
  const standardCount=groups.length;
  const partyGroups=[["Різдво й Новий рік",[["reindeer","Олень",[["#915c39","M32 45C13 47 5 37 7 25L25 37L36 35L30 22L17 19L13 8L20 6L24 14L29 14L27 4L34 2L39 20L45 33H55L61 20L66 2L73 4L71 14H76L80 6L87 8L83 19L70 22L64 35L75 37L93 25C95 37 87 47 68 45C79 72 68 96 50 96C32 96 21 72 32 45Z"],["#d8a674","M37 60Q34 79 43 86Q50 93 57 86Q66 79 63 60Q50 49 37 60Z"],["#251b1b","M41 58a3 4 0 1 1 0 -8a3 4 0 0 1 0 8M59 58a3 4 0 1 1 0 -8a3 4 0 0 1 0 8"],["#e9474d","M42 74C42 66 58 66 58 74C58 83 42 83 42 74Z"]]],["snow","Сніговик",[["#64778f","M50 33C72 33 89 61 89 77C89 92 72 96 50 96C28 96 11 92 11 77C11 61 28 33 50 33Z"],["#e5f7ff","M50 38C70 38 85 62 85 77C85 89 70 92 50 92C30 92 15 89 15 77C15 62 30 38 50 38Z"],["#eefaff","M50 12C76 12 79 48 60 54C35 64 25 45 27 32C29 19 40 12 50 12Z"],["#284762","M25 16H34V3H65V16H76V23H25Z M39 34h5v5h-5Z M56 34h5v5h-5Z M47 65h6v6h-6Z M47 77h6v6h-6Z"],["#eb6934","M48 39L72 43L48 47Z"],["#e75261","M30 47Q50 54 70 47L69 56Q55 62 36 56L34 70L25 68Z"]]],["fir","Ялинка",[["#905a3b","M43 72H57V98H43Z"],["#197956","M50 4L74 33H66L84 57H72L95 82H5L28 57H16L34 33H26Z"],["#f7be3b","M50 1L53 8L61 8L55 13L57 21L50 16L43 21L45 13L39 8L47 8Z M37 42a4 4 0 1 1 8 0a4 4 0 0 1 -8 0 M65 66a4 4 0 1 1 8 0a4 4 0 0 1 -8 0"],["#eb5d61","M57 38a4 4 0 1 1 8 0a4 4 0 0 1 -8 0 M28 64a4 4 0 1 1 8 0a4 4 0 0 1 -8 0 M48 71a4 4 0 1 1 8 0a4 4 0 0 1 -8 0"]]],["gift","Подарунок",[["#ce3d56","M12 35H88V94H12Z"],["#e85f6d","M7 29H93V46H7Z"],["#ffca58","M45 29H55V94H45Z M49 30C-1 37 15 -2 34 7Q46 11 50 25Q54 11 66 7C85 -2 101 37 51 30Z"],["#e85f6d","M48 23Q27 28 27 16Q30 9 48 23Z M52 23Q73 28 73 16Q70 9 52 23Z"]]],["flurry","Сніжинка",[]],["ornament","Ялинкова кулька",[["#e3ae46","M45 3H55V14H61V27H39V14H45Z"],["#c53866","M50 20C96 20 104 94 50 96C-4 94 4 20 50 20Z"],["#ffce6b","M15 49Q50 65 85 49L87 58Q50 80 13 58Z M15 65Q50 86 85 65L82 72Q50 93 18 72Z"]]],["bell","Дзвіночок",[["#c88732","M48 12V6H52V12C84 12 75 57 91 75H9C25 57 16 12 48 12Z"],["#f4bd54","M46 16C24 18 31 54 18 70H83C67 54 72 18 46 16Z"],["#a67038","M43 76H57C56 91 44 91 43 76Z"],["#db5d5d","M49 16L20 5L24 26L50 20L76 26L80 5L51 16Z"]]],["ginger","Імбирний пряник",[["#a8603e","M50 6C70 6 74 26 64 37L87 42Q96 52 84 59L66 54L69 69L80 86Q82 98 68 97L50 80L32 97Q18 98 20 86L31 69L34 54L16 59Q4 52 13 42L36 37C26 26 30 6 50 6Z"],["#f7ead7","M38 24a3 3 0 1 1 6 0a3 3 0 0 1 -6 0 M56 24a3 3 0 1 1 6 0a3 3 0 0 1 -6 0 M40 31Q50 46 60 31Q50 38 40 31Z"],["#ef6381","M46 53a4 4 0 1 1 8 0a4 4 0 0 1 -8 0 M46 65a4 4 0 1 1 8 0a4 4 0 0 1 -8 0"]]]]],["Великдень",[["egg","Писанка",[["#9346a9","M50 4C75 4 88 41 88 64C88 83 71 96 50 96C29 96 12 83 12 64C12 41 25 4 50 4Z"],["#f7c85c","M22 37L36 43L50 31L64 43L78 37L82 47L64 58L50 46L36 58L18 47Z"],["#f6a5b8","M12 64L29 65L40 58L50 65L60 58L71 65L88 64L83 75L67 75L60 70L50 78L40 70L33 75L17 75Z"],["#fff2bf","M46 21L50 14L54 21L50 28Z M46 86L50 81L54 86L50 91Z"]]],["bunny","Великодній зайчик",[["#977681","M27 45C9 21 16 1 28 5Q41 10 43 32H57Q59 10 72 5C84 1 91 21 73 45C100 80 81 96 50 96C19 96 0 80 27 45Z"],["#f5d6d7","M29 43C18 26 20 12 27 15Q37 21 38 37Z M71 43C82 26 80 12 73 15Q63 21 62 37Z M15 72C8 99 92 99 85 72C78 56 59 57 50 65C41 57 22 56 15 72Z"],["#49343f","M34 60a3 4 0 1 1 6 0a3 4 0 0 1 -6 0 M60 60a3 4 0 1 1 6 0a3 4 0 0 1 -6 0"],["#e57f94","M42 73Q50 67 58 73L50 81Z"]]],["chick","Курчатко",[["#f5c64b","M45 18L41 6L53 15L60 6L63 19C89 24 97 53 88 72C86 88 67 92 48 92C22 92 9 79 9 60C9 39 22 21 45 18Z"],["#ffda70","M27 63C19 47 24 39 36 43Q50 48 49 70Z"],["#523e45","M56 39a4 5 0 1 1 8 0a4 5 0 0 1 -8 0 M73 38a4 5 0 1 1 8 0a4 5 0 0 1 -8 0"],["#e88740","M62 49L89 47L75 63Z M34 87L45 87L47 96H30Z M59 87L70 87L75 96H58Z"]]],["basket","Великодній кошик",[["#915f39","M12 56C12 -9 88 -9 88 56H80C80 4 20 4 20 56Z"],["#62ad9f","M15 59C13 33 26 26 34 29C44 32 51 63 37 72Z"],["#e995ad","M36 55C38 13 63 13 66 55Z"],["#eebc52","M63 60C60 31 82 26 87 40L89 61Z"],["#bf8652","M4 56H96L83 94H17Z"],["#e0a879","M10 64H90L87 70H13Z M15 79H85L82 85H18Z"]]],["paska","Паска",[["#b27142","M18 26H82L78 94H22Z"],["#fff1e5","M13 29C13 15 33 7 50 7C75 7 90 19 87 35Q84 47 74 40Q66 35 61 48Q54 58 48 47Q41 36 31 46Q21 55 19 42Q16 41 13 40Z"],["#e77996","M26 25L36 22L37 26L27 29Z M43 31L50 23L53 26L46 34Z M64 23L74 27L72 32L62 28Z"],["#80bda1","M43 17L48 13L51 17L45 21Z M59 37L64 32L67 35L63 40Z"]]],["tulip","Тюльпан",[["#538f55","M45 40H55V96H45Z M49 81Q17 79 17 49Q43 55 49 81Z M51 85Q78 57 83 65Q79 88 51 93Z"],["#e6658c","M24 11L38 21L50 6L62 21L76 11C84 64 16 64 24 11Z"],["#f58aa7","M24 11L38 21L50 6Q55 22 49 50C28 51 20 30 24 11Z"]]]]],["День космонавтики",[["rocket","Космічна ракета",[["#e65b51","M47 74L34 98L48 90L52 98L64 76Z M29 49L11 78L28 80L40 67Z M71 49L89 78L72 80L60 67Z"],["#d4e7f4","M50 3C77 27 75 47 62 78H38C25 47 23 27 50 3Z"],["#df5d59","M50 3Q34 17 30 30H70Q66 17 50 3Z"],["#365581","M50 36a12 12 0 1 1 0 24a12 12 0 0 1 0 -24"],["#8bdbf9","M50 40a8 8 0 1 1 0 16a8 8 0 0 1 0 -16"]]],["astro","Космонавт",[["#c9ddeb","M33 49H67L84 66L79 78L67 71L70 96H54L50 82L46 96H30L33 71L21 78L16 66Z"],["#eaf5fb","M50 7C84 7 83 54 50 54C17 54 16 7 50 7Z"],["#32476d","M50 14C75 14 75 47 50 47C25 47 25 14 50 14Z"],["#68c6e7","M31 28Q39 17 53 20L40 32Z"],["#e86a63","M43 60H57V70H43Z"]]],["satellite","Супутник",[["#356393","M2 35H31V64H2Z M69 35H98V64H69Z"],["#7cb5e9","M5 39H28V48H5Z M5 52H28V61H5Z M72 39H95V48H72Z M72 52H95V61H72Z"],["#b5c7d6","M26 46H74V54H26Z M39 25H61V79H39Z"],["#e2eaf1","M27 15Q50 33 73 15Q70 40 50 42Q30 40 27 15Z"],["#e0a74c","M50 75L62 91H38Z"]]],["rover","Місяцехід",[["#5b6c82","M27 62a14 14 0 1 1 0 28a14 14 0 0 1 0 -28 M50 62a14 14 0 1 1 0 28a14 14 0 0 1 0 -28 M73 62a14 14 0 1 1 0 28a14 14 0 0 1 0 -28"],["#d3a459","M8 51H92L85 72H15Z"],["#c5d6e7","M33 35H66V51H33Z M50 14H56V38H50Z M49 13H71L66 23H49Z"],["#5c91b1","M57 16H67L64 21H57Z"]]],["station","Космічна станція",[["#346497","M4 21H28V75H4Z M72 21H96V75H72Z"],["#73ace2","M6 25H26V37H6Z M6 41H26V54H6Z M6 58H26V71H6Z M74 25H94V37H74Z M74 41H94V54H74Z M74 58H94V71H74Z"],["#c4d2e1","M22 45H78V53H22Z M36 35H64V63H36Z"],["#edf1f8","M40 18H60V34H40Z M42 64H58V80H42Z"],["#729bb2","M44 42H56V55H44Z"]]],["comet","Комета",[["#89cfff","M13 14L62 41L50 45L3 33L46 58L3 65L48 68L61 79Z"],["#f0b34f","M69 40C97 39 102 71 84 84C62 100 42 78 50 58Q55 46 69 40Z"],["#ffe3a3","M70 44C88 43 95 65 84 73C74 80 60 77 55 66Q54 48 70 44Z"]]]]]];
  // Original vector stickers; 100×100 coordinate space.
  const petArt=(cat,coat,inner,accent,style)=>{
    const dark='#28324b', cream='#fff8e8', pink='#e77d96';
    const dot=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`;
    const layer=[];
    function add(c,d){layer.push([c,d]);}
    // Ears, face and snout.
    add(dark,cat?'M17 44 12 9Q12 3 19 6L37 23Q50 18 63 23L81 6Q88 3 88 9L83 44Q94 60 86 76Q78 94 50 94Q22 94 14 76Q6 60 17 44Z':'M20 27Q25 16 50 16Q74 16 80 27Q90 22 93 33L97 59Q98 73 83 74Q75 93 50 93Q25 93 17 74Q2 73 3 59L7 33Q10 22 20 27Z');
    add(coat,cat?'M21 45 16 10 36 27Q50 22 64 27L84 10 79 45Q90 60 82 75Q75 90 50 90Q25 90 18 75Q10 60 21 45Z':'M22 33Q26 20 50 20Q74 20 78 33L82 63Q81 89 50 89Q19 89 18 63Z');
    add(cat?pink:inner,cat?'M19 16 31 28 22 38Z M81 16 69 28 78 38Z':'M18 31Q13 26 11 36L7 58Q5 67 15 69Q19 62 23 40Z M82 31Q87 26 89 36L93 58Q95 67 85 69Q81 62 77 40Z');
    if(cat){
      add(inner,'M39 26Q50 22 61 26L56 38 53 28 50 42 46 29 43 38Z M19 49 30 51 16 55Z M18 60 28 64 17 65Z M81 49 70 51 84 55Z M82 60 72 64 83 65Z');
    }else add(inner,'M24 37Q34 26 44 32Q51 41 44 54Q36 67 24 57Q20 51 24 37Z');
    add(cream,'M29 70Q30 60 43 61L50 65 57 61Q70 59 72 70Q74 84 50 85Q27 85 29 70Z');
    if(style==='sleep'){
      add(dark,'M27 53Q34 59 42 53Q37 62 34 61Q30 61 27 53Z M58 53Q66 59 73 53Q70 61 66 61Q63 62 58 53Z');
    }else{
      add(dark,dot(34,52,5)+dot(66,52,5));
      add('#fff',dot(33,50,1.3)+dot(65,50,1.3));
    }
    add(cat?'#a74362':dark,'M43 66Q50 64 57 66Q57 69 50 73Q43 69 43 66Z');
    add(dark,'M49 71H51V74Q55 78 61 74Q58 81 50 77Q42 81 39 74Q45 78 49 74Z');
    if(cat)add(dark,'M19 67 34 70 34 72 17 69Z M19 75 33 74 34 76 20 77Z M81 67 66 70 66 72 83 69Z M81 75 67 74 66 76 80 77Z');
    if(style==='glasses'){
      add(dark,'M14 43H43L48 47H52L57 43H86V48L81 51 78 62Q75 67 62 66Q55 65 52 54H48Q45 65 38 66Q25 67 22 62L19 51 14 48Z');
      add(accent,'M22 47H42L44 50Q43 61 37 62Q26 64 24 58Z M58 47H78L76 58Q74 64 63 62Q57 61 56 50Z');
      add('#fff','M25 49H34L28 55H26Z M60 49H69L63 55H61Z');
    }else if(style==='bow'){
      add(dark,'M32 79 47 84H53L68 79Q72 78 72 83V96Q72 100 68 99L54 94H46L32 99Q28 100 28 96V83Q28 78 32 79Z');
      add(accent,'M32 83 46 88V91L32 95Z M68 83 54 88V91L68 95Z M47 86H53V93H47Z');
    }else if(style==='crown'){
      add(dark,'M28 31 20 8 38 14 50 2 62 14 80 8 72 31Z');
      add('#ffd45a','M31 27 25 13 39 19 50 7 61 19 75 13 69 27Z');
      add(accent,dot(50,21,3)+dot(37,22,2)+dot(63,22,2));
    }else if(style==='space'){
      add(dark,'M8 53C8 23 27 5 50 5C73 5 92 23 92 53C92 78 74 95 50 95C26 95 8 78 8 53Z M15 53C15 75 31 87 50 87C69 87 85 75 85 53C85 30 70 13 50 13C30 13 15 30 15 53Z');
      add(accent,'M7 44H15V65H7Z M85 44H93V65H85Z M31 88H69V96H31Z');
      add('#d7f5ff','M18 38Q22 21 38 17L42 22Q29 27 25 40Z');
    }else if(style==='sleep'){
      add(dark,'M19 35 33 10Q40 2 50 9L76 24 71 36Z');
      add(accent,'M24 32 37 14Q41 7 50 13L72 25 69 33Z');
      add('#ffe786','M43 19 46 24 52 24 47 27 49 32 43 29 38 32 40 27 35 24 41 24Z');
      add(cream,dot(75,28,6));
    }else if(style==='party'){
      add(dark,'M32 33 48 5Q50 1 52 5L69 33Z');
      add(accent,'M38 29 50 8 63 29Z');
      add('#ffe283',dot(50,6,4)+dot(48,20,2)+dot(56,25,2));
      add('#e56e9d',dot(20,8,2)+dot(80,14,2));
    }
    return layer;
  };
  partyGroups.push(['Веселі тваринки',[
    ['cat-glasses','Котик в окулярах',petArt(true,'#f2a753','#d8753e','#466fc6','glasses')],
    ['dog-glasses','Песик в окулярах',petArt(false,'#e8c38f','#a56549','#ac56af','glasses')],
    ['cat-crown','Котик-король',petArt(true,'#9bb3d9','#6887b5','#cf5373','crown')],
    ['dog-bow','Песик із метеликом',petArt(false,'#f0d0af','#9d6656','#39a690','bow')],
    ['cat-space','Котик-космонавт',petArt(true,'#82c9ba','#478e84','#4a9bcb','space')],
    ['dog-space','Песик-космонавт',petArt(false,'#ead18c','#b27543','#db6472','space')],
    ['cat-sleep','Сонний котик',petArt(true,'#c8b3e5','#9c76c7','#8360bc','sleep')],
    ['dog-sleep','Сонний песик',petArt(false,'#f3c7a8','#c4856d','#537bc0','sleep')],
    ['cat-bow','Котик із бантиком',petArt(true,'#f4d2af','#b88263','#e2689e','bow')],
    ['dog-party','Песик на святі',petArt(false,'#f6e1b4','#a78259','#6d81d2','party')],
  ]]);
  const partyArt=new Map(partyGroups.flatMap(([g,entries])=>entries.map(([id,name,art])=>['stamp-'+id,art])));
  const isStamp=id=>isSolar(id)||partyArt.has(id);
  const solarEntries=[
    ['solar-sun','Сонце'],['solar-mercury','Меркурій'],['solar-venus','Венера'],
    ['solar-earth','Земля'],['solar-mars','Марс'],['solar-jupiter','Юпітер'],
    ['solar-saturn','Сатурн'],['solar-uranus','Уран'],['solar-neptune','Нептун'],
    ['solar-moon','Місяць']
  ];
  const solarIds=new Set(solarEntries.map(([id])=>id));
  const isSolar=id=>solarIds.has(id);
  const solarKm=Object.freeze(Object.fromEntries(solarEntries.map(([id],i)=>[id,[1393000,4879,12104,12756,6792,142984,120536,51118,49528,3475][i]])));
  function solarDiameter(id,level,mode) {
    const km=solarKm[id], size=Number(level);
    if(!km||!(size>0)||mode==='free'||(mode==='planets'&&id==='solar-sun'))return null;
    return mode==='sun'?size*20*km/solarKm['solar-sun']:size*km/solarKm['solar-earth'];
  }
  function solarArtworkSize(id,diameter){
    const fractions=solarAtlasStatus==='ready'?(id==='solar-saturn'?.4364:id==='solar-jupiter'?.8898:.89):(id==='solar-saturn'?.60:id==='solar-sun'?.69:.85);
    return diameter/fractions;
  }
  const solarAtlas=new Image(), solarAtlasTile=384, solarAtlasCols=5;
  const solarIndex=new Map(solarEntries.map(([id],i)=>[id,i]));
  let solarAtlasStatus='loading';
  const solarAtlasReady=new Promise(resolve=>{
    solarAtlas.addEventListener('load',()=>{
      solarAtlasStatus=solarAtlas.naturalWidth===1920&&solarAtlas.naturalHeight===768?'ready':'error';
      resolve();
    },{once:true});
    solarAtlas.addEventListener('error',()=>{solarAtlasStatus='error';resolve();},{once:true});
  });
  solarAtlas.src=new URL('solar-stamps-v91.webp',document.currentScript.src).href;
  const isColored=id=>isStamp(id)||id==='rainbow';

  const illustrated=new Map(themes.flatMap(([, entries])=>entries.map(([id,name,keys,path])=>[id,{keys,path}])));
  groups.push(...themes.map(([group,entries])=>[group,entries.map(([id,name])=>[id,name])]));
  const solarCategory=groups.length;
  groups.push(['Сонячна система',solarEntries],...partyGroups.map(([name,entries])=>[name,entries.map(([id,label])=>['stamp-'+id,label])]));
  const shapes = new Map(groups.flatMap(([, entries]) => entries));
  const openShapes = new Set(groups[0][1].map(([id]) => id));
  const has = id => shapes.has(id);
  const label = id => shapes.get(id) || 'Фігура';
  const isOpen = id => openShapes.has(id)||id==='snowflake'||id==='wind';
  const rad = Math.PI * 2;
  const shapeArrow = [[0,.33],[.61,.33],[.61,0],[1,.5],[.61,1],[.61,.67],[0,.67]];
  const arrowDouble = [[0,.5],[.28,0],[.28,.31],[.72,.31],[.72,0],[1,.5],[.72,1],[.72,.69],[.28,.69],[.28,1]];
  const cross = [[.38,0],[.62,0],[.62,.38],[1,.38],[1,.62],[.62,.62],[.62,1],[.38,1],[.38,.62],[0,.62],[0,.38],[.38,.38]];
  const process = [[0,.08],[1,.08],[1,.92],[0,.92]];
  const data = [[.25,.06],[1,.06],[.75,.94],[0,.94]];
  const diamond = [[.5,0],[1,.5],[.5,1],[0,.5]];
  const head = (ctx, from, to) => {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const length = Math.min(19, Math.max(3, Math.hypot(to.x-from.x,to.y-from.y)*.26));
    ctx.moveTo(to.x-length*Math.cos(angle-.55),to.y-length*Math.sin(angle-.55));
    ctx.lineTo(to.x,to.y);
    ctx.lineTo(to.x-length*Math.cos(angle+.55),to.y-length*Math.sin(angle+.55));
  };
  function path(ctx,type,x,y,w,h,direction,fillOnly=false) {
    if (!has(type)) return false;
    const m = (u,v) => ctx.moveTo(x+u*w,y+v*h);
    const l = (u,v) => ctx.lineTo(x+u*w,y+v*h);
    const b = (a,c,d,e,f,g) => ctx.bezierCurveTo(x+a*w,y+c*h,x+d*w,y+e*h,x+f*w,y+g*h);
    const q = (a,c,d,e) => ctx.quadraticCurveTo(x+a*w,y+c*h,x+d*w,y+e*h);
    const ell = (a,c,rx,ry,start=0,end=rad,reverse=false) => ctx.ellipse(x+a*w,y+c*h,Math.abs(rx*w),Math.abs(ry*h),0,start,end,reverse);
    const rect = (a,c,ww,hh) => ctx.rect(x+a*w,y+c*h,w*ww,h*hh);
    const close = () => ctx.closePath();
    const points = (xy,closed=false) => { xy.forEach(([u,v],i) => (i?l:m)(u,v)); if(closed) close(); };
    const poly = xy => points(xy,true);
    const regular = (n,inside=null,outer=.5,theta=-Math.PI/2) => poly(Array.from({length:n*(inside===null?1:2)},(_,i)=>{
      const t=theta+i*rad/(n*(inside===null?1:2)),r=inside!==null&&i%2?inside:outer;
      return [.5+Math.cos(t)*r,.5+Math.sin(t)*r];
    }));
    const rounded = (a,c,d,e,[tl,tr,br,bl]) => {
      m(a+tl,c); l(d-tr,c); if(tr)q(d,c,d,c+tr); l(d,e-br); if(br)q(d,e,d-br,e);
      l(a+bl,e); if(bl)q(a,e,a,e-bl); l(a,c+tl); if(tl)q(a,c,a+tl,c); close();
    };
    const transform = (xy,f) => poly(xy.map(p=>f(...p)));
    const document = (a,c,ww,hh) => {
      m(a,c); l(a+ww,c); l(a+ww,c+hh*.78);
      b(a+ww*.68,c+hh*.49,a+ww*.28,c+hh*1.23,a,c+hh*.93); close();
    };
    const borderLine = (a,c,d,e) => {m(a,c);l(d,e);};
    const p = direction?.a || {x,y};
    const end = direction?.b || {x:x+w,y:y+h};
    const px=p.x,py=p.y,ex=end.x,ey=end.y;
    const isRight=ex>=px?1:-1;
    if(illustrated.has(type)){
      const raw=illustrated.get(type).path;
      // Interior accent strokes are not holes when the child chooses a solid fill.
      const spec=fillOnly&&raw!=='radial'?(raw.match(/M[^M]*Z/g)||[]).join(' '):raw;
      if(spec==='radial'){
        for(let i=0;i<6;i++){
          const a=i*rad/6-Math.PI/2, dx=Math.cos(a),dy=Math.sin(a);
          const point=(distance,side=0)=>[.5+dx*distance-dy*side,.5+dy*distance+dx*side];
          m(.5,.5);l(...point(.47));
          for(const d of [.23,.34]){m(...point(d+.093,.078));l(...point(d));l(...point(d+.093,-.078))}
        }
      }else for(const part of (spec.match(/[MLQCZ][^MLQCZ]*/g)||[])){
        const n=part.slice(1).trim().split(/\s+/).filter(Boolean).map(v=>Number(v)/100);
        ({M:m,L:l,Q:q,C:b,Z:close})[part[0]](...n);
      }
      return true;
    }
    if(isStamp(type)){ell(.5,.5,.42,.42);return true}
    switch(type) {
      case 'line': case 'linearrow': case 'linedouble':
        ctx.moveTo(px,py);ctx.lineTo(ex,ey);
        if(type!=='line')head(ctx,p,end);if(type==='linedouble')head(ctx,end,p);break;
      case 'elbow': case 'elbowarrow': case 'elbowdouble': {
        const mid=(px+ex)/2;
        ctx.moveTo(px,py);ctx.lineTo(mid,py);ctx.lineTo(mid,ey);ctx.lineTo(ex,ey);
        if(type!=='elbow')head(ctx,px===ex?p:{x:ex-isRight*Math.max(6,Math.abs(ex-mid)),y:ey},end);
        if(type==='elbowdouble')head(ctx,px===ex?end:{x:px+isRight*Math.max(6,Math.abs(px-mid)),y:py},p);
        break;
      }
      case 'curve': case 'curvearrow':
        ctx.moveTo(px,py);ctx.quadraticCurveTo(px,ey,ex,ey);
        if(type==='curvearrow')head(ctx,px===ex?p:{x:ex-isRight*Math.max(6,Math.abs(ex-px)*.5),y:ey},end);
        break;
      case 'wave':
        ctx.moveTo(px,py);ctx.bezierCurveTo(px+(ex-px)*.33,py+(ey-py)*1.4,px+(ex-px)*.67,py-(ey-py)*.4,ex,ey);break;
      case 'arch':m(0,1); b(.09,-.22,.91,-.22,1,1); break;
      case 'zigzag':points([[0,.8],[.24,.12],[.5,.8],[.76,.12],[1,.8]]);break;
      case 'rect':rect(0,0,1,1);break;
      case 'roundrect':rounded(0,0,1,1,[.19,.19,.19,.19]);break;
      case 'roundtop':rounded(0,0,1,1,[.23,.23,0,0]);break;
      case 'rounddiag':rounded(0,0,1,1,[.24,0,.24,0]);break;
      case 'chamferone':poly([[0,0],[.72,0],[1,.28],[1,1],[0,1]]);break;
      case 'chamfertop':poly([[0,.25],[.25,0],[.75,0],[1,.25],[1,1],[0,1]]);break;
      case 'chamferdiag':poly([[0,.23],[.23,0],[1,0],[1,.77],[.77,1],[0,1]]);break;
      case 'frame':rect(0,0,1,1);poly([[.19,.19],[.19,.81],[.81,.81],[.81,.19]]);break;
      case 'ellipse':ell(.5,.5,.5,.5);close();break;
      case 'triangle':poly([[.5,0],[1,1],[0,1]]);break;
      case 'righttriangle':poly([[0,0],[1,1],[0,1]]);break;
      case 'diamond':poly(diamond);break;
      case 'trapezoid':poly([[.23,0],[.77,0],[1,1],[0,1]]);break;
      case 'parallelogram':poly([[.26,0],[1,0],[.74,1],[0,1]]);break;
      case 'pentagon': regular(5);break; case 'hexagon':regular(6);break;case 'heptagon':regular(7);break;
      case 'octagon':regular(8,null,.5,-Math.PI*5/8);break;case 'decagon':regular(10);break;case 'dodecagon':regular(12);break;
      case 'pie':m(.5,.5);l(.5,0);ell(.5,.5,.49,.49,-Math.PI/2,0,true);close();break;
      case 'semicircle':ell(.5,1,.5,.95,Math.PI,rad);close();break;
      case 'ring':ell(.5,.5,.49,.49);close();m(.77,.5);ell(.5,.5,.27,.27,0,-rad,true);close();break;
      case 'heart':m(.5,.99);b(-.13,.58,-.11,.02,.18,.03); b(.37,-.015,.46,.13,.5,.26);b(.54,.13,.63,-.015,.82,.03);b(1.11,.02,1.13,.58,.5,.99);close();break;
      case 'moon':m(.72,.04);b(.09,-.13,-.18,.56,.22,.89);b(.42,1.05,.79,1.02,.98,.74);b(.57,.86,.28,.4,.72,.04);close();break;
      case 'sun':regular(12,.35);break;
      case 'cloud':m(.18,.84);b(-.06,.84,-.02,.49,.18,.45);b(.13,.22,.4,.11,.53,.32);b(.73,.13,.91,.3,.89,.48);b(1.08,.48,1.06,.85,.81,.84);close();break;
      case 'smile':
        ell(.5,.5,.48,.48);close();
        m(.391,.36);ell(.35,.36,.041,.052,0,-rad,true);close();
        m(.691,.36);ell(.65,.36,.041,.052,0,-rad,true);close();
        m(.25,.58);q(.5,.88,.75,.58);q(.5,.76,.25,.58);close();break;
      case 'bolt':poly([[.48,0],[.87,0],[.62,.43],[.94,.43],[.25,1],[.42,.57],[.13,.57]]);break;
      case 'drop':m(.5,.02);b(.37,.29,.06,.46,.13,.7);b(.2,1.09,.8,1.09,.87,.7);b(.94,.46,.63,.29,.5,.02);close();break;
      case 'cube':poly([[0,.25],[.3,.02],[1,.02],[1,.75],[.7,.98],[0,.98]]);points([[0,.25],[.7,.25],[1,.02],[.7,.25],[0,.25]]);borderLine(.7,.25,.7,.98);break;
      case 'cylinder':m(0,.21);b(0,-.04,1,-.04,1,.21);l(1,.79);b(1,1.04,0,1.04,0,.79);close();m(0,.21);b(0,.46,1,.46,1,.21);b(1,.46,0,.46,0,.21);break;
      case 'arrow':poly(shapeArrow);break;
      case 'arrowleft':transform(shapeArrow,(u,v)=>[1-u,v]);break;
      case 'arrowup':transform(shapeArrow,(u,v)=>[v,1-u]);break;
      case 'arrowdown':transform(shapeArrow,(u,v)=>[1-v,u]);break;
      case 'arrowlr':poly(arrowDouble);break;
      case 'arrowud':transform(arrowDouble,(u,v)=>[v,1-u]);break;
      case 'arrowfour':poly([[.5,0],[.71,.22],[.6,.22],[.6,.4],[.78,.4],[.78,.29],[1,.5],[.78,.71],[.78,.6],[.6,.6],[.6,.78],[.71,.78],[.5,1],[.29,.78],[.4,.78],[.4,.6],[.22,.6],[.22,.71],[0,.5],[.22,.29],[.22,.4],[.4,.4],[.4,.22],[.29,.22]]);break;
      case 'arrowbend':poly([[.06,.98],[.06,.24],[.59,.24],[.59,0],[.99,.37],[.59,.74],[.59,.51],[.32,.51],[.32,.98]]);break;
      case 'arrowturn':m(.11,.98);l(.11,.45);b(.11,-.1,.89,-.1,.89,.45);l(.89,.57);l(1,.57);l(.77,.91);l(.54,.57);l(.66,.57);l(.66,.43);b(.66,.17,.34,.17,.34,.43);l(.34,.98);close();break;
      case 'chevron':poly([[0,0],[.58,0],[1,.5],[.58,1],[0,1],[.42,.5]]);break;
      case 'arrownotch':poly([[0,.22],[.58,.22],[.58,0],[1,.5],[.58,1],[.58,.78],[0,.78],[.21,.5]]);break;
      case 'mathplus':poly(cross);break;
      case 'mathminus':rect(.025,.37,.95,.26);break;
      case 'mathmultiply':transform(cross,(u,v)=>[.5+((u-.5)-(v-.5))*.69,.5+((u-.5)+(v-.5))*.69]);break;
      case 'mathdivide':rect(.04,.42,.92,.16);m(.62,.19);ell(.5,.19,.12,.12);close();m(.62,.81);ell(.5,.81,.12,.12);close();break;
      case 'mathequal':rect(.025,.18,.95,.22);rect(.025,.60,.95,.22);break;
      case 'mathne':poly([[.025,.18],[.64,.18],[.78,0],[.97,0],[.83,.18],[.98,.18],[.98,.37],[.68,.37],[.48,.63],[.98,.63],[.98,.82],[.34,.82],[.20,1],[.01,1],[.15,.82],[.025,.82],[.025,.63],[.29,.63],[.49,.37],[.025,.37]]);break;
      case 'mathless':case 'mathgreater':transform([[.98,.02],[.98,.22],[.23,.5],[.98,.78],[.98,.98],[.02,.61],[.02,.39]],(u,v)=>[type==='mathgreater'?1-u:u,v]);break;
      case 'flowprocess':poly(process);break;
      case 'flowpredefined':poly(process);borderLine(.19,.08,.19,.92);borderLine(.81,.08,.81,.92);break;
      case 'flowterminal':rounded(0,.14,1,.86,[.34,.34,.34,.34]);break;
      case 'flowdecision':poly(diamond);break;
      case 'flowdata':poly(data);break;
      case 'flowdocument':document(0,.06,1,.9);break;
      case 'flowmultidoc':m(.01,.27);l(.11,.27);l(.11,.16);l(.21,.16);l(.21,.05);l(.99,.05);l(.99,.67);l(.89,.67);l(.89,.76);l(.79,.76);l(.79,.84);b(.56,.69,.18,1.06,.01,.93);close();points([[.21,.16],[.89,.16],[.89,.67],[.89,.16],[.21,.16]]);points([[.11,.27],[.79,.27],[.79,.76],[.79,.27],[.11,.27]]);break;
      case 'flowmanual':poly([[0,.27],[1,.04],[1,.94],[0,.94]]);break;
      case 'flowsetup':poly([[0,.5],[.18,.06],[.82,.06],[1,.5],[.82,.94],[.18,.94]]);break;
      case 'flowdelay':m(0,.08);l(.52,.08);b(1.15,.08,1.15,.92,.52,.92);l(0,.92);close();break;
      case 'flowstore':m(.17,.09);l(.85,.09);b(1.06,.25,1.06,.75,.85,.91);l(.17,.91);b(-.06,.78,-.06,.22,.17,.09);close();m(.87,.11);b(.63,.29,.63,.71,.87,.89);b(.63,.71,.63,.29,.87,.11);break;
      case 'flowconnect':ell(.5,.5,.36,.44);close();break;
      case 'flowoffpage':poly([[0,.05],[1,.05],[1,.63],[.5,.98],[0,.63]]);break;
      case 'star4':regular(4,.18);break;case 'star':regular(5,.22);break;case 'star6':regular(6,.26);break;
      case 'star8':regular(8,.28);break;case 'star10':regular(10,.33);break;case 'star12':regular(12,.36);break;
      case 'star16':regular(16,.39);break;case 'seal':regular(24,.44);break;
      case 'ribbon':
        poly([[0,.23],[.18,.23],[.18,.08],[.82,.08],[.82,.23],[1,.23],[.9,.5],[1,.77],[.82,.77],[.82,.92],[.18,.92],[.18,.77],[0,.77],[.1,.5]]);
        borderLine(.18,.24,.18,.76);borderLine(.82,.24,.82,.76);break;
      case 'ribbonwave':
        m(.02,.21);b(.35,-.04,.64,.46,.98,.21);l(.98,.81);b(.64,1.06,.35,.56,.02,.81);close();break;
      case 'banner':
        m(.12,.14);q(-.05,.06,.04,.37);l(.17,.37);l(.17,.84);q(.17,.97,.29,.94);l(.91,.94);q(1.06,.91,.97,.65);l(.84,.65);l(.84,.21);q(.84,.08,.72,.08);l(.12,.08);close();m(.17,.38);q(.24,.14,.12,.14);q(.24,.14,.17,.38);m(.84,.65);q(.77,.93,.91,.94);q(.77,.93,.84,.65);break;
    }
    return true;
  }

  const css = `
    .pf-trigger{display:inline-flex;align-items:center;gap:4px;max-width:100%;white-space:nowrap}
    .pf-trigger canvas,.pf-choice canvas{background:transparent;box-shadow:none;margin:0;touch-action:auto}
    .pf-trigger canvas{width:20px;height:16px}
    #pf-dialog{width:min(708px,calc(100vw - 16px));max-width:none;max-height:min(78vh,660px);padding:0;margin:auto;color:#1b2937;background:#f7f9fc;border:1px solid #b7c9dc;overflow:auto;overscroll-behavior:contain}
    #pf-dialog::backdrop{background:#16263460}
    .pf-top{position:sticky;top:0;z-index:1;padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #cbd7e3}
    .pf-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
    .pf-heading h2{margin:0;font-size:18px}
    #pf-dialog button.pf-close{padding:5px 9px;min-height:36px;min-width:40px;font-size:18px;border:1px solid #c5d0dd}
    .pf-fields{display:flex;gap:6px;flex-wrap:wrap}
    .pf-fields input,.pf-fields select{min-height:36px;min-width:0;color:inherit;background:#fff}
    .pf-fields input{flex:1 1 160px}
    .pf-fields select{flex:0 1 208px;max-width:100%;padding:5px}
    #pf-dialog [hidden]{display:none!important}
    .pf-content{padding:8px 12px 12px}
    .pf-section h3{margin:6px 0;font-size:13px;padding:5px 8px;background:#e7eef6;border-radius:5px}
    .pf-section+.pf-section{margin-top:8px}
    .pf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:4px}
    #pf-dialog button.pf-choice{display:grid;align-content:start;justify-items:center;gap:2px;background:#fff;border:1px solid #d4dee8;border-radius:5px;min-height:63px;padding:3px 2px;font-size:11px;line-height:1.12;color:#1b2937;text-align:center;white-space:normal;overflow-wrap:anywhere}
    #pf-dialog button.pf-choice:hover,#pf-dialog button.pf-choice[aria-pressed="true"]{background:#e0efff;border-color:#4285c8}
    #pf-dialog button:focus-visible,#pf-dialog input:focus-visible,#pf-dialog select:focus-visible,.pf-trigger:focus-visible{outline:2px solid #1764ac;outline-offset:-2px}
    .pf-choice canvas{width:35px;height:25px}
    .pf-sub{font-size:11px;color:#47596b;margin:5px 0 0}
    .pf-empty{padding:10px 0;margin:0}
    @media(max-width:450px){
      #pf-dialog{max-height:87vh;max-height:87dvh}
      .pf-content,.pf-top{padding-left:7px;padding-right:7px}
      .pf-fields select{flex:1 1 135px}
      .pf-grid{grid-template-columns:repeat(auto-fill,minmax(65px,1fr))}
      #pf-dialog button.pf-choice{min-height:66px}
    }
    @media(max-width:400px){.pf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
  `;
  const el=(tag,cls,txt)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(txt!==undefined)node.textContent=txt;
    return node;
  };
  const rainbowColors=['#e62835','#f57c18','#ffd22d','#37a64e','#21a9e5','#254acb','#853cb4'];
  function drawColor(ctx,id,x,y,w,h) {
    if(!isColored(id))return false;
    ctx.save();
    try{
      if(id==='rainbow'){
        ctx.translate(x+w/2,y+h*.96);
        ctx.scale(w*.48,h*.91);
        for(let i=0;i<rainbowColors.length;i++){
          const outer=1-i*.075,inner=outer-.075;
          ctx.beginPath();ctx.arc(0,0,outer,Math.PI,2*Math.PI);
          ctx.arc(0,0,inner+(i===6?0:-.001),2*Math.PI,Math.PI,true);
          ctx.closePath();ctx.fillStyle=rainbowColors[i];ctx.fill();
        }
        return true;
      }
      const u=Math.max(.01,Math.min(w,h)/2);
      ctx.translate(x+w/2,y+h/2);ctx.scale(u,u);
      if(partyArt.has(id)){
        if(id==='stamp-flurry'){
          for(let i=0;i<6;i++){
            ctx.save();ctx.rotate(i*rad/6);
            ctx.strokeStyle='#389cc7';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=.07;
            ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-.92);
            for(const d of [.55,.76]){ctx.moveTo(-.17,-d-.1);ctx.lineTo(0,-d+.05);ctx.lineTo(.17,-d-.1);}
            ctx.stroke();ctx.restore();
          }
        }else{
          ctx.translate(-.93,-.93);ctx.scale(.0186,.0186);
          for(const [color,d] of partyArt.get(id)){ctx.fillStyle=color;ctx.fill(new Path2D(d),'evenodd')}
        }
        return true;
      }
      if(solarAtlasStatus==='ready'){
        const i=solarIndex.get(id);
        ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
        ctx.drawImage(solarAtlas,(i%solarAtlasCols)*solarAtlasTile,Math.floor(i/solarAtlasCols)*solarAtlasTile,solarAtlasTile,solarAtlasTile,-1,-1,2,2);
        return true;
      }
      const kind=id.slice(6);
      const disc=(x,y,rx,ry,color)=>{
        ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,rad);ctx.fill();
      };
      const line=(data,color)=>{
        ctx.beginPath();data.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();
      };
      const colors={
        sun:['#fff8af','#ffca4f','#ed7b17'],mercury:['#e4dbd0','#a29788','#5e5853'],
        venus:['#fff2bc','#e6a557','#ad6849'],earth:['#a7e5fb','#3294e2','#133d8a'],
        mars:['#ffc784','#d65c39','#86332b'],jupiter:['#fff1d1','#d7a07d','#91715d'],
        saturn:['#fff4c0','#e5bf74','#ad884a'],uranus:['#d5fcf7','#7ed5df','#4c99b3'],
        neptune:['#9cc5ff','#476fdb','#203f9f'],moon:['#f4f5f8','#bac2cd','#78889d']
      }[kind];
      const r=kind==='saturn'?.60:kind==='sun'?.69:.85;
      const ring=(near,angle,radii,stroke,width)=>{
        ctx.save();ctx.rotate(angle);ctx.beginPath();ctx.ellipse(0,0,...radii,0,near?0:Math.PI,near?Math.PI:rad);
        ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke();ctx.restore();
      };
      if(kind==='saturn'){
        ring(false,-.28,[.89,.29],'#9e805d',.12);ring(false,-.28,[.87,.27],'#f6d69a',.08);
      }
      if(kind==='sun'){
        for(let i=0;i<12;i++){
          ctx.save();ctx.rotate(i*rad/12);
          line([[-.09,-.71],[0,-.97],[.09,-.71]],i%2?'#ffb332':'#f59129');ctx.restore();
        }
      }
      const g=ctx.createRadialGradient(-r*.37,-r*.4,r*.08,0,0,r);
      colors.forEach((color,i)=>g.addColorStop([0,.62,1][i],color));
      disc(0,0,r,r,g);
      ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,rad);ctx.clip();
      const band=(y,amplitude,width,color)=>{
        ctx.beginPath();ctx.moveTo(-1,y);ctx.bezierCurveTo(-.55,y+amplitude,.46,y-amplitude*.25,1,y-.13);
        ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
      };
      if(kind==='mercury'||kind==='moon'){
        const pits=[[-.37,-.32,.19],[.31,-.33,.13],[.26,.23,.20],[-.33,.44,.12],[-.09,.1,.10],[.51,.08,.08]];
        for(const [x,y,d] of pits){
          disc(x,y,d,d*.85,kind==='moon'?'#94a1b4':'#82796e');
          disc(x-.026,y-.034,d*.68,d*.55,kind==='moon'?'#c1cbd5':'#b6a99a');
        }
      }else if(kind==='earth'){
        line([[-.69,-.21],[-.54,-.45],[-.37,-.54],[-.18,-.43],[-.12,-.19],[-.29,-.14],[-.35,.04],[-.52,-.01]],'#4ca55d');
        line([[-.31,.03],[-.22,.07],[-.05,.15],[-.14,.43],[-.29,.61],[-.34,.4],[-.42,.24]],'#55ad60');
        line([[.02,-.39],[.18,-.45],[.32,-.51],[.67,-.36],[.73,-.18],[.59,-.09],[.35,-.16],[.25,-.07],[.10,-.12],[.04,-.04],[-.06,-.17]],'#62ad63');
        line([[.10,-.03],[.33,-.02],[.38,.15],[.23,.42],[.08,.32],[.04,.14]],'#9abb57');
        line([[.43,.37],[.58,.30],[.73,.39],[.61,.53],[.44,.50]],'#88b85d');
        band(-.68,.09,.09,'#ecf8fd');band(.73,.07,.13,'#ecf8fd');
      }else if(kind==='jupiter'||kind==='saturn'||kind==='venus'){
        const bands=kind==='jupiter'?['#f0d9b7','#b6886d','#f5e0c3','#c39777','#ead0ad']:kind==='saturn'?['#f4db9c','#b99857','#f8e5ad','#c59f60','#ead099']:['#ffe5aa','#dba364','#f8d391','#e8b47b','#ffe0a5'];
        for(let i=0;i<5;i++)band(-r*.72+i*r*.36,.11,r*.21,bands[i]);
        if(kind==='jupiter'){disc(.32,.28,.24,.12,'#b95a45');disc(.29,.27,.16,.07,'#e6926e');}
      }else if(kind==='mars'){
        line([[-.75,-.13],[-.37,-.25],[-.15,-.19],[-.26,.06],[-.08,.24],[-.21,.35],[-.45,.23],[-.52,.05]],'#b14938');
        line([[.18,.33],[.37,.22],[.54,.31],[.63,.47],[.47,.57],[.30,.48]],'#aa4535');
        band(-.76,.1,.12,'#ffebd5');
      }else if(kind==='uranus'||kind==='neptune'){
        band(-.31,.10,.09,kind==='uranus'?'#9de0e9':'#789fee');
        band(.24,.18,.12,kind==='uranus'?'#77c4d2':'#3159bb');
        if(kind==='neptune')disc(.26,.21,.15,.09,'#1d3f9c');
      }else if(kind==='sun'){
        band(-.19,.34,.07,'#ffdb67');band(.39,.31,.08,'#ffb736');
      }
      ctx.restore();
      if(kind==='saturn'){
        ring(true,-.28,[.89,.29],'#9e805d',.12);ring(true,-.28,[.87,.27],'#f6d69a',.08);
      }
      return true;
    }finally{ctx.restore();}
  }
  function drawIcon(canvas,id) {
    const ctx=canvas.getContext('2d');
    canvas.width=70;canvas.height=50;
    ctx.strokeStyle='#263d53';ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.lineCap='round';
    ctx.clearRect(0,0,70,50);if(drawColor(ctx,id,12,4,46,42))return;ctx.beginPath();
    path(ctx,id,14,7,42,35);
    ctx.stroke();
  }
  function render(container,onSelect) {
    if(!container || typeof onSelect!=='function') throw new TypeError('PaintFigures needs a container and selection callback');
    if(!document.querySelector('#pf-style')) {
      const style=el('style');style.id='pf-style';style.textContent=css;document.head.append(style);
    }
    const trigger=el('button','pf-trigger'); trigger.type='button';
    const triggerIcon=el('canvas');
    triggerIcon.setAttribute('aria-hidden','true');drawIcon(triggerIcon,'rect');
    const triggerText=el('span',null,'Усі фігури ▾');trigger.append(triggerIcon,triggerText);
    const stampButton=el('button','pf-trigger','Штампи ▾');stampButton.type='button';stampButton.id='stampGalleryToggle';
    stampButton.setAttribute('aria-haspopup','dialog');stampButton.setAttribute('aria-controls','pf-dialog');
    stampButton.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','pf-dialog');
    trigger.setAttribute('aria-expanded','false');container.append(trigger);(document.getElementById('stampGalleryMount')||container).append(stampButton);
    const dialog=el('dialog');dialog.id='pf-dialog';dialog.setAttribute('aria-labelledby','pf-title');
    const top=el('div','pf-top'),heading=el('div','pf-heading'),title=el('h2',null,'Усі фігури');
    title.id='pf-title';
    const close=el('button','pf-close','×');close.type='button';close.setAttribute('aria-label','Закрити фігури');
    heading.append(title,close);
    const fields=el('div','pf-fields');
    const search=el('input'); search.type='search';search.placeholder='Знайти фігуру';search.setAttribute('aria-label','Знайти фігуру');
    const category=el('select');category.setAttribute('aria-label','Категорія фігур');category.add(new Option('Усі категорії',''));
    category.add(new Option('Для малюнків','drawings'));
    groups.forEach(([group],i)=>category.add(new Option(group,String(i))));
    fields.append(search,category);
    const sub=el('p','pf-sub'); sub.setAttribute('aria-live','polite');
    top.append(heading,fields,sub);
    const content=el('div','pf-content'), empty=el('p','pf-empty','Нічого не знайдено. Спробуйте інше слово.');empty.hidden=true;
    dialog.append(top,content);
    document.body.append(dialog);
    const buttons=new Map(), sections=[];
    const normal=s=>s.toLocaleLowerCase('uk-UA').replace(/[’ʼ'\u0060]/g,'').trim();
    let selected=null, stampsMode=false, openedBy=trigger;
    const lastCategory={figures:'',stamps:''};
    function select(id) {
      if(!id) {
        if(selected)buttons.get(selected)?.setAttribute('aria-pressed','false');
        selected=null;
        trigger.removeAttribute('title');
        trigger.setAttribute('aria-label','Усі фігури');
        drawIcon(triggerIcon,'rect');
        return;
      }
      if(!has(id))return;
      if(selected)buttons.get(selected)?.setAttribute('aria-pressed','false');
      selected=id;
      buttons.get(id)?.setAttribute('aria-pressed','true');
      trigger.title='Вибрано: '+label(id);
      if(isStamp(id)){
        stampButton.title='Вибрано: '+label(id);
        stampButton.setAttribute('aria-label','Штампи. Вибрано: '+label(id));
      }else{
        trigger.setAttribute('aria-label','Усі фігури. Вибрано: '+label(id));
        drawIcon(triggerIcon,id);
      }
    }
    for (const [group,entries] of groups) {
      const section=el('section','pf-section'), caption=el('h3',null,group), grid=el('div','pf-grid');
      for (const [id,name] of entries) {
        const btn=el('button','pf-choice'); btn.type='button';btn.dataset.figure=id;btn.title=name;
        btn.setAttribute('aria-pressed','false');
        if(isSolar(id)&&solarAtlasStatus==='loading')btn.disabled=true;
        const icon=el('canvas');icon.setAttribute('aria-hidden','true');drawIcon(icon,id);
        btn.append(icon,el('span',null,name));
        btn.addEventListener('click',()=>{select(id);dialog.close();onSelect(id);});
        buttons.set(id,btn);grid.append(btn);
      }
      sections.push({group,section,grid,entries});
      section.append(caption,grid);content.append(section);
    }
    content.append(empty);
    function filter() {
      const words=normal(search.value).split(/\s+/).filter(Boolean);
      let n=0;
      sections.forEach(({group,section,entries},i)=>{
        let visible=0;
        entries.forEach(([id,name])=>{
          const match=(stampsMode?i>=solarCategory:i<solarCategory)&&(category.value===''||(category.value==='drawings'?(i>=standardCount&&i<solarCategory):Number(category.value)===i))&&words.every(word=>normal(name+' '+group+' '+(illustrated.get(id)?.keys||'')+(isSolar(id)?' космос планети штампи':id.startsWith('stamp-dog-')?' штампи собака собачка пес щеня':id.startsWith('stamp-cat-')?' штампи кіт кішка кошеня':isStamp(id)?' штампи':'')).includes(word));
          buttons.get(id).hidden=!match;
          if(match)visible++;
        });
        section.hidden=!visible;
        n+=visible;
      });
      empty.hidden=n>0;
      sub.textContent=stampsMode
        ? (Number(category.value)===solarCategory?'Дотик — штамп. Потягніть для розміру. Штампи для малювання, не в масштабі.':'Один дотик ставить штамп. Потягніть, щоб вибрати розмір.')
        : `Фігур: ${n}${selected?' · Вибрано: '+label(selected):''}`;
      if(stampsMode&&Number(category.value)===solarCategory&&solarAtlasStatus!=='ready'){
        sub.textContent=solarAtlasStatus==='loading'?'Завантажуємо зображення планет…':'Не вдалося завантажити зображення. Доступні схематичні штампи.';
      }
      dialog.scrollTop=0;
    }
    solarAtlasReady.then(()=>{
      for(const [id] of solarEntries){
        const btn=buttons.get(id);if(!btn)continue;
        drawIcon(btn.querySelector('canvas'),id);btn.disabled=false;
      }
      if(dialog.open&&stampsMode&&Number(category.value)===solarCategory)filter();
    });
    search.addEventListener('input',filter);
    category.addEventListener('change',()=>{lastCategory[stampsMode?'stamps':'figures']=category.value;filter()});
    function show(stamps) {
      stampsMode=stamps;openedBy=stamps?stampButton:trigger;
      title.textContent=stamps?'Штампи':'Усі фігури';
      close.setAttribute('aria-label',stamps?'Закрити штампи':'Закрити фігури');
      search.value='';search.placeholder=stamps?'Знайти штамп':'Знайти фігуру';
      search.setAttribute('aria-label',search.placeholder);
      category.setAttribute('aria-label',stamps?'Набір штампів':'Категорія фігур');
      category.replaceChildren(new Option(stamps?'Усі набори':'Усі категорії',''));
      if(!stamps)category.add(new Option('Для малюнків','drawings'));
      groups.forEach(([name],i)=>{if((i>=solarCategory)===stamps)category.add(new Option(name,String(i)))});
      category.value=lastCategory[stamps?'stamps':'figures'];
      filter();dialog.showModal();openedBy.setAttribute('aria-expanded','true');close.focus();
    }
    trigger.addEventListener('click',()=>show(false));
    stampButton.addEventListener('click',()=>show(true));
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{openedBy.setAttribute('aria-expanded','false');if(openedBy.getClientRects().length)openedBy.focus();});
    dialog.addEventListener('click',event=>{
      if(event.target===dialog) {
        const r=dialog.getBoundingClientRect();
        if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
      }
    });
    dialog.addEventListener('keydown',event=>{
      const current=event.target.closest?.('button[data-figure]');
      if(!current||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      const visible=[...buttons.values()].filter(b=>!b.hidden&&!b.disabled);
      const idx=visible.indexOf(current);
      const columns=getComputedStyle(current.parentElement).gridTemplateColumns.split(' ').length;
      const offset={ArrowRight:1,ArrowLeft:-1,ArrowDown:columns,ArrowUp:-columns};
      const target=event.key==='Home'?0:event.key==='End'?visible.length-1:Math.min(visible.length-1,Math.max(0,idx+offset[event.key]));
      visible[target].focus();event.preventDefault();
    });
    return {select,close:()=>{if(dialog.open)dialog.close();}};
  }
  window.PaintFigures = Object.freeze({render,path,label,isOpen,has,isSolar,isStamp,isColored,drawColor,solarDiameter,solarArtworkSize,solarEntries,count:shapes.size});
})();
