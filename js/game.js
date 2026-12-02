const tlbsAbilityDescriptions={"Griff":[["Бросает копилку на 180 единиц: после приземления через 2 секунды наносит 1000 урона в радиусе 90. Разрушает статические препятствия в радиусе взрыва.","Следующая атака выпускает дополнительную очередь монет."],["Уменьшает интервал между очередями до 75 мс.","Восстанавливает 15% недостающего здоровья каждые 2 секунды."]],"Dynamike":[["Ускоряет бойца и разбрасывает динамит вокруг.","Следующая атака предназначена для оглушения; механика требует проверки."],["Позволяет прыгать от собственного взрыва.","Усиливает урон ульты; требует игровой проверки."]],"Chester":[["Меняет готовую ульту на другую случайную.","Случайное усиление скорости, перезарядки или урона."],["Четвёртая очередь из четырёх колокольчиков наносит на 30% больше урона.","Раскрывает тип ульты заранее."]],"Crow":[["Активирует временный щит.","На 3,5 секунды замедляет только противников, которых отравил Ворон."],["Отравленные цели наносят на 20% меньше урона.","Ворон наносит на 25% больше урона ослабленным целям."]]};
Object.assign(tlbsAbilityDescriptions,{
 Nani:[['Возвращает управление телом, прерывая полёт дрона.','Защищает Нани щитом на 1,5 секунды.'],['Прямое попадание дрона наносит 3600 урона.','Дрон летит быстрее.']],
 Tara:[['Создаёт короткий импульс, замедляющий ближайших противников.','Следующий залп карт наносит больше урона.'],['Расширяет зону притяжения.','Притяжение наносит 2600 урона.']],
 Gene:[['Лечит Джина и ближайших союзников на 500.','Снимает с Джина оглушение и замедление.'],['Ульта лечит Джина при захвате цели.','Осколки обычного выстрела наносят 250 урона.']],
 Colette:[['Следующее попадание снимает 28% текущего здоровья цели.','Даёт щит на 1,5 секунды.'],['Обратный рывок наносит 21% максимального здоровья цели.','Возвращение после ульты восстанавливает 600 здоровья.']],
 Buzz:[['Добавляет 30 пунктов заряда ульты.','Следующий захват лечит Базза при приземлении.'],['Увеличивает дальность захвата.','Оглушение при приземлении длится 1,5 секунды.']],
 Cordelius:[['Следующая атака замедляет цели.','Досрочно завершает пребывание в мире теней.'],['В мире теней атаки перезаряжаются быстрее.','Мир теней длится на 2 секунды дольше.']],
 Bibi:[['Восстанавливает до 750 здоровья.','Следующий пузырь замедляет цели.'],['При полном запасе атак Биби движется на 15% быстрее.','При запуске пузыря Биби получает щит на секунду.']],
 Rico:[['Выпускает шесть отскакивающих снарядов вокруг себя.','Первый отскок следующего выстрела восстанавливает 600 здоровья.'],['Обычный снаряд наносит больше урона после отскока.','Снаряды ульты живут на 15 кадров дольше.']],
 Spike:[['Выпускает восемь игл во все стороны.','Даёт щит на 1,5 секунды.'],['Взрыв обычного снаряда выпускает восемь осколков вместо шести.','Пребывание в зоне своей ульты восстанавливает здоровье.']],
 Darryl:[['Выпускает восемь снарядов по кругу.','Ускоряет перезарядку на 3 секунды.'],['Даёт щит на время переката.','Перекат наносит 1400 урона вместо 1000.']],
 Mortis:[['Следующий рывок атаки на 45 единиц длиннее.','Ускоряет перезарядку на 3 секунды.'],['Устранение врага восстанавливает 700 здоровья.','Ульта восстанавливает на 25% больше здоровья.']],
 Stu:[['Добавляет 35 пунктов заряда ульты.','Даёт щит на одну секунду.'],['Удлиняет рывок ульты до 255.','Завершение рывка ульты восстанавливает 500 здоровья.']],
 Shelly:[['Следующий залп летит дальше и плотнее.','Даёт краткий щит перед сближением.'],['Ульта замедляет задетых врагов.','Дробь вблизи наносит на 100 больше урона.']],
 Colt:[['Мгновенно восстанавливает один заряд атаки.','Добавляет две пули к следующей очереди.'],['Очередь выпускается быстрее.','Обычные пули летят дальше.']],
 Brock:[['Следующая ракета наносит 760 урона при попадании.','Ускоряет движение на две секунды.'],['Обычная ракета летит быстрее без изменения дальности.','Увеличивает радиус взрывов ульты до 104.']],
 Edgar:[['Пополняет заряд ульты на 30 пунктов.','Даёт щит на 1,5 секунды.'],['Удары восстанавливают 240 здоровья вместо 160.','Приземление после ульты наносит 2000 урона вместо 1600.']],
 El_Primo:[['Следующая серия ударов ненадолго замедляет противников.','Ускоряет движение на 2 секунды.'],['Увеличивает радиус приземления ульты до 145.','После приземления ульты восстанавливает 650 здоровья.']],
 Bull:[['Восстанавливает до 850 здоровья.','Останавливает рывок и замедляет ближайших врагов.'],['При здоровье ниже 40% атаки перезаряжаются быстрее.','Даёт щит на время рывка.']],
 Poco:[['Даёт союзникам рядом три лечебных импульса.','Снимает оглушение и замедление с себя и союзников рядом.'],['Обычная волна лечит задетых союзников на 420.','Ульта наносит противникам в конусе 750 урона.']],
 Sandy:[['Восстанавливает 900 здоровья внутри своей бури.','Следующая песчаная волна замедляет цели на 1,5 секунды.'],['Буря периодически наносит врагам 360 урона.','Расширяет радиус бури до 175.']],
 Emz:[['Отталкивает ближайших врагов.','Следующий залп наносит больше урона целям на расстоянии от 115.'],['Аура лечит на 120 за каждого задетого противника.','Аура замедляет цели.']],
 Max:[['Ускоряет движение на 2 секунды.','Восстанавливает один заряд атаки.'],['Пока Макс бежит, атаки перезаряжаются быстрее.','Ускорение от ульты действует на секунду дольше.']],
 Rosa:[['Восстанавливает 750 здоровья рядом с укрытием.','Замедляет ближайших видимых противников на 1,5 секунды.'],['Щит ульты действует на секунду дольше.','Удары под щитом наносят на 30% больше урона.']],
 Leon:[['На секунду скрывает Леона от противников.','Первый снаряд следующей очереди замедляет цель.'],['Под маскировкой Леон движется на 25% быстрее.','Восстанавливает 150 здоровья каждые полсекунды маскировки.']],
 Jessie:[['Ремонтирует турель на 1100.','Турель стреляет чаще в течение 3 секунд.'],['Энергетический шар отскакивает к более далёким целям.','Турель получает 1000 дополнительного здоровья.']],
 Nita:[['Медведь оглушает ближайших противников.','Медведь получает щит на 2 секунды.'],['Медведь атакует чаще.','Когда медведь наносит урон, Нита восстанавливает 160 здоровья.']],
 Pam:[['Станция мгновенно лечит союзников в зоне на 720.','На 3 секунды ускоряет импульсы станции.'],['Увеличивает радиус станции до 122.','Импульсы станции лечат на 780 вместо 600.']],
 Bo:[['Запускает короткий отсчёт у уже установленных ловушек.','Следующий залп замедляет цели на секунду.'],['Ловушки активируются через четверть секунды после установки.','Увеличивает радиус ловушек ульты до 75.']],
 Tick:[['Даёт щит на 1,5 секунды.','Следующая атака разбрасывает пять зарядов.'],['Обычные заряды остаются на поле на секунду дольше.','У призыва ульты на 800 больше здоровья.']],
 Barley:[['Создаёт лечебное поле для себя и союзников.','Следующая обычная лужа замедляет противников.'],['Обычная лужа наносит на 100 больше урона за импульс.','После приземления обычного броска восстанавливает 200 здоровья.']],
 Fang:[['Следующий удар или бросок кроссовка оглушает на секунду.','Даёт короткий щит перед сближением.'],['Следующее звено ульты ищет цель в радиусе 210.','Ближний удар восстанавливает 180 здоровья при попадании.']],
 Kit:[['Маскируется на две секунды вне сцепки. Атака раскрывает позицию.','В сцепке с союзником лечит его на 900.'],['Лечение союзника в сцепке усиливается до 525 за импульс.','Первый удар при приземлении на врага наносит 1250.']],
 Gale:[['Выпускает короткий порыв, который отталкивает ближайших врагов.','Следующий залп замедляет цели на 1,5 секунды.'],['Враги, которых ульта прижала к стене, оглушаются на секунду.','Ульта действует на более широкой полосе.']],
 Bea:[['Ставит на 3 секунды поле, которое замедляет врагов рядом.','Готовит усиленный выстрел, если заряд ещё не накоплен.'],['Усиленный выстрел летит на 25% быстрее.','Ульта замедляет задетых противников на 2 секунды.']],
 Bonnie:[['Ускоряет перезарядку пушки на 3 секунды.','В пешей форме отталкивает ближайших противников.'],['Прыжок из пушки летит на 25% дальше.','Попадание пешей атакой восстанавливает 90 здоровья.']],
 Surge:[['На 5 секунд повышает уровень атак на одну ступень.','Расходует один заряд атаки и на 2 секунды включает щит.'],['Снаряд распадается на осколки при попадании в стену.','На максимальном уровне осколки летят на 30% дальше.']],
 Piper:[['Стреляет по ближайшему видимому врагу, замедляет и отталкивает его.','Следующая пуля доворачивает к цели.'],['Выстрел из укрытия наносит на 25% больше урона.','Попадание возвращает 0,4 заряда атаки.']],
 Frank:[['Снимает оглушение и даёт иммунитет на 2 секунды.','Следующий удар молотом притягивает цель и наносит на 35% больше урона.'],['Устранение усиливает удары на 25% на 8 секунд.','Увеличивает запас здоровья на 15%.']]
});
const tlbsLoadouts={Nani:[['Отзыв дрона','Защитный контур'],['Сильный контакт','Быстрый полёт']],Tara:[['Импульс карт','Тяжёлая колода'],['Широкое притяжение','Сильный разлом']],Gene:[['Тёплый свет','Свободное движение'],['Лечение при захвате','Усиленные осколки']],Colette:[['Точный расчёт','Плотная обложка'],['Сильное возвращение','Передышка после рывка']],Buzz:[['Запас заряда','Полевой ремонт'],['Дальний захват','Долгая остановка']],Cordelius:[['Липкие споры','Досрочный выход'],['Быстрая подача в тени','Долгая тень']],Bibi:[['Глоток перед боем','Липкий пузырь'],['Свободный шаг','Защитный замах']],Rico:[['Веер отскоков','Восстановление от стены'],['Сильный рикошет','Долгий полёт']],Spike:[['Игольчатое кольцо','Защитная оболочка'],['Частые иглы','Восстановление в зоне']],Darryl:[['Круговой залп','Быстрая подача'],['Защищённый перекат','Сильный таран']],Mortis:[['Дальний выпад','Запас сил'],['После победы','Сильнее стая']],Stu:[['Импульс заряда','Защитный буфер'],['Длинный рывок','Мягкая посадка']],Shelly:[['Плотный залп','Защитная стойка'],['Сдерживающий удар','Ближний бой']],Colt:[['Запасной магазин','Длинная очередь'],['Быстрый ритм','Дальний выстрел']],Brock:[['Тяжёлая ракета','Быстрый отход'],['Быстрая ракета','Широкий взрыв']],Edgar:[['Рывок заряда','Плотный шарф'],['Восстановление за удар','Тяжёлое приземление']],El_Primo:[['Сбить шаг','Выход на ринг'],['Широкий удар','Второй раунд']],Bull:[['Передышка','Резкое торможение'],['Последний резерв','Защита на разгоне']],Poco:[['Лечебный мотив','Чистый аккорд'],['Поддержка волной','Громкий финал']],Sandy:[['Передышка в буре','Тяжёлый песок'],['Песчаный ожог','Широкая буря']],Emz:[['Вытеснение','Плотное облако'],['Обратная подпитка','Липкая аура']],Max:[['Ускорение с места','Запас энергии'],['Бег и перезарядка','Продлённый разгон']],Rosa:[['Передышка у укрытия','Цепкие побеги'],['Долгая защита','Усиленный удар']],Leon:[['Короткое исчезновение','Тормозящий диск'],['Тихий спринт','Восстановление в тени']],Jessie:[['Ремонт на месте','Перегрузка'],['Дальний отскок','Укреплённая турель']],Nita:[['Топот','Защита медведя'],['Быстрые лапы','Взаимная поддержка']],Pam:[['Первая помощь','Частый импульс'],['Расширенная зона','Усиленное лечение']],Bo:[['Общий сигнал','Связующий залп'],['Быстрая готовность','Широкий охват']],Tick:[['Защитный корпус','Широкий разброс'],['Долгий дозор','Усиленный корпус']],Barley:[['Скорая помощь','Липкая смесь'],['Крепкая смесь','Медицинская порция']],Fang:[['Сбить ритм','Защитная стойка'],['Дальний перехват','Второе дыхание']],Kit:[['Тихие лапы','Перевязка'],['Заботливый спутник','Точное приземление']],Gale:[['Обратная тяга','Морозный залп'],['Прижать к стене','Широкий фронт']],Bea:[['Пчелиное поле','Запасной заряд'],['Быстрое жало','Вязкий рой']],Bonnie:[['Быстрая подача','Расчистка'],['Дальний прыжок','Полевой ремонт']],Surge:[['Форсаж','Обмен энергии'],['Рикошетный разлом','Дальний каскад']],Griff:[['Piggy Bank','Coin Shower'],['Keep the Change','Business Resilience']],Dynamike:[['Fidget Spinner','Satchel Charge'],['Dyna-Jump','Demolition']],Chester:[['Spicy Dice','Candy Beans'],["Single Bell O Mania","Sneak Peek"]],Piper:[['Auto Aimer','Homemade Recipe'],['Ambush','Snappy Sniping']],Crow:[['Defense Booster','Slowing Toxin'],['Extra Toxic','Carrion Crow']],Frank:[['Active Noise Canceling','Irresistible Attraction'],['Power Grab','Sponge']]};
for(const [fighter,[gadgets,powers,gadgetInfo,powerInfo]] of Object.entries(arenaLoadouts)){
    tlbsLoadouts[fighter]=[gadgets,powers];
    tlbsAbilityDescriptions[fighter]=[gadgetInfo,powerInfo];
}
function tlbsLoadoutMenu(){const kit=tlbsLoadouts[current];for(const [i,id] of ['gadget-choice','passive-choice'].entries()){const el=document.getElementById(id);if(!el)continue;el.replaceChildren();for(const [n,name] of (kit?.[i]||['Не реализовано']).entries()){const opt=document.createElement('option');opt.value=String(n);opt.textContent=name;el.append(opt);}try{el.value=localStorage.getItem('tlbs.loadout.'+current+'.'+id)||'0';}catch{}let info=document.getElementById(id+'-description');if(!info){info=document.createElement('small');info.id=id+'-description';info.style.cssText='display:block;color:#b9c8df;font-size:12px;line-height:1.5;margin:6px 0 12px';el.insertAdjacentElement('afterend',info);}const describe=()=>{info.textContent=tlbsAbilityDescriptions[current]?.[i]?.[Number(el.value)]||'Способность пока не реализована.';};describe();el.onchange=()=>{try{localStorage.setItem('tlbs.loadout.'+current+'.'+id,el.value);}catch{}describe();};}}
const tlbsGadgetIcons=Object.fromEntries(Object.entries({
 recall:'M20 6H8a5 5 0 0 0 0 10h8m-5-4 5 4-5 4',
 contour:'M4 4h16v12l-8 5-8-5zM8 9h8',
 cards:'M7 4h12v16H7zM4 8v12m7-8 2-3 2 3-2 3z',
 deck:'M4 7h13v12H4zM8 4h12v12M8 12h5',
 lampAid:'M3 17h18l-3 3H6zM12 5v8M8 9h8',
 freeGene:'M4 12h16m-4-5 4 5-4 5M8 5v14',
 ledger:'M5 4h14v16H5zM8 8h8m-7 8 6-5',
 bookGuard:'M4 5h16v14H4zM7 5v14m4-7h6',
 buoy:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
 hookAid:'M5 5h7v10a4 4 0 0 0 8 0m-3-7v6m-3-3h6',
 spores:'M6 15a3 3 0 1 1 0-6m6 9a3 3 0 1 1 0-6m6-3a3 3 0 1 1 0-6',
 exitRealm:'M5 20V4h9v6m-3 4h10m-4-4 4 4-4 4',
 bubbleAid:'M4 8h16v12H4zM9 8V4h6v4m-6 6h6m-3-3v6',
 tack:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM7 10l5 5 5-5',
 ricochet:'M3 17l9-11 9 11m-5 0h5v-5',
 reboundAid:'M3 8h8l-5 8h14m-3-3v6m-3-3h6',
 needles:'M12 2v20M2 12h20M5 5l14 14M5 19 19 5',
 cactusShield:'M12 3 20 6v8l-8 7-8-7V6zM12 8v8m-4-4h8',
 radial:'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4',
 barrel:'M5 6q7-4 14 0v12q-7 4-14 0zM5 9h14M5 15h14',
 lunge:'M3 16h6l5-8h7m-4-4 4 4-4 4',
 vigor:'M4 18h16M5 14l4-7 4 7 4-7 3 3',
 impulse:'M13 3 5 13h6l-1 8 9-12h-6z',
 buffer:'M4 5h16v11l-8 5-8-5zM9 11h6',
 focusShot:'M3 12h17m-8-4 8 4-8 4M3 8v8',
 coverStep:'M5 18V6h8v12M16 7l5 5-5 5',
 quickClip:'M7 4h10v16H7zM10 8h4m-4 4h4m-4 4h4',
 extraRound:'M3 8h13M3 12h17M3 16h13m2-2v4m-2-2h4',
 heavyOrb:'m4 19 5-9 9-6-2 11-8 5zM15 9l1 2',
 retreat:'M20 6H8m-5 6h14m-6 6h9M6 9l-3 3 3 3',
 scarf:'M5 5h14v5H5zm10 5v9l-4-2v-7',
 chargeMeter:'M4 19h16M6 15l4-5 3 2 5-7',
 gloves:'M5 19V9l4-3 7 2 2 4-4 7z',
 ringRush:'M4 7h8l-6 5h9l-7 5h12',
 bullAid:'M4 7h16v12H4zM9 13h6m-3-3v6',
 brake:'M8 4h8l4 4v8l-4 4H8l-4-4V8zM8 12h8',
 melody:'M9 18V5l10-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0zm10-2a3 2 0 1 1-6 0 3 2 0 0 1 6 0z',
 cleanse:'M3 13h5l3-8 3 15 3-7h4',
 dunes:'M3 18q5-11 10-3 4-5 8 3M14 6h5m-2.5-2.5v5',
 sand:'M4 8h16M6 12h12M8 16h8m-5 4h2',
 repelEmz:'M12 5v14M9 12H3m3-3-3 3 3 3m9-3h6m-3-3 3 3-3 3',
 cloud:'M6 16a4 4 0 1 1 1-8 5 5 0 0 1 9 1 4 4 0 1 1 2 7z',
 sprint:'m2 8 6 4-6 4m8-8 6 4-6 4m8-8 4 4-4 4',
 reserve:'M5 7h12v10H5zM17 10h3v4h-3M9 12h4m-2-2v4',
 coverHeal:'M3 20V7h8v13M13 9h8m-4-4v8',
 roots:'M12 3v9m0 0L5 20m7-8 7 8M8 6l4 4 4-4',
 veil:'M3 12c4-7 14-7 18 0-4 7-14 7-18 0ZM4 20 20 4',
 disc:'m12 3 2 6 7 3-7 2-2 7-3-7-6-2 6-3z',
 repair:'M4 20 14 10m0 0 1-6 5-1 1 5-5 3m-5-1L4 17v3',
 rapid:'M8 3h8l-4 7h6l-9 11 2-9H5z',
 stomp:'M5 15h14M3 19h18M7 12l3-8 6 2 1 6',
 bearShield:'M12 3 20 6v7l-8 8-8-8V6zM8 11h8m-4-4v8',
 aid:'M5 7h14v13H5zM9 7V4h6v3m-6 7h6m-3-3v6',
 pulse:'M2 12h5l3-7 4 14 3-7h5',
 signal:'M4 17h16M8 13l4-9 4 9zM12 7v3',
 tether:'M4 20 20 4M8 5h11v11M3 11l4-4m6 14 4-4',
 shell:'M4 8 12 4l8 4v7l-8 5-8-5zM8 10h8',
 spread:'M12 20V4m0 16L4 8m8 12 8-12',
 remedy:'M8 3h8v5l3 4v8H5v-8l3-4zM9 14h6m-3-3v6',
 sticky:'M12 3c-3 5-7 8-7 12a7 7 0 0 0 14 0c0-4-4-7-7-12zM8 15l3 2',
 kickStun:'m3 15 6-2 3-8 4 2-2 7 7 2v3H3z',
 stance:'M4 17h16M6 14l3-8 3 6 3-6 3 8',
 paw:'M4 13a2 2 0 1 0 0-4m5 1a2 2 0 1 0 0-4m6 4a2 2 0 1 0 0-4m5 7a2 2 0 1 0 0-4M7 19c0-7 10-7 10 0z',
 bandage:'M4 14 14 4l6 6-10 10zM10 11l3 3m0-6 3 3',
 gust:'M3 9h12c5 0 5-5 1-5M3 13h17M3 17h10c4 0 4 4 1 4',
 frost:'M12 3v18M4 7l16 10M4 17 20 7',
 hive:'M12 2 21 7v10l-9 5-9-5V7zM8 10h8m-8 4h8',
 beeCharge:'M13 2 5 13h6l-1 9 9-12h-7z',
 reload:'M4 10a8 8 0 1 1 1 8m-1-8V4m0 6h6M12 8v4l3 2',
 push:'M12 12H3m3-3-3 3 3 3m6-3h9m-3-3 3 3-3 3M12 5v14',
 overdrive:'M4 18l5-6 4 3 7-9m-5 0h5v5',
 capacitor:'M7 4v16m10-16v16M3 12h4m10 0h4M10 8h4m-4 8h4',
 repel:'M4 12h15m-5-5 5 5-5 5M4 5v14',
 guide:'M3 19c10 0 6-14 16-14m-5-2h7v7',
 guard:'m12 3 7 3v6c0 4-4 7-7 9-3-2-7-5-7-9V6zM9 12h6',
 pull:'M3 8l5 4-5 4m18-8-5 4 5 4M8 12h8'
}).map(([name,d])=>[name,'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>']));
let tlbsGadgetAim=null;
function tlbsUseGadget(angleOverride){if(window.roomCountdown?.()>0||!gameActive||p.out||match.finished||!(p.gadgetUses>0)||p.gadgetCooldown>0)return;const second=p.gadgetChoice==='1';
    if(Object.hasOwn(arenaLoadouts,current)){
        const angle=Number.isFinite(angleOverride)?angleOverride:aimPoint?Math.atan2(aimPoint.y,aimPoint.x):angleTo(enemy);
        if(!arenaGadget(second,angle))return;
        p.gadgetFlash=24;emitSkinFx("gadget",p);p.gadgetUses--;p.gadgetCooldown=300;updateUI();return;
    }
    if(current==='Dynamike'){if(second)p.satchel=true;else{p.speedMult=1.2;p.boostTimer=120;for(let i=0;i<12;i++)spawnBarleyBottle(i*Math.PI/6,70+i%3*45,'boom',false);}}else if(current==='Chester'){if(!second){if(ultCharge<100)return;p.jackpot=((p.jackpot||0)+1+Math.floor(Math.random()*4))%5;}else{const r=Math.floor(Math.random()*3);if(r===0){p.speedMult=1.25;p.boostTimer=300;}else if(r===1)p.candyReload=300;else p.candyDamage=300;}}else if(current==='Griff'){if(second)p.griffExtra=true;else {const a=Number.isFinite(angleOverride)?angleOverride:aimPoint?Math.atan2(aimPoint.y,aimPoint.x):joyR.active?Math.atan2(joyR.cy-joyR.y,joyR.cx-joyR.x):Math.atan2(enemy.y-p.y,enemy.x-p.x);zones.push({x:p.x,y:p.y,sx:p.x,sy:p.y,tx:Math.max(22,Math.min(tlbsWorld.width-22,p.x+Math.cos(a)*180)),ty:Math.max(22,Math.min(tlbsWorld.height-22,p.y+Math.sin(a)*180)),type:'griffPiggy',r:90,life:144});};}else if(current==='Crow'){if(second){for(const t of combatTargets()){if(!tlbsCrowPoison.has(t)||t.safe||t.spawnShield)continue;t.slow=Math.max(t.slow||0,210);}}else p.shield=180;}
    else if(current==='Piper'){
        if(second)p.piperGuide=true;
        else {
            const target=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&!t.altitude&&dist(p,t)<=230&&visibleTo(p,t))
                .sort((a,b)=>dist(p,a)-dist(p,b))[0];
            if(!target)return;
            const angle=angleTo(target);
            const survived=target.hp>420;
            hitEnemy(420,false,target);
            if(survived&&!target.out){target.slow=90;moveOnPitch(target,Math.cos(angle)*45,Math.sin(angle)*45);}
        }
    }else if(current==='Frank'){
        if(second)p.frankPull=true;
        else {p.stun=0;p.frankGuard=120;}
    }else if(current==='Bea'){
        if(second){if(p.beeCharge)return;p.beeCharge=true;}
        else zones.push({x:p.x,y:p.y,r:110,type:'beeField',life:180});
    }else if(current==='Bonnie'){
        if(second){
            if(!p.bonnieOnFoot)return;
            for(const target of combatTargets()){
                if(target.safe||target.spawnShield||target.altitude||dist(p,target)>120||!visibleTo(p,target))continue;
                const angle=angleTo(target);
                moveOnPitch(target,Math.cos(angle)*55,Math.sin(angle)*55);
            }
        }else{
            if(p.bonnieOnFoot)return;
            p.bonnieReload=180;
        }
    }else if(current==='Surge'){
        if(second){if(ammo<1)return;ammo--;p.shield=Math.max(p.shield,120);}
        else {if(surgeAttackLevel()>=4)return;p.surgeOverdrive=300;}
    }else if(current==='Fang'){
        if(second)p.shield=Math.max(p.shield,75);
        else {if(p.fangStun)return;p.fangStun=true;}
    }else if(current==='Kit'){
        if(second){
            const ally=p.attachment?.ally&&p.attachment.target;
            if(!ally||ally.out||ally.hp>=ally.maxHp)return;
            ally.hp=Math.min(ally.maxHp,ally.hp+900);
        }else{
            if(p.attachment||p.hiddenTicks>0)return;
            p.hiddenTicks=120;
        }
    }else if(current==='Gale'){
        if(second){if(p.galeFrost)return;p.galeFrost=true;}
        else for(const t of combatTargets()){
            if(t.safe||t.spawnShield||t.altitude||dist(p,t)>120||!visibleTo(p,t))continue;
            const a=angleTo(t);
            for(let i=0;i<7;i++)moveOnPitch(t,Math.cos(a)*8,Math.sin(a)*8);
            t.x=Math.max(22,Math.min(tlbsWorld.width-22,t.x));
            t.y=Math.max(22,Math.min(tlbsWorld.height-22,t.y));
        }
    }else if(current==='Bo'){
        if(second){if(p.boBind)return;p.boBind=true;}
        else {
            const traps=zones.filter(z=>z.type==='boMine');
            if(!traps.length)return;
            for(const trap of traps){trap.arm=0;trap.fuse=Math.min(trap.fuse||6,6);}
        }
    }else if(current==='Tick'){
        if(second){if(p.tickSpread)return;p.tickSpread=true;}
        else p.shield=Math.max(p.shield,90);
    }else if(current==='Barley'){
        if(second){if(p.barleySticky)return;p.barleySticky=true;}
        else zones.push({x:p.x,y:p.y,r:105,type:'barleyAid',life:180});
    }else if(current==='Jessie'){
        const turret=zones.find(z=>z.type==='turret'&&z.hp>0);
        if(!turret)return;
        if(second)turret.overclock=180;
        else {if(turret.hp>=turret.maxHp)return;turret.hp=Math.min(turret.maxHp,turret.hp+1100);}
    }else if(current==='Nita'){
        const bear=zones.find(z=>z.type==='bear'&&z.hp>0);
        if(!bear)return;
        if(second)bear.guard=120;
        else {
            const targets=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&!t.altitude&&dist(t,bear)<=95&&visibleTo(bear,t));
            if(!targets.length)return;
            for(const target of targets)target.stun=Math.max(target.stun||0,60);
        }
    }else if(current==='Pam'){
        const station=zones.find(z=>z.type==='station'&&z.hp>0);
        if(!station)return;
        if(second)station.overclock=180;
        else healAtStation(station,720);
    }else if(current==='Max'){
        if(second){
            if(ammo>=BRAWLERS.Max.maxAmmo)return;
            ammo=Math.min(BRAWLERS.Max.maxAmmo,ammo+1);
        }else{
            p.speedMult=Math.max(p.speedMult,1.35);
            p.boostTimer=Math.max(p.boostTimer,120);
        }
    }else if(current==='Rosa'){
        if(second){
            const targets=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&!t.altitude&&dist(p,t)<=155&&visibleTo(p,t));
            if(!targets.length)return;
            for(const target of targets)target.slow=Math.max(target.slow||0,90);
        }else{
            if(!nearCover(p)||p.hp>=p.maxHp)return;
            p.hp=Math.min(p.maxHp,p.hp+750);
        }
    }else if(current==='Leon'){
        if(second){if(p.leonSnare)return;p.leonSnare=true;}
        else {
            if(p.hiddenTicks>0)return;
            p.hiddenTicks=60;
        }
    }else if(current==='Poco'){
        if(second){
            const affected=playerAllies().filter(a=>dist(p,a)<=140&&(a.stun>0||a.slow>0));
            if(!affected.length)return;
            for(const ally of affected){ally.stun=0;ally.slow=0;}
        }else zones.push({x:p.x,y:p.y,r:130,type:'pocoAid',life:90});
    }else if(current==='Sandy'){
        if(second){if(p.sandySlow)return;p.sandySlow=true;}
        else{
            if(p.hp>=p.maxHp||!zones.some(z=>z.type==='sandstorm'&&dist(z,p)<=z.r))return;
            p.hp=Math.min(p.maxHp,p.hp+900);
        }
    }else if(current==='Emz'){
        if(second){if(p.emzDense)return;p.emzDense=true;}
        else for(const target of combatTargets()){
            if(target.safe||target.spawnShield||target.altitude||dist(p,target)>110||!visibleTo(p,target))continue;
            const a=angleTo(target);
            for(let i=0;i<6;i++)moveOnPitch(target,Math.cos(a)*8,Math.sin(a)*8);
            target.x=Math.max(22,Math.min(tlbsWorld.width-22,target.x));
            target.y=Math.max(22,Math.min(tlbsWorld.height-22,target.y));
        }
    }else if(current==='Edgar'){
        if(second)p.shield=Math.max(p.shield,90);
        else {
            if(ultCharge>=100)return;
            ultCharge=Math.min(100,ultCharge+30);
        }
    }else if(current==='El_Primo'){
        if(second){
            p.speedMult=Math.max(p.speedMult,1.3);
            p.boostTimer=Math.max(p.boostTimer,120);
        }else {if(p.primoSnare)return;p.primoSnare=true;}
    }else if(current==='Bull'){
        if(second){
            if(p.motion?.fighter!=='Bull')return;
            p.motion=null;p.isFlying=false;p.altitude=0;
            for(const target of combatTargets()){
                if(!target.safe&&!target.spawnShield&&!target.altitude&&dist(p,target)<=100&&visibleTo(p,target))target.slow=Math.max(target.slow||0,100);
            }
        }else{
            if(p.hp>=p.maxHp)return;
            p.hp=Math.min(p.maxHp,p.hp+850);
        }
    }else if(current==='Shelly'){
        if(second)p.shield=Math.max(p.shield,60);
        else {if(p.shellyFocus)return;p.shellyFocus=true;}
    }else if(current==='Colt'){
        if(second){if(p.coltExtra)return;p.coltExtra=true;}
        else {
            if(ammo>=BRAWLERS.Colt.maxAmmo)return;
            ammo=Math.min(BRAWLERS.Colt.maxAmmo,ammo+1);
        }
    }else if(current==='Brock'){
        if(second){
            p.speedMult=Math.max(p.speedMult,1.3);
            p.boostTimer=Math.max(p.boostTimer,120);
        }else {if(p.brockHeavy)return;p.brockHeavy=true;}
    }else if(current==='Darryl'){
        if(second)p.rapidLoad=180;
        else for(let i=0;i<8;i++){
            spawnBullet(i*Math.PI/4,12,16,true,5);
            bullets.at(-1).damage=300;
        }
    }else if(current==='Mortis'){
        if(second)p.rapidLoad=180;
        else {if(p.mortisReach)return;p.mortisReach=true;}
    }else if(current==='Stu'){
        if(second)p.shield=Math.max(p.shield,60);
        else {
            if(ultCharge>=100)return;
            ultCharge=Math.min(100,ultCharge+35);
        }
    }else if(current==='Bibi'){
        if(second){if(p.bibiSticky)return;p.bibiSticky=true;}
        else{
            if(p.hp>=p.maxHp)return;
            p.hp=Math.min(p.maxHp,p.hp+750);
        }
    }else if(current==='Rico'){
        if(second){if(p.ricoRepair)return;p.ricoRepair=true;}
        else for(let i=0;i<6;i++){
            spawnBullet(i*Math.PI/3,12,17,true,5,'bounce');
            bullets.at(-1).damage=270;
        }
    }else if(current==='Spike'){
        if(second)p.shield=Math.max(p.shield,90);
        else for(let i=0;i<8;i++){
            spawnBullet(i*Math.PI/4,11,14,true,4,'thorn');
            bullets.at(-1).damage=260;
        }
    }else if(current==='Nani'){
        if(second)p.shield=Math.max(p.shield,90);
        else {if(!pip.active)return;pip.active=false;}
    }else if(current==='Tara'){
        if(second){if(p.taraHeavy)return;p.taraHeavy=true;}
        else{
            const nearby=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&!t.altitude&&dist(p,t)<=140&&visibleTo(p,t));
            if(!nearby.length)return;
            for(const target of nearby)target.slow=Math.max(target.slow||0,60);
        }
    }else if(current==='Gene'){
        if(second){
            if(!p.stun&&!p.slow)return;
            p.stun=0;p.slow=0;
        }else{
            const allies=playerAllies().filter(a=>a.hp<a.maxHp&&dist(p,a)<=135);
            if(!allies.length)return;
            for(const ally of allies)ally.hp=Math.min(ally.maxHp,ally.hp+500);
        }
    }else if(current==='Colette'){
        if(second)p.shield=Math.max(p.shield,90);
        else {if(p.coletteHeavy)return;p.coletteHeavy=true;}
    }else if(current==='Buzz'){
        if(second){if(p.buzzRepair)return;p.buzzRepair=true;}
        else {if(ultCharge>=100)return;ultCharge=Math.min(100,ultCharge+30);}
    }else if(current==='Cordelius'){
        if(second){if(!realm)return;realm=null;}
        else {if(p.cordSlow)return;p.cordSlow=true;}
    }else return;
    p.gadgetFlash=24;
    emitSkinFx("gadget",p);
    p.gadgetUses--;p.gadgetCooldown=300;updateUI();}
// Chester's five existing super variants, in rosterSuper order.
const chesterSuperIcons=[['💣','Взрыв'],['☠','Ядовитое облако'],['✦','Оглушение'],['✹','Леденцовая зона'],['✚','Лечение']];
function tlbsSuperIcon(){return current==='Chester'&&ultCharge>=100?chesterSuperIcons[p.jackpot||0][0]:'★';}
const tlbsHitEffects=[];
function tlbsActorHUD(a,local=false){
 if(!a||a.out||!Number.isFinite(a.hp)||!a.maxHp)return;
 const point=local&&renderPlayer?renderPlayer:a;
 const x=point.x,y=point.y-(point.altitude||0)-53,w=72;
 ctx.save();ctx.fillStyle='#142033';ctx.fillRect(x-w/2,y,w,9);ctx.fillStyle=local?'#79ef9d':'#ff797d';ctx.fillRect(x-w/2+1,y+1,(w-2)*Math.max(0,Math.min(1,a.hp/a.maxHp)),7);
 ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.strokeStyle='#142033';ctx.lineWidth=3;ctx.fillStyle='#fff';ctx.strokeText(Math.ceil(Math.max(0,a.hp)),x,y-4);ctx.fillText(Math.ceil(Math.max(0,a.hp)),x,y-4);
 if(local){const max=current==='Inertia'||current==='Rytma'?0:BRAWLERS[current].maxAmmo||3,step=w/Math.max(1,max);for(let i=0;i<max;i++){ctx.fillStyle='#182333';ctx.fillRect(x-w/2+i*step,y+12,step-2,7);ctx.fillStyle='#ffb75b';ctx.fillRect(x-w/2+i*step,y+12,(step-2)*Math.max(0,Math.min(1,ammo-i)),7);}if(ultCharge>0){ctx.fillStyle='#172033';ctx.fillRect(x-w/2,y+22,w,4);ctx.fillStyle=ultCharge>=100?'#ffe45e':'#71c9ff';ctx.fillRect(x-w/2,y+22,w*Math.min(1,ultCharge/100),4);if(ultCharge>=100){ctx.fillStyle='#ffe45e';ctx.fillText(tlbsSuperIcon(),x+w/2+12,y+25);}}}
 if(!local&&a.botCharge>0){ctx.fillStyle='#172033';ctx.fillRect(x-w/2,y+12,w,4);ctx.fillStyle=a.botCharge>=100?'#ffc861':'#f38c72';ctx.fillRect(x-w/2,y+12,w*a.botCharge/100,4);}
 if(!local&&(a.botFlash>0||a.botShield>0)){
  ctx.strokeStyle=a.botShield>0?'#8cdbc7':'#ffc861';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(a.x,a.y+14,23+(a.botFlash||0)*.3,11,0,0,Math.PI*2);ctx.stroke();
 }
 ctx.restore();
}
function tlbsPaintHits(){const now=performance.now();for(let i=tlbsHitEffects.length-1;i>=0;i--){const f=tlbsHitEffects[i],u=(now-f.born)/650;if(u>=1){tlbsHitEffects.splice(i,1);continue;}if(!inViewport(f.x,f.y,100))continue;ctx.save();ctx.globalAlpha=1-u;ctx.strokeStyle='#fff3c4';ctx.lineWidth=3;for(let j=0;j<6;j++){const a=j*Math.PI/3,r=12+u*38;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r);ctx.lineTo(f.x+Math.cos(a)*(r+10),f.y+Math.sin(a)*(r+10));ctx.stroke();}ctx.font='bold 19px system-ui';ctx.textAlign='center';ctx.strokeStyle='#172033';ctx.lineWidth=4;ctx.fillStyle='#fff2a5';ctx.strokeText('-'+f.damage,f.x,f.y-24-u*40);ctx.fillText('-'+f.damage,f.x,f.y-24-u*40);ctx.restore();}}
// Gameplay camera utility: preserve the arena while resizing the viewport.
const TLBS_MAP_SIZES={duel:[1200,1200],standard:[2400,1800],large:[3200,2400]};
let tlbsWorld={width:2400,height:1800},tlbsCamera={x:0,y:0},tlbsMapWalls=[];
function tlbsConfigureMap(mode){
 const size=mode==='duel'?TLBS_MAP_SIZES.duel:['solo','duo'].includes(mode)?TLBS_MAP_SIZES.large:TLBS_MAP_SIZES.standard;
 tlbsWorld={width:size[0],height:size[1]};
}
function tlbsDestroyCover(x,y,r){
 if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(r)||r<0)return 0;
 let destroyed=0;
 // Keep the arena's collision wall reference synchronized with the rendered map.
 for(let i=tlbsMapWalls.length-1;i>=0;i--){
  const w=tlbsMapWalls[i];
  const nearX=Math.max(w.x,Math.min(x,w.x+w.w));
  const nearY=Math.max(w.y,Math.min(y,w.y+w.h));
  if((nearX-x)**2+(nearY-y)**2<=r*r){tlbsMapWalls.splice(i,1);destroyed++;}
 }
 return destroyed;
}
function tlbsBuildMap(mode){
 const blocks=mode==='duel'?[[.24,.33,.16,25],[.61,.66,.16,25]]:mode==='ball'?[[.12,.28,.2,25],[.68,.28,.2,25],[.12,.70,.2,25],[.68,.70,.2,25]]:[[.15,.28,.18,26],[.67,.28,.18,26],[.15,.72,.18,26],[.67,.72,.18,26]];
 const extra={knockout:[[.35,.42,.12,35],[.53,.58,.12,35]],gems:[[.25,.47,.12,38],[.63,.47,.12,38]],solo:[[.32,.36,.1,40],[.58,.64,.1,40],[.45,.48,.1,30]],duo:[[.28,.45,.12,35],[.60,.55,.12,35]],heist:[[.38,.22,.24,30],[.38,.78,.24,30]],zone:[[.26,.5,.12,35],[.62,.5,.12,35]]};
 blocks.push(...(extra[mode]||[]));
 tlbsMapWalls=blocks.map(([x,y,w,h])=>({x:x*tlbsWorld.width,y:y*tlbsWorld.height,w:w*tlbsWorld.width,h}));
}
function arenaZoom(){
 return touchControls?Math.min(1,Math.max(.46,Math.min(canvas.width/690,canvas.height/660))):1;
}
function arenaView(){
 const zoom=arenaZoom();
 return {width:canvas.width/zoom,height:canvas.height/zoom};
}
function tlbsFollowCamera(snap=false,focus=p,elapsed=1000/60){
 const view=arenaView();
 const x=Math.max(0,Math.min(Math.max(0,tlbsWorld.width-view.width),focus.x-view.width/2));
 const y=Math.max(0,Math.min(Math.max(0,tlbsWorld.height-view.height),focus.y-view.height/2));
 const t=snap?1:1-Math.pow(.85,elapsed/(1000/60));
 tlbsCamera.x+=(x-tlbsCamera.x)*t;tlbsCamera.y+=(y-tlbsCamera.y)*t;
}
function tlbsMiniMap(){
 const c=document.getElementById('minimap');if(!c)return;
 const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);
 g.fillStyle='#172b3d';g.fillRect(0,0,c.width,c.height);
 for(const r of tlbsMapWalls){g.fillStyle='#8095a0';g.fillRect(r.x/tlbsWorld.width*c.width,r.y/tlbsWorld.height*c.height,r.w/tlbsWorld.width*c.width,Math.max(2,r.h/tlbsWorld.height*c.height));}
 const actors=arena?.actors||[p,enemy];
 for(const a of actors){
  if(a.out)continue;
  g.fillStyle=a===p?'#ffed9c':a.team===0?'#74d1fa':'#ff8692';
  g.beginPath();g.arc(a.x/tlbsWorld.width*c.width,a.y/tlbsWorld.height*c.height,a===p?4:3,0,7);g.fill();
 }
 if(arena?.ball&&Number.isFinite(arena.ball.x)){g.fillStyle='#fff';g.fillRect(arena.ball.x/tlbsWorld.width*c.width-2,arena.ball.y/tlbsWorld.height*c.height-2,4,4)}
 g.strokeStyle='#ffffffa0';g.strokeRect(tlbsCamera.x/tlbsWorld.width*c.width,tlbsCamera.y/tlbsWorld.height*c.height,arenaView().width/tlbsWorld.width*c.width,arenaView().height/tlbsWorld.height*c.height);
}
    let superFx=null, attackFx=[];
    let enemyAI = false;
    let activePin = { type: '', timer: 0, scale: 0 };
    let enemyPin = { type: '', timer: 0, scale: 0 };
    let current = 'Shelly', ultCharge = 0, isUltReady = false, gameActive = false;
    let ammo = 3, p = { x: 0, y: 0, scale: 1, isFlying: false, speedMult: 1, boostTimer: 0, shield: 0 }; 
    let pip = { active: false, x: 0, y: 0, angle: 0, life: 0 };
    let enemy = { x: 200, y: 150, hp: 30000, maxHp: 30000 };
    let bullets = [], zones = [], throws = [], trainingTargets = [];
    const mortisRange = 130;
    let joyL = { active: false, x: 100, y: 0, cx: 100, cy: 0, id: null };
    let joyR = { active: false, x: 0, y: 0, cx: 0, cy: 0, id: null };
    let joyU = { active: false, x: 0, y: 0, cx: 0, cy: 0, id: null }; 

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const tlbsCrowPoison = new Map();
    const canvasState = trackCanvasState(ctx);

    function drawFrame() {
        try {
            draw();
        } finally {
            canvasState.finishFrame();
        }
    }

    function toggleAI() {
        enemyAI = !enemyAI;
        const btn = document.getElementById('ai-toggle');
        if(btn) {
            btn.innerText = enemyAI ? "БОТ: ВКЛ" : "БОТ: ВЫКЛ";
            btn.style.background = enemyAI ? "#00ff00" : "#ff4444";
        }
        sounds.click.play();
    }

    function togglePinMenu() { 
        const m = document.getElementById('pin-menu');
        if(m) m.style.display = (m.style.display === 'flex') ? 'none' : 'flex'; 
    }

    function sendPin(emoji) { 
        activePin.type = emoji; activePin.timer = 150; activePin.scale = 0; 
        togglePinMenu();
        sounds.click.play();
    }

    function drawPin(x, y, pin) {
        if (pin.timer <= 0) return;
        ctx.save(); 
        ctx.translate(x, y - 75 + Math.sin(pin.timer * 0.1) * 5); 
        ctx.scale(pin.scale, pin.scale);
        ctx.fillStyle = "white"; ctx.strokeStyle = "black"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill(); ctx.stroke();
        ctx.font = "28px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pin.type, 0, 2); ctx.restore();
    }

    function changeScreen(id) {
        sounds.click.play();
        document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
        if(id === 'game') {
            canvas.style.display = 'block';
            document.getElementById('hud').style.display = 'flex';
            sounds.menuMusic.pause();
            sounds.battleMusic.play();
            initGame();
        } else {
            canvas.style.display = 'none';
            document.getElementById('hud').style.display = 'none';
            document.getElementById(id === 'menu' ? 'menu' : 'brawlers-screen').style.display = 'flex';
            sounds.battleMusic.pause();
            sounds.menuMusic.play();
            if(id === 'brawlers') renderList();
            if(id === 'menu') syncLobby();
        }
    }

    function exitToMenu() {
        window.closeSharedHost?.();
        current=selectedFighter || current;
        gameActive = false; clearCombatTimers(); resetControls(); cancelAnimationFrame(frameId); pip.active = false;
        changeScreen('menu'); window.endRoomPreview?.(); 
    }

    function renderList() {
        const list = document.getElementById('list'); list.innerHTML = '';
        const query=document.querySelector('#fighter-search').value.trim().toLowerCase();
        const keys=Object.keys(BRAWLERS).filter(key=>(key+' '+fighterNames[key]).toLowerCase().includes(query));
        document.querySelector('#search-empty').hidden=keys.length>0;
        keys.forEach(key => {
            const b = BRAWLERS[key];
            const div = document.createElement('button');
            div.type = 'button';
            div.setAttribute('aria-pressed', String(current === key));
            div.className = 'card';
            div.style.setProperty('--accent',b.color);
            div.innerHTML = '<span class="glyph">'+fighterNames[key].slice(0,2).toUpperCase()+'</span><strong>'+fighterNames[key]+'</strong><small>'+(b.hp || practiceHp[key])+' HP</small>';
            div.onclick = () => { 
                current = key;
                for (const card of list.children) card.setAttribute('aria-pressed', String(card === div));
                try { localStorage.setItem('tlbs.fighter',key); } catch {}
                document.getElementById('active-name').innerText = key.replace('_',' '); 
                syncLobby();
                sounds.click.play();
            };
            list.appendChild(div);
        });
    }

    const tickDuration=1000/60;
    let frameId = 0, lastFrame = 0, accumulator = 0;
    let priorPlayer=null,renderPlayer=null;
    function playerPose(){
        return {x:p.x,y:p.y,altitude:p.altitude||0,facing:p.facing,phase:p.phase,walk:p.walk};
    }
    function interpolatePlayer(from,to,fraction){
        if(!from||Math.hypot(to.x-from.x,to.y-from.y)>60)return to;
        return {
            x:from.x+(to.x-from.x)*fraction,
            y:from.y+(to.y-from.y)*fraction,
            altitude:from.altitude+(to.altitude-from.altitude)*fraction,
            facing:facingAngle(from.facing??-Math.PI/2,to.facing??-Math.PI/2,fraction),
            phase:(from.phase||0)+((to.phase||0)-(from.phase||0))*fraction,
            walk:(from.walk||0)+((to.walk||0)-(from.walk||0))*fraction
        };
    }
    let fpsFrames = 0, fpsSince = 0, minimapAt = 0;
    function graphicsQuality(){return window.tlbsGraphicsQuality??1;}
    function updateFrameStats(now){
        if(!fpsSince)fpsSince=now;
        fpsFrames++;
        if(now-fpsSince>=500){
            const output=document.getElementById('battle-fps');
            if(output&&!output.hidden)output.textContent=Math.round(fpsFrames*1000/(now-fpsSince))+' FPS';
            fpsSince=now;fpsFrames=0;
        }
        if(now>=minimapAt){
            tlbsMiniMap();
            minimapAt=now+[160,80,40][graphicsQuality()];
        }
    }
    function initGame() {
        clearCombatTimers();
        resetControls();
        cancelAnimationFrame(frameId); lastFrame = 0; accumulator = 0;priorPlayer=null;renderPlayer=null;fpsFrames=0;fpsSince=0;minimapAt=0;
        p.facing=-Math.PI/2;p.phase=0;p.walk=0;
        p.scale = 1; isUltReady = false;
        for (const j of [joyL, joyR, joyU]) { j.active = false; j.id = null; }
        activePin.timer = enemyPin.timer = 0;
        canvas.width = canvas.clientWidth || window.innerWidth; canvas.height = canvas.clientHeight || window.innerHeight;
        tlbsConfigureMap(window.roomPreview?'training':document.querySelector('#mode').value);
        tlbsBuildMap(document.querySelector('#mode').value);
        p.x = tlbsWorld.width/2; p.y = tlbsWorld.height - 150; 
        p.isFlying = false; p.speedMult = 1; p.boostTimer = 0; p.shield = 0;
        pip.active = false; 
        enemy.x = tlbsWorld.width / 2; enemy.y = 150; enemy.hp = 30000;
        joyL.y = canvas.height - 120;tlbsFollowCamera(true);
        joyR.x = canvas.width - 100; joyR.y = canvas.height - 130;
        joyU.x = canvas.width - 120; joyU.y = canvas.height / 2; 
        ultCharge = 0; bullets = []; zones = []; throws = [];
        trainingTargets = window.roomPreview ? [] : [-1,1].map(side => ({
            x:Math.max(30,Math.min(tlbsWorld.width-30,enemy.x+side*110)), y:enemy.y+75, hp:30000, maxHp:30000
        }));
        superFx=null;
        p.motion=null;
        applyControlLayout();
        resetSkinFx();
        setupMatch();
        if(!arena&&match.mode!=='duel')emitSkinFx('spawn',p);
        tlbsFollowCamera(true);
        ammo = BRAWLERS[current].maxAmmo;
        renderAmmo();
        updateUI();
        gameActive = true; frameId = requestAnimationFrame(update);
    }

    function renderAmmo() {
        const container=document.getElementById('ammo-container');
        container.replaceChildren();
        container.classList.toggle('meter',current==='Inertia');
        const count=current==='Inertia'?1:current==='Rytma'?2:BRAWLERS[current].maxAmmo;
        for(let i=0;i<count;i++){
            const cell=document.createElement('div'),fill=document.createElement('div');
            cell.className='ammo-cell';fill.className='ammo-fill';fill.id='ammo-'+i;
            cell.append(fill);container.append(cell);
        }
        if(current==='Inertia'||current==='Rytma'){
            const status=document.createElement('span');
            status.id='ammo-status';container.append(status);
        }
    }

    function updateAmmoHud(){
        const inertia=current==='Inertia',rhythm=current==='Rytma',recall=rhythm&&p.rytmaMarks.length===2;
        const count=inertia?1:rhythm?2:BRAWLERS[current].maxAmmo;
        for(let i=0;i<count;i++){
            const fill=document.getElementById('ammo-'+i);
            const width=inertia?p.inertiaMeter:rhythm?(recall?100*(i===0):100*(i>=p.rytmaMarks.length)):Math.max(0,Math.min(1,ammo-i))*100;
            const value=Math.floor(width)+'%';
            if(fill&&fill.style.width!==value)fill.style.width=value;
            if(rhythm&&fill)fill.parentElement.hidden=recall&&i===1;
        }
        const status=document.getElementById('ammo-status');
        if(status){
            const label=inertia?'Разгон '+Math.floor(p.inertiaMeter)+'%':recall?'Возврат меток':'Броски: '+(2-p.rytmaMarks.length);
            if(status.textContent!==label)status.textContent=label;
        }
    }

    const gadgetSymbols={Griff:['pig','coins'],Dynamike:['spinner','spark'],Chester:['dice','candy'],Crow:['shield','hourglass'],Piper:['repel','guide'],Frank:['guard','pull'],Bea:['hive','beeCharge'],Bonnie:['reload','push'],Surge:['overdrive','capacitor'],Fang:['kickStun','stance'],Kit:['paw','bandage'],Gale:['gust','frost'],Bo:['signal','tether'],Tick:['shell','spread'],Barley:['remedy','sticky'],Jessie:['repair','rapid'],Nita:['stomp','bearShield'],Pam:['aid','pulse'],Max:['sprint','reserve'],Rosa:['coverHeal','roots'],Leon:['veil','disc'],Poco:['melody','cleanse'],Sandy:['dunes','sand'],Emz:['repelEmz','cloud'],Edgar:['chargeMeter','scarf'],El_Primo:['gloves','ringRush'],Bull:['bullAid','brake'],Shelly:['focusShot','coverStep'],Colt:['quickClip','extraRound'],Brock:['heavyOrb','retreat'],Darryl:['radial','barrel'],Mortis:['lunge','vigor'],Stu:['impulse','buffer'],Bibi:['bubbleAid','tack'],Rico:['ricochet','reboundAid'],Spike:['needles','cactusShield'],Nani:['recall','contour'],Tara:['cards','deck'],Gene:['lampAid','freeGene'],Colette:['ledger','bookGuard'],Buzz:['buoy','hookAid'],Cordelius:['spores','exitRealm']};
    let lastGadgetKey='';
    function updateUI() {
        gemHUD();
        const latency=document.getElementById('host-latency');
        latency.hidden=!window.humanRoomSize?.();
        if(!latency.hidden){
            const ms=window.roomLatency?.()??null;
            latency.textContent=ms===null?'Отклик комнаты · …':'Отклик комнаты · '+ms+' мс';
        }
        const gadget=document.getElementById('tlbs-gadget');
        const choice=Number(p.gadgetChoice);
        const cooldown=Math.ceil(p.gadgetCooldown/60)||0;
        const uses=p.gadgetUses||0;
        const key=current+'/'+choice+'/'+cooldown+'/'+uses+'/'+Boolean(p.meepleWallArmed);
        if(gadget&&key!==lastGadgetKey){
            lastGadgetKey=key;
            gadget.hidden=!Object.hasOwn(tlbsLoadouts,current);
            gadget.disabled=uses<=0||cooldown>0;
            gadget.style.display=gadget.hidden?'none':'block';
            const symbol=gadgetSymbols[current]?.[choice]||'spark';
            if(gadget.dataset.symbol!==symbol){
                const icon=document.createElement('span');
                icon.className=tlbsGadgetIcons[symbol]?'tlbs-gadget-svg':'tlbs-gadget-symbol';
                icon.dataset.symbol=symbol;
                if(tlbsGadgetIcons[symbol])icon.innerHTML=tlbsGadgetIcons[symbol];
                const count=document.createElement('span');
                count.className='tlbs-gadget-count';
                gadget.replaceChildren(icon,count);
                gadget.dataset.symbol=symbol;
            }
            const status=(current==='Meeple'&&p.meepleWallArmed?'Готов · ':'')+String(uses)+(cooldown?' · '+cooldown+' с':'');
            gadget.lastElementChild.textContent=status;
            gadget.style.background=uses<=0?'#30343b':cooldown?'#737982':'#38ad63';
            gadget.style.borderColor=gadget.disabled?'#a0a5ad':'#a4ffad';
            gadget.title=(tlbsLoadouts[current]?.[0]?.[choice]||'Гаджет')+' ('+bindings.gadget.replace(/^Key/,'')+')';
            gadget.setAttribute('aria-label',gadget.title+', '+status);
        }
        isUltReady=ultCharge>=100;
        const bar=document.getElementById('ult-bar');
        const info=current==='Chester'&&(isUltReady||p.passiveChoice==='1')?chesterSuperIcons[p.jackpot||0]:null;
        const label=info?info.join(' '):'';
        if(bar.textContent!==label)bar.textContent=label;
        if(bar.title!==(info?.[1]||''))bar.title=info?.[1]||'';
        const width=Math.floor(Math.min(ultCharge,100))+'%';
        if(bar.style.width!==width)bar.style.width=width;
        bar.classList.toggle('ready',isUltReady);
        updateAmmoHud();
    }

    function update(now) {
        if (!gameActive) return;
        try {
            if (!lastFrame) lastFrame = now;
            const elapsed=Math.max(0,Math.min(100,now-lastFrame));
            accumulator+=elapsed;lastFrame=now;
            let steps=0;
            while(accumulator>=tickDuration&&steps++<6){
                priorPlayer=playerPose();
                tickWithFighterAnimation();
                accumulator-=tickDuration;
            }
            renderPlayer=interpolatePlayer(priorPlayer,playerPose(),Math.min(1,accumulator/tickDuration));
            if(!match.finished)window.shareMatch?.();
            window.sendRoomPosition?.(p.x/tlbsWorld.width,p.y/tlbsWorld.height);
            tlbsFollowCamera(false,renderPlayer,elapsed);updateUI();drawFrame();updateFrameStats(now);
            renderPlayer=null;
        } catch(error) {
            // A single malformed ability must not silently kill requestAnimationFrame.
            console.error('[TL BS] Game frame failed:',error);
            accumulator=0;lastFrame=now;priorPlayer=null;renderPlayer=null;
            if(!window.tlbsLastFrameError || now-window.tlbsLastFrameError>3000){
                window.tlbsLastFrameError=now;
                const notice=document.getElementById('tlbs-error');
                if(notice){notice.textContent='Ошибка боевого эффекта. Игровой цикл восстановлен.';notice.hidden=false;}
            }
        } finally {
            if(gameActive)frameId=requestAnimationFrame(update);
        }
    }
    function followReturnShot(shot,speed){
        const distance=dist(shot,p);
        if(distance<=speed)return true;
        shot.vx=(p.x-shot.x)/distance*speed;
        shot.vy=(p.y-shot.y)/distance*speed;
        return false;
    }

    function tickWithFighterAnimation(){
        const others=(arena?.actors||[enemy]).filter(actor=>actor!==p);
        const previous=others.map(actor=>({x:actor.x,y:actor.y}));
        const playerBefore=playerPose();
        advanceSkinFx();
        tick();
        animateFighter(p,playerBefore);
        others.forEach((actor,i)=>animateFighter(actor,previous[i]));
        if(!p.out&&!p.isFlying&&skinFxTick%(graphicsQuality()===0?10:5)===0){
            const step=Math.hypot(p.x-playerBefore.x,p.y-playerBefore.y);
            if(step>.5&&step<50)emitSkinFx('trail',p);
        }
    }

    function tick() {
        if(window.roomCountdown?.()>0)return;
        if(match.finished) return;
        for(const key of ['frankGuard','frankRage','gadgetFlash','bonnieReload','surgeOverdrive','rapidLoad'])if(p[key]>0)p[key]--;
        tickTemporaryWalls();
        if(current==='Pearl'&&!p.out)p.pearlHeat=Math.min(1,p.pearlHeat+.003);
        tickCrowPoison();
        tickByronPoison();
        if(current==='Sam'&&!p.out&&p.samGloves&&dist(p,p.samGloves)<=30)restoreSamGloves();
        for(const t of [enemy,...trainingTargets])if(t.slow>0)t.slow--;
        if(p.gadgetCooldown>0)p.gadgetCooldown--;if(p.candyReload>0)p.candyReload--;if(p.candyDamage>0)p.candyDamage--;
        if(match.nextRound) duelTurn();
        if(p.hiddenTicks>0){
            if(current==='Leon'&&p.passiveChoice==='1'&&!p.out&&++p.leonHealTicks>=30){
                p.hp=Math.min(p.maxHp,p.hp+150);
                p.leonHealTicks=0;
            }
            p.hiddenTicks--;
        }else p.leonHealTicks=0;
        if(superFx && ++superFx.age>=45) superFx=null;
        attackFx=attackFx.filter(f=>++f.age<18);
        if(realm && --realm.left<=0) realm=null;
        if(p.frankGuard>0)p.stun=0;else if(p.stun>0)p.stun--;
        if(p.slow>0)p.slow--;
        advanceAttachment();
        tickObjective();
        if(match.finished) return;
        tickHammer();tickWaves();advanceSuperMotion();
        combatTick();
        advanceThrows();
        const startX=p.x,startY=p.y;
        keyboardMovement();
        if(!p.out && !realm && (current==='Edgar'||(current==='Kit' && !p.attachment)))
            ultCharge=Math.min(100,ultCharge+100/(current==='Edgar'?1800:1200));
        const maxAmmo=BRAWLERS[current].maxAmmo;
        if(ammo<maxAmmo){
            const runningMax=current==='Max'&&p.passiveChoice==='0'&&Math.hypot(p.botVx||0,p.botVy||0)>1;
            const woundedBull=current==='Bull'&&p.passiveChoice==='0'&&p.hp<p.maxHp*.4;
            const reloadRate=p.candyReload>0||p.bonnieReload>0&&!p.bonnieOnFoot||runningMax||woundedBull||p.rapidLoad>0||(current==='Cordelius'&&realm&&p.passiveChoice==='0')?22:16.6;
            ammo=Math.min(maxAmmo,ammo+reloadRate*(meepleRuleAt(p)?.fastReload?1.2:1)/BRAWLERS[current].reload);
        }
        if(p.boostTimer > 0) { p.boostTimer--; if(p.boostTimer <= 0) p.speedMult = 1; }
        if(p.shield > 0) p.shield--;if(current==='Griff'&&p.passiveChoice==='1'&&!p.out){p.griffHeal=(p.griffHeal||0)+1;if(p.griffHeal>=120){p.griffHeal=0;p.hp=Math.min(p.maxHp,p.hp+(p.maxHp-p.hp)*.15);}}
        [activePin, enemyPin].forEach(p => { if(p.timer > 0) { p.timer--; p.scale += (p.timer > 300 ? 1.2 : 1.0 - p.scale) * 0.2; } else p.scale = 0; });
        if(!arena && !enemy.stun && (!p.hiddenTicks || dist(p,enemy)<65) && inPlane(enemy) && enemyAI && match.mode==='training') {
            let d = Math.hypot(p.x - enemy.x, p.y - enemy.y);
            if(d>160)tlbsBotMove(enemy,p,1.5*(enemy.slow>0?.5:1));
        }
        if(pip.active) {
            if(joyL.active) { let dx=joyL.cx-joyL.x, dy=joyL.cy-joyL.y; pip.angle = Math.atan2(dy, dx); }
            const speed=p.passiveChoice==='1'?9:7;
            pip.x+=Math.cos(pip.angle)*speed;pip.y+=Math.sin(pip.angle)*speed;pip.life--;
            const target=combatTargets().find(t=>!t.spawnShield&&!t.altitude&&dist(t,pip)<40);
            if(target||pip.life<=0||pip.x<0||pip.x>tlbsWorld.width||pip.y<0||pip.y>tlbsWorld.height||insideCover(pip.x,pip.y)){
                if(target)hitEnemy(p.passiveChoice==='0'?3600:3000,false,target);
                zones.push({x:pip.x,y:pip.y,r:120,life:14,type:'blast'});
                pip.active=false;
            }
        } else if(joyL.active && !p.stun && !p.attachment && !p.isFlying && !p.out) {
            let dx=joyL.cx-joyL.x, dy=joyL.cy-joyL.y, dist=Math.hypot(dx,dy); 
            if(dist>5){
                const speed=playerMoveSpeed();
                p.x+=dx/dist*speed;p.y+=dy/dist*speed;
            }
        }
        if((arena?.walls.length||tlbsMapWalls.length) && !p.isFlying){const dx=p.x-startX,dy=p.y-startY;p.x=startX;p.y=startY;moveOnPitch(p,dx,dy);}
        p.botVx=p.x-startX;p.botVy=p.y-startY;
        tickInertia();
        for(let i=bullets.length-1;i>=0;i--){ const b=bullets[i];
            if(b.special==='samRecall'||b.rytmaRecall){
                if((b.rytmaRecall&&current!=='Rytma')||(b.special==='samRecall'&&current!=='Sam')||p.out){
                    bullets.splice(i,1);continue;
                }
                if(followReturnShot(b,17)){
                    if(b.special==='samRecall')restoreSamGloves();
                    bullets.splice(i,1);continue;
                }
            }
            if(b.meepleTurn){
                if(b.meepleGlow>0)b.meepleGlow--;
                (b.meepleTrail??=[]).push({x:b.x,y:b.y});
                if(b.meepleTrail.length>9)b.meepleTrail.shift();
                steerMeepleShot(b);
            }
            if(b.guide){
                const target=combatTargets().filter(t=>!t.safe&&!t.spawnShield&&dist(t,b)<210&&(t.x-b.x)*b.vx+(t.y-b.y)*b.vy>0)
                    .sort((a,c)=>dist(a,b)-dist(c,b))[0];
                if(target){
                    const angle=Math.atan2(b.vy,b.vx);
                    const desired=Math.atan2(target.y-b.y,target.x-b.x);
                    const delta=Math.atan2(Math.sin(desired-angle),Math.cos(desired-angle));
                    const next=angle+Math.max(-.08,Math.min(.08,delta));
                    const speed=Math.hypot(b.vx,b.vy);
                    b.vx=Math.cos(next)*speed;b.vy=Math.sin(next)*speed;
                }
            }
            if(b.type === 'nani') {
                b.progress += 0.035;
                let ang = Math.atan2(b.ty - b.y, b.tx - b.x);
                let offX = Math.cos(ang + 1.57) * Math.sin(b.progress * Math.PI) * b.curve;
                let offY = Math.sin(ang + 1.57) * Math.sin(b.progress * Math.PI) * b.curve;
                b.x = b.originX + (b.tx - b.originX) * b.progress + offX; b.y = b.originY + (b.ty - b.originY) * b.progress + offY;
                if(b.progress >= 1) { bullets.splice(i, 1); continue; }
            } else {
                if(b.special==='griffNote'&&b.life<=b.turn){if(!b.returning){b.returning=true;b.visited=[];}const a=Math.atan2(p.y-b.y,p.x-b.x);b.vx=Math.cos(a)*14;b.vy=Math.sin(a)*14;if(Math.hypot(p.x-b.x,p.y-b.y)<16){bullets.splice(i,1);continue;}}
                if(b.rytmaDestination&&dist(b,b.rytmaDestination)<=Math.hypot(b.vx,b.vy)){
                    b.x=b.rytmaDestination.x;b.y=b.rytmaDestination.y;b.life=2;
                    b.vx=b.vy=0;delete b.rytmaDestination;
                }
                b.x+=b.vx; b.y+=b.vy; if(--b.life<=0) {
                    botRocketImpact(b);
                    if(current==='Sam'&&!p.out&&(b.special==='samGlove'||b.special==='samRecall')){
                        p.samGloves=b.special==='samGlove'?b.landing:{x:b.x,y:b.y};
                        ultCharge=100;
                    }
                    if(b.special==='Spike')burstSpike(b);
                    if(b.special === 'gene_main') {
                        for(let j=-1; j<=1; j++) {
                            spawnBullet(b.angle + j*0.25, 12, 25, false, 5, 'gene_split');
                            bullets.at(-1).damage=b.geneFragment?250:150;
                            bullets[bullets.length-1].x = b.x; bullets[bullets.length-1].y = b.y;
                        }
                    }
                    bullets.splice(i,1); continue;
                }
                if(b.special==='bounce'||b.special==='bubble')bounceCombatShot(b);
            }
            const inCover=!['griffNote','samGlove','samRecall'].includes(b.special)&&b.special!=='Rytma'&&insideCover(b.x,b.y);
            const rule=inCover&&(b.special!=='hostile')&&(!b.owner||b.owner===p||(arena&&b.owner.team===p.team))?meepleRuleAt(b):null;
            if(rule?.pierceBonus&&!b.ruleBoost&&b.owner!==enemy){b.ruleBoost=true;b.damage=Math.round((b.damage||400)*1.25);}
            if(inCover&&!rule){if(b.blast){b.x-=b.vx;b.y-=b.vy;botRocketImpact(b);}if(b.special==='Spike'||b.wallSplit){b.x-=b.vx;b.y-=b.vy;if(b.wallSplit)splitSurge(b);else burstSpike(b);}bullets.splice(i,1);continue;}
            if(b.special==='hostile' || b.special==='teamShot'){
                const unit=hostileSummons(b.owner||enemy).find(z=>dist(z,b)<20);
                if(unit){strikeSummon(unit,b.damage||(b.special==='hostile'?800:550));botRocketImpact(b);bullets.splice(i,1);continue;}
            }
            if(b.special==='teamShot'){
                const t=[...arena.actors,...arena.safes].find(t=>!t.out && t.team!==b.owner.team && inPlane(t)===inPlane(b.owner) && dist(t,b)<23);
                if(t){
                    if(b.blast)botRocketImpact(b);
                    else botDealDamage(b,t,550);
                    bullets.splice(i,1);
                }continue;
            }
            if(b.special==='hostile') {
                if(Math.hypot(b.x-p.x,b.y-p.y)<27) { bullets.splice(i,1);if(b.blast)botRocketImpact(b);else botDealDamage(b,p,800); }
                continue;
            }
            const targets = combatTargets();
            if(b.special==='Byron'){
                const ally=playerAllies().find(a=>a!==p&&a.hp<a.maxHp&&dist(a,b)<25);
                if(ally){ally.hp=Math.min(ally.maxHp,ally.hp+(b.allyHeal||760));bullets.splice(i,1);continue;}
            }
            const target = targets.find(t => !b.visited?.includes(t) && Math.hypot(b.x-t.x,b.y-t.y)<30);
            if (!target) continue;
            if(b.fxStyle&&(!b.owner||b.owner===p)&&!target.spawnShield&&!target.altitude){
                emitSkinFx('impact',p,Math.atan2(b.vy,b.vx),b,b.fxStyle);
            }
            if(originalFighters[b.special]&&!target.spawnShield&&!target.altitude){
                const distance=Math.hypot(b.x-b.originX,b.y-b.originY);
                if(b.rytmaHeal&&current==='Rytma'&&!p.out&&!target.safe)p.hp=Math.min(p.maxHp,p.hp+160);
                if(b.special==='Basalt'&&!target.safe&&distance<105)target.slow=Math.max(target.slow||0,b.originalSlow||45);
                if(b.originalSlow&&b.special!=='Basalt'&&!target.safe)target.slow=Math.max(target.slow||0,b.originalSlow);
                if(b.special==='Lumen'&&current==='Lumen'&&!p.out&&!target.safe)p.hp=Math.min(p.maxHp,p.hp+(b.lumenHeal||220));
                if(b.special==='Vortex'&&!target.safe)moveOnPitch(target,(b.x-target.x)*.35,(b.y-target.y)*.35);
                if(b.emberTrail)zones.push({x:b.x,y:b.y,r:44,type:'fire',life:60,damage:180,isUlt:true});
                if(b.special==='Ember')for(const other of targets){
                    if(other!==target&&dist(other,b)<55&&visibleTo(b,other))hitEnemy(b.emberSplash||210,false,other);
                }
            }
            if(b.special==='realm'&&!target.safe&&!target.spawnShield&&!target.altitude){startRealm(target);break;}
            if(b.special==='anchor'){
                if(!target.safe&&!target.spawnShield&&!target.altitude){
                    beginTravel(angleTo(target),dist(p,target),18,'Buzz',65,target);
                    p.motion.buzzRepair=b.buzzRepair;
                }
                bullets.splice(i,1);continue;
            }
            if(b.special==='griffCoin'){hitEnemy(280,true,target);bullets.splice(i,1);continue;}
            if(b.special==='samGlove'||b.special==='samRecall'){
                (b.visited||=[]).push(target);
                if(b.samSlow&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,75);
                hitEnemy(b.damage,false,target);
                continue;
            }
            if(b.special==='Byron'&&!target.spawnShield&&!target.altitude&&!target.safe){
                let effects=byronPoison.get(target);
                if(!effects)byronPoison.set(target,effects=[]);
                effects.push({damage:b.byronPoison||250,left:60,next:30});
            }
            if(b.special==='griffNote'){if(b.samSlow&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,75);(b.visited ||= []).push(target);hitEnemy((b.returnDamage&&b.returning&&arenaPassive('Sam',0)?1700:b.returnDamage)??Math.round(660+Math.min(1,Math.hypot(b.x-b.originX,b.y-b.originY)/420)*660),false,target);continue;}
            if(b.special==='bats') {
                (b.visited ||= []).push(target);
                const damage=Math.min(1200,target.hp);hitEnemy(damage,false,target);
                if(current==='Mortis'&&!p.out&&!target.spawnShield&&!target.altitude)p.hp=Math.min(p.maxHp,p.hp+Math.round(damage*(b.batHeal?1.25:1)));
                continue;
            }
            if(b.special==='jawbreaker' && !target.safe)target.stun=75;
            if(b.special==='Nita'){
                (b.visited ||= []).push(target);hitEnemy(950,true,target);continue;
            }
            if(b.special==='Piper' || b.special==='Leon' || b.special==='Bea'){
                const distance=Math.hypot(b.x-b.originX,b.y-b.originY);
                let damage=b.special==='Bea'?(b.charged?1800:600):b.special==='Piper'?Math.round(440+Math.min(1250,distance*1.6)):Math.round(500-Math.min(290,distance*.55));
                if(b.special==='Bea' && !b.charged && current==='Bea' && !p.out && !target.safe && !target.spawnShield && !target.altitude)p.beeCharge=true;
                if(b.leonSnare&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,90);
                if(b.special==='Piper'){
                    if(b.ambush)damage=Math.round(damage*1.25);
                    if(!target.spawnShield&&!target.altitude){
                        damageNotes.push({x:target.x,y:target.y,age:0,damage});
                        if(b.reloadBonus&&current==='Piper'&&!p.out)ammo=Math.min(BRAWLERS.Piper.maxAmmo,ammo+.4);
                    }
                }
                hitEnemy(damage,true,target);bullets.splice(i,1);continue;
            }
            if(b.special==='shoe'||b.special==='Surge'||b.special==='surgeShard'){
                if(b.special==='Surge')splitSurge(b,target);
                if(b.fangStun&&!target.safe&&!target.spawnShield&&!target.altitude)target.stun=Math.max(target.stun||0,60);
                hitEnemy(b.special==='shoe'?360:b.special==='Surge'?850:340,true,target);
                bullets.splice(i,1);continue;
            }
            if(b.special==='swarm'&&b.beeSlow&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,120);
            if(b.special==='bonnieFoot'&&b.repair&&!p.out&&!target.safe&&!target.spawnShield&&!target.altitude){
                p.hp=Math.min(p.maxHp,p.hp+90);
            }
            if(b.galeFrost&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,90);
            if(b.boBind&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,60);
            if(b.primoSnare&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,75);
            if(b.special==='Edgar'&&current==='Edgar'&&!p.out&&!target.safe&&!target.spawnShield&&!target.altitude){
                p.hp=Math.min(p.maxHp,p.hp+(p.passiveChoice==='0'?240:160));
            }
            if (b.special==='silence' || b.special==='swarm') match.cooldown=Math.max(match.cooldown,100);
            if(b.bibiSticky&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,90);
            if (b.special==='Spike')burstSpike(b);
            if(b.special==='pull'&&!target.safe&&!target.spawnShield&&!target.altitude){
                const a=angleTo(target);
                target.x=p.x+Math.cos(a)*32;target.y=p.y+Math.sin(a)*32;
                if(b.geneHeal&&!p.out)p.hp=Math.min(p.maxHp,p.hp+650);
            }
            if(b.cordSlow&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,75);
            if(b.special==='poison'&&!target.safe&&!target.spawnShield&&!target.altitude){
                const active=tlbsCrowPoison.get(target);
                tlbsCrowPoison.set(target,{left:180,next:active?.next||30});
            }
            if(b.shellySlow&&!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,105);
            if(b.shellyClose&&Math.hypot(b.x-b.originX,b.y-b.originY)<=95)b.damage=500;
            if(b.emzDense&&Math.hypot(b.x-b.originX,b.y-b.originY)>=115)b.damage=580;
            hitEnemy(b.special==='Colette'?Math.max(300,Math.round(target.hp*(b.coletteHeavy?.28:.2))):b.special==='energy' ? Math.round(1200*0.75**(b.visited?.length || 0)) : b.damage||400,!b.isUlt,target,b.chargeScale);
            if (b.special==='energy') {
                (b.visited ||= []).push(target);
                const distance = t => Math.hypot(t.x-b.x,t.y-b.y);
                const next = targets.filter(t=>!b.visited.includes(t) && distance(t)<=(b.longBounce?305:250)&&visibleTo(b,t)).sort((a,c)=>distance(a)-distance(c))[0];
                if (next && b.visited.length<3) {
                    const angle=Math.atan2(next.y-b.y,next.x-b.x);
                    b.vx=Math.cos(angle)*12; b.vy=Math.sin(angle)*12; b.life=b.longBounce?27:23;
                    continue;
                }
            }
            if(b.special==='bubble'||b.special==='bounce'||b.special==='Meridian'||b.special==='Rytma')(b.visited ||= []).push(target);
            else bullets.splice(i,1);
        }
        for(let i=zones.length-1;i>=0;i--){ const z=zones[i]; 
            if(z.type==='griffPiggy'&&z.life>=120){const u=Math.max(0,Math.min(1,(144-z.life)/24));z.x=z.sx+(z.tx-z.sx)*u;z.y=z.sy+(z.ty-z.sy)*u;}
            if(z.type==='griffPiggy'&&z.life<=1){
                for(const t of combatTargets())if(Math.hypot(t.x-z.x,t.y-z.y)<z.r)hitEnemy(1000,false,t);
                tlbsDestroyCover(z.x,z.y,z.r);
                z.type='blast';z.life=15;
            }
            if(summonStats[z.type]){z.age++;if(z.hitFlash)z.hitFlash--;if(z.guard>0)z.guard--;}

            if(z.type === 'stun' && Math.hypot(enemy.x-z.x, enemy.y-z.y)<z.r) hitEnemy(10, false);
            if(z.type==='aura'){z.x=p.x;z.y=p.y;}
            const nearby = combatTargets().filter(t=>Math.hypot(t.x-z.x,t.y-z.y)<z.r);
            if(z.type==='originalPulse'&&z.life===1){
                if(z.alliedHeal)for(const ally of playerAllies()){
                    if(dist(ally,z)<=z.r)ally.hp=Math.min(ally.maxHp,ally.hp+z.alliedHeal);
                }
                if(z.fracture)tlbsDestroyCover(z.x,z.y,z.r);
                for(const target of nearby){
                    if(!visibleTo(z,target)||target.spawnShield||target.altitude)continue;
                    if(z.slow&&!target.safe)target.slow=Math.max(target.slow||0,z.slow);
                    hitEnemy(z.damage,false,target);
                }
                z.type='blast';z.pulseBlast=true;z.life=10;
            }
            if(z.type==='gravity')for(const target of nearby){
                if(target.spawnShield||target.altitude)continue;
                if(!target.safe){
                    moveOnPitch(target,(z.x-target.x)*(z.pull||.1),(z.y-target.y)*(z.pull||.1));
                    if(z.vortex)target.slow=Math.max(target.slow||0,12);
                }
                if(z.life===1)hitEnemy(z.damage||2000,false,target);
            }
            if(z.type==='head') {
                const target=combatTargets().filter(t=>!t.safe).sort((a,b)=>dist(z,a)-dist(z,b))[0];
                if(target){
                    const d=dist(z,target);
                    if(d<26){for(const t of nearby)hitEnemy(2400,false,t);z.type='blast';z.life=14;}
                    else {z.x+=(target.x-z.x)/d*4;z.y+=(target.y-z.y)/d*4;}
                }
            }
            if(z.type==='bear') {
                const angle=Math.atan2(enemy.y-z.y,enemy.x-z.x);
                if(!nearby.length) {z.x+=1.7*Math.cos(angle);z.y+=1.7*Math.sin(angle);}
                if(z.age%(z.fastClaws?27:40)===0)for(const t of nearby){
                    if(t.spawnShield||t.altitude||!visibleTo(z,t))continue;
                    hitEnemy(700,false,t);
                    if(z.sharedHeal&&current==='Nita'&&!p.out)p.hp=Math.min(p.maxHp,p.hp+160);
                }
            }
            if(z.type==='aura'){
                if(p.out){zones.splice(i,1);continue;}
                if(z.life%30===0)for(const target of nearby){
                    if(target.spawnShield||target.altitude)continue;
                    if(z.slow&&!target.safe)target.slow=Math.max(target.slow||0,45);
                    hitEnemy(500,false,target);
                    if(z.drain&&!target.safe&&current==='Emz')p.hp=Math.min(p.maxHp,p.hp+120);
                }
            }
            if(z.type==='poprocks' && z.life%20===0)for(const t of nearby)hitEnemy(240,false,t);
            if(z.type==='station'&&summonPulse(z,45,22))healAtStation(z,z.healPower||600);
            if(z.type==='barleyAid'&&z.life%30===0){
                for(const ally of arena?.actors||[p]){
                    if(!ally.out&&(ally===p||ally.team===p.team)&&dist(ally,z)<=z.r)ally.hp=Math.min(ally.maxHp,ally.hp+180);
                }
            }
            if(z.type==='beeField'){
                for(const target of nearby)if(!target.safe&&!target.spawnShield&&!target.altitude&&visibleTo(z,target))target.slow=Math.max(target.slow||0,12);
            }
            if((z.type==='pocoAid'||z.type==='lumenBeacon')&&z.life%30===0){
                const allies=playerAllies().filter(a=>dist(a,z)<=z.r);
                for(const ally of allies)ally.hp=Math.min(ally.maxHp,ally.hp+320);
                if(z.type==='lumenBeacon'&&allies.length>=2)for(const ally of allies){
                    if(ally===p)ally.shield=Math.max(ally.shield||0,18);
                    else ally.botShield=Math.max(ally.botShield||0,18);
                }
            }
            if(z.type==='sandstorm'){
                if(dist(p,z)<z.r)p.hiddenTicks=2;
                if(z.burn&&z.life%60===0)for(const target of nearby)hitEnemy(360,false,target);
            }
            if(z.type==='boMine') {
                if(z.arm>0) z.arm--;
                else if(z.fuse>0) {
                    if(--z.fuse===0) {
                        for(const target of nearby) hitEnemy(2000,false,target);
                        tlbsDestroyCover(z.x,z.y,z.r);
                        z.type='blast'; z.life=16;
                    }
                } else if(nearby.length) z.fuse=24;
            }
            if (z.type==='mine' && nearby.length) {
                for(const target of nearby) hitEnemy(640,true,target);
                z.type='blast'; z.life=12;
            }
            if(z.type==='turret'&&summonPulse(z,30,15)) {
                const target=combatTargets().sort((a,b)=>Math.hypot(a.x-z.x,a.y-z.y)-Math.hypot(b.x-z.x,b.y-z.y))[0];
                if(target&&Math.hypot(target.x-z.x,target.y-z.y)<390&&visibleTo(z,target))
                    spawnBullet(z.angle=Math.atan2(target.y-z.y,target.x-z.x),10,40,true,5,'turret',z);
            }
            if((z.type==='fire'||z.type==='emberTrack')&&z.life%30===0){
                for(const target of nearby)hitEnemy(z.damage||400,!z.isUlt,target);
                if(z.type==='emberTrack'&&z.life>30){
                    const nearest=nearby.find(t=>!t.safe&&!t.out);
                    if(nearest)moveOnPitch(z,(nearest.x-z.x)*.35,(nearest.y-z.y)*.35);
                }
                if(z.spikeHeal&&current==='Spike'&&!p.out&&dist(z,p)<=z.r)p.hp=Math.min(p.maxHp,p.hp+220);
            }
            if(z.sticky)for(const target of nearby){
                if(!target.safe&&!target.spawnShield&&!target.altitude)target.slow=Math.max(target.slow||0,18);
            }
            if (z.type==='boom' && !z.exploded) {
                z.exploded=true;
                for(const target of nearby) {if(z.satchel)target.stun=90;hitEnemy(z.isBig?(current==='Dynamike'&&p.passiveChoice==='1'?4000:2400):1200,!z.isUlt,target);}
            }
            if(Number.isFinite(z.life) && --z.life<=0) zones.splice(i,1); 
        }
        p.x = Math.max(22, Math.min(tlbsWorld.width-22,p.x));
        p.y = Math.max(22, Math.min(tlbsWorld.height-22,p.y));
    }

    function inViewport(x,y,margin=0) {
        return x+margin>=tlbsCamera.x&&x-margin<=tlbsCamera.x+arenaView().width
            &&y+margin>=tlbsCamera.y&&y-margin<=tlbsCamera.y+arenaView().height;
    }

    function draw() {
        const localPose=renderPlayer||p;
        ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.save();ctx.scale(arenaZoom(),arenaZoom());ctx.translate(-tlbsCamera.x,-tlbsCamera.y);
        ctx.fillStyle = realm ? "#342649" : "#2e7d32"; ctx.fillRect(tlbsCamera.x,tlbsCamera.y,arenaView().width,arenaView().height);
        if(graphicsQuality()>0&&!realm&&match.mode!=='ball'){
            ctx.save();ctx.strokeStyle='rgba(255,255,255,.045)';ctx.lineWidth=1;
            for(let x=Math.floor(tlbsCamera.x/64)*64;x<tlbsCamera.x+arenaView().width;x+=64){ctx.beginPath();ctx.moveTo(x,tlbsCamera.y);ctx.lineTo(x,tlbsCamera.y+arenaView().height);ctx.stroke();}
            for(let y=Math.floor(tlbsCamera.y/64)*64;y<tlbsCamera.y+arenaView().height;y+=64){ctx.beginPath();ctx.moveTo(tlbsCamera.x,y);ctx.lineTo(tlbsCamera.x+arenaView().width,y);ctx.stroke();}
            ctx.strokeStyle='#184d25';ctx.lineWidth=8;ctx.strokeRect(4,4,tlbsWorld.width-8,tlbsWorld.height-8);ctx.restore();
        }
        if(match.mode==='ball')paintPitch();
        else {ctx.save();for(const r of tlbsMapWalls){if(r.x+r.w<tlbsCamera.x||r.x>tlbsCamera.x+arenaView().width||r.y+r.h<tlbsCamera.y||r.y>tlbsCamera.y+arenaView().height)continue;ctx.fillStyle='#243a4b';ctx.fillRect(r.x,r.y+5,r.w,r.h);ctx.fillStyle=r.temporary?'#f3a6d1':'#678393';ctx.fillRect(r.x,r.y,r.w,r.h-5);}ctx.restore();}
        drawObjective();
        if(window.humanRoomSize?.()&&match.mode==='arms'){
            const view=arenaView();
            ctx.save();ctx.fillStyle='white';ctx.font='bold 14px system-ui';ctx.textAlign='center';
            window.roomStandings?.().forEach((row,i)=>ctx.fillText((i+1)+'. '+row,tlbsCamera.x+view.width/2,tlbsCamera.y+104+i*16));
            ctx.restore();
        }
        const countdown=window.roomCountdown?.();
        if(countdown>0){
            const view=arenaView();
            ctx.save();ctx.font='bold 60px system-ui';ctx.textAlign='center';
            ctx.fillStyle='#fff';ctx.fillText(Math.ceil(countdown/1000),tlbsCamera.x+view.width/2,tlbsCamera.y+view.height/2);ctx.restore();
        }
        for(const event of skinFx){
            if(canDrawSkinFx(event)&&inViewport(event.x,event.y,85))drawSkinFx(ctx,event,1,graphicsQuality());
        }
        if(realm){ctx.save();ctx.fillStyle='#ebd9ff';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText('Царство теней · '+Math.ceil(realm.left/60)+' с',tlbsCamera.x+arenaView().width/2,tlbsCamera.y+100);ctx.restore();}
        if(tlbsGadgetAim!==null&&current==='Griff'){const x=Math.max(22,Math.min(tlbsWorld.width-22,p.x+Math.cos(tlbsGadgetAim)*180)),y=Math.max(22,Math.min(tlbsWorld.height-22,p.y+Math.sin(tlbsGadgetAim)*180));ctx.save();ctx.strokeStyle='#baffaa';ctx.fillStyle='#baffaa22';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(x,y,90,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();}
        if((joyR.active || joyU.active || aimPoint) && !pip.active) {
            let j = joyU.active ? joyU : joyR;
            const angle = j.active ? Math.atan2(j.cy - j.y, j.cx - j.x) : Math.atan2(aimPoint.y, aimPoint.x);
            drawAim(angle,joyU.active || Boolean(aimPoint && pressedKeys.has(bindings.super)));
        }
        if(localPose.altitude>0){ctx.save();ctx.fillStyle='#14152366';ctx.beginPath();ctx.ellipse(localPose.x,localPose.y,23,9,0,0,7);ctx.fill();ctx.restore();}
        for(const t of combatTargets()){
            if(!inViewport(t.x,t.y,115))continue;
            const effects=[];
            if(t.stun>0)effects.push('Оглушение');
            if(tlbsCrowPoison.has(t)||byronPoison.has(t))effects.push('Яд');
            if(t.slow>0)effects.push('Замедление '+Math.ceil(t.slow/60)+' с');
            if(!effects.length)continue;
            ctx.save();ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe77b';
            ctx.fillText(effects.join(' · '),t.x,t.y-76);ctx.restore();
        }
        if(match.mode!=='gems' && !enemy.out && inPlane(enemy)&&inViewport(enemy.x,enemy.y,100)){
        const botName=match.mode==='duel'?botTrio[Math.min(match.kills,2)]:enemy.fighter;
        if(botName&&!arena)drawFighterBody(ctx,enemy.x,enemy.y-(enemy.altitude||0),22,botName,0,enemy);
        else if(!arena){ctx.fillStyle='#d65a65';ctx.beginPath();ctx.arc(enemy.x,enemy.y,30,0,7);ctx.fill();}
        
        if(match.mode!=='duel'){ctx.save();ctx.textAlign='center';ctx.font='bold 13px sans-serif';ctx.fillStyle='white';ctx.fillText(botName?fighterNames[botName]||botName:match.mode==='training'?'Тренировочный бот':'Бот',enemy.x,enemy.y-58);ctx.restore();}
        }
        for(const t of trainingTargets.filter(t=>match.mode!=='gems' && !t.out && !t.safe && inPlane(t)&&inViewport(t.x,t.y,100))) {
            ctx.fillStyle='#b04a55'; ctx.beginPath(); ctx.arc(t.x,t.y,24,0,7); ctx.fill();
        }
        for(const t of throws) {
            const u=Math.max(0,Math.min(1,t.age/30)), x=t.x+(t.tx-t.x)*u, y=t.y+(t.ty-t.y)*u;
            if(!inViewport(x,y,82))continue;
            if(t.fxStyle)drawSkinProjectile(ctx,x,y-70*Math.sin(Math.PI*u),t.fxAngle,t.fxStyle.fighter,t.fxStyle.skin);
            ctx.fillStyle='#17213488';ctx.beginPath();ctx.ellipse(x,y,9,4,0,0,7);ctx.fill();
            if(t.type==='meepleWalls'){
                ctx.save();ctx.translate(x,y-70*Math.sin(Math.PI*u));ctx.rotate(u*Math.PI);
                ctx.fillStyle='#fff0f9';ctx.strokeStyle='#b15d92';ctx.lineWidth=2;
                ctx.fillRect(-8,-8,16,16);ctx.strokeRect(-8,-8,16,16);ctx.restore();
                continue;
            }
            ctx.fillStyle=t.type==='mine'?'#81dbff':'#ffbd5e';ctx.beginPath();ctx.arc(x,y-70*Math.sin(Math.PI*u),11,0,7);ctx.fill();
        }
        if(match.mode==='duel') {
            ctx.save();ctx.textAlign='center';ctx.fillStyle='white';ctx.font='bold 14px sans-serif';
            ctx.fillText(fighterNames[botTrio[Math.min(match.kills,2)]],enemy.x,enemy.y-57);ctx.restore();
        }
        if(pip.active) { ctx.fillStyle = "yellow"; ctx.beginPath(); ctx.arc(pip.x, pip.y, 15, 0, 7); ctx.fill(); }
        ctx.save(); if(p.out)ctx.globalAlpha=.18; if(p.hiddenTicks)ctx.globalAlpha=.4;ctx.translate(localPose.x,localPose.y-(localPose.altitude||0)); ctx.scale(p.scale, p.scale);
        if(p.gadgetFlash>0){
            const u=1-p.gadgetFlash/24;
            ctx.strokeStyle=BRAWLERS[current].color;ctx.lineWidth=3;
            for(let i=0;i<6;i++){
                const angle=i*Math.PI/3;
                ctx.beginPath();ctx.moveTo(Math.cos(angle)*(25+18*u),Math.sin(angle)*(25+18*u));
                ctx.lineTo(Math.cos(angle)*(34+22*u),Math.sin(angle)*(34+22*u));ctx.stroke();
            }
        }
        if(p.shield > 0) { ctx.strokeStyle = "#4caf50"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0,0,30,0,7); ctx.stroke(); }
        if(p.boostTimer > 0) { ctx.shadowBlur = 15; ctx.shadowColor = "yellow"; ctx.strokeStyle = "yellow"; ctx.strokeRect(-22,-22,44,44); }
        drawFighterBody(ctx,0,0,22,current,(window.roomLoadout?.(0)?.skin??selectedFighterSkin(current)),localPose);
        ctx.restore();
        ctx.save(); ctx.font="bold 14px Arial"; ctx.textAlign="center"; ctx.lineWidth=3; ctx.strokeStyle="#17202a"; ctx.fillStyle="white";
        const label=window.playerNickname || "Player"; if(match.mode!=='gems'){ctx.strokeText(label,localPose.x,localPose.y-78); ctx.fillText(label,localPose.x,localPose.y-78);} ctx.restore();
        if(window.roomPreview && !realm){for(const remote of Object.values(window.remotePlayers||{})){const x=remote.x*tlbsWorld.width,y=remote.y*tlbsWorld.height;ctx.save();ctx.fillStyle="#62cfff";ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.fillStyle="white";ctx.font="14px Arial";ctx.textAlign="center";ctx.fillText(remote.nickname,x,y-35);ctx.restore()}}
        if(match.mode!=='training' && match.mode!=='gems') {
            ctx.save();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 13px sans-serif';
            const score=match.mode==='arms'?'Боец '+Math.min(match.order.length,1+Math.floor(match.kills/2))+'/'+match.order.length+' · '+match.kills+'/'+(2*match.order.length):match.kills+' : '+match.deaths;
            ctx.fillText(score,tlbsCamera.x+arenaView().width/2,tlbsCamera.y+75);ctx.restore();
        }
        if(current==='Sam'&&p.samGloves)drawSamGloves(ctx,p.samGloves.x,p.samGloves.y,0,true);
        if(current==='Inertia'&&p.inertiaMeter>=35){
            ctx.save();ctx.translate(localPose.x,localPose.y);ctx.rotate(p.inertiaHeading||0);
            ctx.strokeStyle=p.inertiaMeter>=99?'#ffe29e':'#f2a563';ctx.lineWidth=3;
            for(let lane=-1;lane<=1;lane++){
                const y=lane*12,trail=28+p.inertiaMeter*.3;
                ctx.beginPath();ctx.moveTo(-trail,y);ctx.lineTo(-24,y*.7);ctx.stroke();
            }
            ctx.restore();
        }
        if(current==='Rytma')for(const mark of p.rytmaMarks){
            if(!inViewport(mark.x,mark.y,18))continue;
            ctx.save();ctx.strokeStyle='#ffd6e6';ctx.lineWidth=3;
            ctx.beginPath();ctx.arc(mark.x,mark.y,10,0,Math.PI*2);ctx.stroke();ctx.restore();
        }
        paintTeamHUD();
        if(p.hiddenTicks){ctx.save();ctx.fillStyle='white';ctx.textAlign='center';ctx.fillText('Скрыт · '+Math.ceil(p.hiddenTicks/60)+' с',localPose.x,localPose.y+65);ctx.restore();}
        if(match.mode==='gems')drawGemActors();
        for(const a of new Set([p,...(arena?.actors||[enemy,...trainingTargets])]))if(inPlane(a)&&inViewport(a.x,a.y,115+(a.altitude||0)))tlbsActorHUD(a,a===p);
        drawPin(localPose.x,localPose.y,activePin);
        drawPin(enemy.x, enemy.y, enemyPin);
        for(const actor of arena?.actors||[]){
            const pin=window.roomActorPin?.(actor.slot);
            if(pin&&!actor.out&&inPlane(actor))drawPin(actor.x,actor.y,pin);
        }
        for(const b of bullets){
            if(b.fxStyle&&inViewport(b.x,b.y,30)){
                const angle=Number.isFinite(b.vx)?Math.atan2(b.vy,b.vx):b.angle;
                drawSkinProjectile(ctx,b.x,b.y,angle,b.fxStyle.fighter,b.fxStyle.skin);
            }
        }
        bullets.forEach(b=>{if(!inViewport(b.x,b.y,24+(b.size||0)))return;if(!['griffCoin','griffNote'].includes(b.special)){drawCombatProjectile(b);return;}ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.lineWidth=2;ctx.strokeStyle='#715c24';if(b.special==='griffCoin'){ctx.fillStyle='#ffd34e';ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fill();ctx.stroke();}else{ctx.fillStyle='#9ee4a1';ctx.fillRect(-11,-6,22,12);ctx.strokeRect(-11,-6,22,12);ctx.fillStyle='#39764a';ctx.fillRect(-3,-4,6,8);}ctx.restore();});
        tlbsPaintHits();
        paintHammer();paintWaves();
        for(const f of attackFx){
            const u=Math.max(0,Math.min(1,f.age/18)),s=f.shape;
            ctx.save();if(p.out||f.fighter!==current){ctx.restore();continue;}ctx.translate(localPose.x,localPose.y-(localPose.altitude||0));ctx.rotate(f.angle);
            ctx.globalAlpha=(1-u)*.65;ctx.strokeStyle=f.color;ctx.fillStyle=f.color;ctx.lineWidth=3;
            if(typeof tlbsDrawWeapon==='function'&&tlbsDrawWeapon(f,u)) {ctx.restore();continue;}
            if(['Barley','Dynamike','Tick'].includes(f.fighter)){ctx.save();ctx.rotate(-.8+u*1.6);ctx.fillStyle=f.color;ctx.fillRect(12,-7,25,14);ctx.strokeStyle='#fff';ctx.strokeRect(12,-7,25,14);ctx.restore();}
            else if(['El_Primo','Rosa','Edgar','Kit'].includes(f.fighter)){for(const side of [-1,1]){ctx.beginPath();ctx.arc(18+u*30,side*13,9*(1-u)+4,0,7);ctx.fill();}}
            else if(['Mortis','Bibi','Fang'].includes(f.fighter)){ctx.beginPath();ctx.arc(0,0,24+u*42,-.8+u,.5+u);ctx.stroke();}
            else {ctx.beginPath();ctx.moveTo(18,-7);ctx.lineTo(34+u*15,0);ctx.lineTo(18,7);ctx.fill();}
            if(s.kind==='fan'){ctx.beginPath();ctx.arc(0,0,s.range*(.25+.75*u),-s.spread,s.spread);ctx.stroke();}
            else if(s.kind==='landing'||s.kind==='jump'){ctx.beginPath();ctx.arc(0,0,22+u*18,0,Math.PI*2);ctx.stroke();}
            else {const reach=Math.min(s.range,75);ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(reach*(.5+.5*u),-9*(1-u));ctx.lineTo(reach*(.5+.5*u),9*(1-u));ctx.closePath();ctx.fill();}
            ctx.restore();
        }
        zones.forEach(z => {
            if(!inViewport(z.x,z.y,Math.max(0,z.r||0)+70))return;
            if(z.type==='fire'||z.type==='emberTrack'){
                drawFireZone(ctx,z,graphicsQuality());return;
            }
            if(z.type==='meepleRule'){
                ctx.save();ctx.fillStyle='#c87ce640';ctx.strokeStyle='#f6c9ff';ctx.lineWidth=3;ctx.setLineDash([9,7]);
                ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();
                return;
            }
            if(z.type==='originalPulse'||z.pulseBlast){
                drawArenaPulse(ctx,z);
                return;
            }
            if(z.type==='beeField'||z.type==='barleyAid'||z.type==='pocoAid'||z.type==='lumenBeacon'){
                ctx.save();ctx.strokeStyle=z.type==='beeField'?'#ffe28e':'#9fffc4';ctx.lineWidth=2;
                for(let i=0;i<6;i++){
                    const angle=i*Math.PI/3;
                    ctx.beginPath();ctx.arc(z.x,z.y,z.r,angle,angle+.46);ctx.stroke();
                }
                ctx.restore();return;
            }
            if(z.type==='griffPiggy'){ctx.save();ctx.translate(z.x,z.y-(z.life>120?Math.sin(Math.PI*Math.max(0,Math.min(1,(144-z.life)/24)))*45:0));ctx.fillStyle='#f39ab5';ctx.strokeStyle='#733d55';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,21,15,0,0,7);ctx.fill();ctx.stroke();ctx.fillRect(14,-5,12,10);ctx.fillRect(-12,10,7,9);ctx.fillRect(8,10,7,9);ctx.fillStyle='#733d55';ctx.fillRect(-7,-13,14,3);ctx.fillRect(10,-6,3,3);ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText((Math.min(120,z.life)/60).toFixed(1),0,-24);ctx.restore();return;}

            if(drawSummon(z))return;
            if(z.type==='boMine') {
                ctx.save();ctx.strokeStyle=z.fuse?'#ff995e':'#bbcdd580';
                ctx.lineWidth=z.fuse?3:1;ctx.beginPath();ctx.arc(z.x,z.y,z.fuse?8+(24-z.fuse)*1.5:7,0,7);ctx.stroke();ctx.restore();return;
            }
            if(z.type==='gravity') ctx.fillStyle="rgba(0,0,0,0.6)";
            else if(z.type==='mine') ctx.fillStyle="rgba(255,0,0,0.5)";
            else if(z.type==='turret') ctx.fillStyle="rgba(255,87,34,0.6)";
            else ctx.fillStyle="rgba(255,255,0,0.4)";
            ctx.beginPath(); ctx.arc(z.x,z.y,z.r,0,7); ctx.fill(); 
        });
        if(superFx&&!['Sam','Byron','Rytma','Inertia','Pearl','Meridian'].includes(superFx.fighter)&&inViewport(superFx.x,superFx.y,145)) {
            const u=Math.max(0,Math.min(1,superFx.age/45));
            ctx.save();ctx.globalAlpha=Math.sin(Math.PI*(0.12+0.88*u));
            ctx.strokeStyle='#ffdb72';ctx.lineWidth=3;ctx.beginPath();
            ctx.arc(superFx.x,superFx.y,25+48*u,0,Math.PI*2);ctx.stroke();
            ctx.strokeStyle=BRAWLERS[superFx.fighter]?.color||'#ffdb72';
            ctx.lineWidth=5*(1-u)+1;
            ctx.beginPath();ctx.arc(superFx.x,superFx.y,18+85*u,0,Math.PI*2);ctx.stroke();
            const rays=[4,8,12][graphicsQuality()];
            for(let i=0;i<rays;i++){
                const a=i*Math.PI*2/rays+u*.8, radius=25+95*u;
                ctx.beginPath();ctx.moveTo(superFx.x+Math.cos(a)*radius,superFx.y+Math.sin(a)*radius);
                ctx.lineTo(superFx.x+Math.cos(a)*(radius+18*(1-u)),superFx.y+Math.sin(a)*(radius+18*(1-u)));ctx.stroke();
            }
            ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff4bd';
            ctx.fillText('Супер · '+(typeof fighterNames!=='undefined'?fighterNames[superFx.fighter]:superFx.fighter),superFx.x,superFx.y-42-14*u);
            ctx.restore();
        }
        if(drag) {
            ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#ffffff30';ctx.strokeStyle='#fff';ctx.lineWidth=2;
            ctx.beginPath();ctx.arc(drag.x,drag.y,16,0,7);ctx.fill();ctx.stroke();
            if(aimPoint) {ctx.beginPath();ctx.moveTo(drag.x,drag.y);ctx.lineTo(drag.x+aimPoint.x,drag.y+aimPoint.y);ctx.stroke();}
            ctx.restore();
        }
        ctx.restore();
        if(!touchControls) return;
        ctx.save();
        ctx.globalAlpha=window.tlbsControlOpacity??.85;
        for(const j of [joyL,joyR,joyU]){
            if(!j.active)continue;
            const scale=window.tlbsControlScale*controlSize(j===joyL?'move':j===joyR?'attack':'super');
            const r=42*scale,dx=j.cx-j.x,dy=j.cy-j.y,d=Math.hypot(dx,dy),k=d>r?r/d:1;
            ctx.fillStyle='#10182766';ctx.strokeStyle=j===joyU?'#ffdb72':j===joyR?'#ff7777':'#a6dfff';ctx.lineWidth=2;
            ctx.beginPath();ctx.arc(j.x,j.y,r,0,Math.PI*2);ctx.fill();ctx.stroke();
            ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(j.x+dx*k,j.y+dy*k,17*scale,0,Math.PI*2);ctx.fill();
        }
        for(const [name,j,label,color] of [['move',joyL,'↔','#a6dfff'],['attack',joyR,'➤','#ff9999'],['super',joyU,'★','#ffdb72']]){
            if(j.active||(j===joyU&&isUltReady))continue;
            const home=controlHome(name);
            ctx.fillStyle='#10182766';ctx.strokeStyle=color;ctx.lineWidth=2;
            ctx.beginPath();ctx.arc(home.x,home.y,27*controlSize(name),0,Math.PI*2);ctx.fill();ctx.stroke();
            ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 19px system-ui';ctx.fillText(label,home.x,home.y);
        }
        if(isUltReady&&!joyU.active){const h=superHome();ctx.fillStyle='#ffcf55aa';ctx.beginPath();ctx.arc(h.x,h.y,30*controlSize('super'),0,Math.PI*2);ctx.fill();ctx.fillStyle='#352100';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(tlbsSuperIcon(),h.x,h.y);}
        ctx.restore();
        ctx.globalAlpha = 1;
    }

try {
    const saved=localStorage.getItem('tlbs.fighter');
    if(Object.hasOwn(BRAWLERS,saved)) {
        current=saved;
        document.getElementById('active-name').textContent=current.replace('_',' ');

    }
} catch {}

const gadgetControl=document.getElementById('tlbs-gadget');
let gadgetPointer=null;
gadgetControl.addEventListener('pointerdown',event=>{
    if(gadgetControl.disabled||gadgetPointer||event.button!==0)return;
    event.preventDefault();
    const aimed=current==='Griff'&&p.gadgetChoice==='0';
    gadgetPointer={id:event.pointerId,x:event.clientX,y:event.clientY,aimed};
    if(aimed)tlbsGadgetAim=Math.atan2(enemy.y-p.y,enemy.x-p.x);
    gadgetControl.setPointerCapture(event.pointerId);
    if(!aimed)tlbsUseGadget();
});
gadgetControl.addEventListener('pointermove',event=>{
    if(!gadgetPointer?.aimed||gadgetPointer.id!==event.pointerId||tlbsGadgetAim===null)return;
    const dx=event.clientX-gadgetPointer.x,dy=event.clientY-gadgetPointer.y;
    if(Math.hypot(dx,dy)>8)tlbsGadgetAim=Math.atan2(dy,dx);
});
function finishGadgetPointer(event){
    if(gadgetPointer?.id!==event.pointerId)return;
    const angle=tlbsGadgetAim;
    const aimed=gadgetPointer.aimed;
    gadgetPointer=null;tlbsGadgetAim=null;
    if(aimed&&event.type==='pointerup'&&angle!==null)tlbsUseGadget(angle);
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])gadgetControl.addEventListener(name,finishGadgetPointer);
gadgetControl.addEventListener('click',event=>{if(event.detail===0)tlbsUseGadget();});
