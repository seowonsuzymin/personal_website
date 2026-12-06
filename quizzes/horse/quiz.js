/* What Horse Breed Are You? */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    /* a cartoon horse face, seen from the front; each breed changes the colours and details */
    function horse(o) {
        const earL = 'M33 30 Q27 14 33 5 Q42 13 44 24 Z';
        const earR = 'M67 30 Q73 14 67 5 Q58 13 56 24 Z';
        return '<svg viewBox="0 0 100 100" width="88" height="88">' +
            (o.behind || '') +
            '<path d="' + earL + '" fill="' + o.coat + '" stroke="' + o.line + '" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="' + earR + '" fill="' + o.coat + '" stroke="' + o.line + '" stroke-width="3" stroke-linejoin="round"/>' +
            '<ellipse cx="50" cy="' + (o.headY || 46) + '" rx="' + (o.headRx || 20) + '" ry="' + (o.headRy || 27) + '" ' +
            'fill="' + o.coat + '" stroke="' + o.line + '" stroke-width="3"/>' +
            (o.marks || '') +
            '<ellipse cx="50" cy="73" rx="16" ry="13" fill="' + o.muzzle + '" stroke="' + o.line + '" stroke-width="3"/>' +
            (o.forelock || '') +
            '<circle cx="41" cy="45" r="4.4" fill="#ffffff"/><circle cx="59" cy="45" r="4.4" fill="#ffffff"/>' +
            '<circle cx="41.6" cy="45.6" r="2.8" fill="#2a2326"/><circle cx="59.6" cy="45.6" r="2.8" fill="#2a2326"/>' +
            '<ellipse cx="44" cy="74" rx="2.4" ry="3.2" fill="' + o.nose + '"/>' +
            '<ellipse cx="56" cy="74" rx="2.4" ry="3.2" fill="' + o.nose + '"/>' +
            '<path d="M45 81 Q50 84.5 55 81" stroke="' + o.nose + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
            '</svg>';
    }

    const ART = {
        /* glossy black, with a long wavy mane down both sides */
        friesian: horse({
            coat: '#3a3540', line: '#1c1a20', muzzle: '#4a4450', nose: '#121015',
            behind:
                '<path d="M34 24 Q20 40 26 56 Q20 66 28 80" stroke="#1c1a20" stroke-width="9" fill="none" stroke-linecap="round"/>' +
                '<path d="M66 24 Q80 40 74 56 Q80 66 72 80" stroke="#1c1a20" stroke-width="9" fill="none" stroke-linecap="round"/>',
            forelock: '<path d="M40 20 Q52 12 60 21 Q52 24 52 34 Q47 28 41 36 Q37 28 40 20 Z" fill="#1c1a20"/>'
        }),
        /* bay brown, with a white stripe and a short neat forelock */
        thoroughbred: horse({
            coat: '#9a5a35', line: '#5e3520', muzzle: '#7a4428', nose: '#2a1810',
            marks: '<path d="M50 24 Q47 44 46 62 L54 62 Q53 44 50 24 Z" fill="#ffffff"/>',
            forelock: '<path d="M44 20 Q50 13 56 20 Q50 25 44 20 Z" fill="#2a1d18"/>'
        }),
        /* soft grey-white, with a silky forelock swept to one side */
        arabian: horse({
            coat: '#f4f1f3', line: '#9b97a8', muzzle: '#8a8590', nose: '#3a3640',
            forelock: '<path d="M42 19 Q54 12 62 22 Q54 22 48 33 Q46 26 42 19 Z" fill="#cfcbd8"/>'
        }),
        /* a short round chestnut face, with a big fluffy forelock */
        shetland: horse({
            coat: '#c98a4b', line: '#8a5528', muzzle: '#e9c08f', nose: '#5a3418',
            headY: 48, headRx: 23, headRy: 24,
            forelock:
                '<g fill="#f6e2b3" stroke="#d9b878" stroke-width="2">' +
                '<circle cx="39" cy="27" r="8"/><circle cx="61" cy="27" r="8"/>' +
                '<circle cx="50" cy="22" r="10"/><circle cx="44" cy="33" r="6.5"/><circle cx="56" cy="33" r="6.5"/>' +
                '</g>'
        }),
        /* white with brown spots, and a thin wispy forelock */
        appaloosa: horse({
            coat: '#fbf8f2', line: '#8a7764', muzzle: '#d9c3b8', nose: '#4a3428',
            marks:
                '<g fill="#7a5236">' +
                '<circle cx="38" cy="30" r="3.2"/><circle cx="62" cy="33" r="3.8"/><circle cx="35" cy="56" r="3.6"/>' +
                '<circle cx="64" cy="55" r="3"/><circle cx="50" cy="38" r="2.4"/><circle cx="57" cy="62" r="2.2"/>' +
                '</g>' +
                '<circle cx="45" cy="70" r="2" fill="#a68676"/><circle cx="58" cy="79" r="1.8" fill="#a68676"/>',
            forelock: '<path d="M46 19 L45 31 M50 18 L50 32 M54 19 L55 31" stroke="#7a5236" stroke-width="2.6" stroke-linecap="round"/>'
        })
    };

    QUIZZES.push({
        id: 'horse',
        type: 'personality',
        art: ART,
        icon: 'fa-solid fa-horse',
        title: { en: 'What Horse Breed Are You?', ko: '나는 어떤 품종의 말일까?' },
        blurb: {
            en: 'Find out what type of horse you are.',
            ko: '말이 되면 무슨 품종일지 찾아보세요.'
        },

        /* every question has one answer for each breed (2 points),
           and each answer gives 1 point to a second breed */
        questions: [
            {
                q: { en: 'Pick an animal friend to share your paddock with:', ko: '목장을 함께 쓸 동물 친구를 골라보세요' },
                options: [
                    { t: { en: 'A speedy goat. Real racehorses often have goat friends!', ko: '날쌘 염소. 진짜 경주마들도 염소 친구가 있대요!' }, s: { thoroughbred: 2, arabian: 1 } },
                    { t: { en: 'An elegant swan from the castle pond.', ko: '성 연못에 사는 우아한 백조' }, s: { friesian: 2, shetland: 1 } },
                    { t: { en: 'A sleepy barn cat who naps on your back.', ko: '내 등 위에서 낮잠 자는 졸린 헛간 고양이' }, s: { appaloosa: 2, friesian: 1 } },
                    { t: { en: 'A cheeky donkey who helps you steal snacks.', ko: '간식 훔치는 걸 도와주는 장난꾸러기 당나귀' }, s: { shetland: 2, thoroughbred: 1 } },
                    { t: { en: 'A wise old falcon with stories about faraway places.', ko: '먼 곳 이야기를 들려주는 지혜로운 늙은 매' }, s: { arabian: 2, appaloosa: 1 } }
                ]
            },
            {
                q: { en: "Every horse has a signature sound. What's yours?", ko: '모든 말에게는 나만의 소리가 있어요. 나의 소리는?' },
                options: [
                    { t: { en: 'A happy, sleepy sigh.', ko: '행복하고 나른한 한숨, "후우~"' }, s: { appaloosa: 2, arabian: 1 } },
                    { t: { en: 'A soft nicker whenever a friend arrives.', ko: '친구가 올 때마다 내는 부드러운 "흐흥" 소리' }, s: { arabian: 2, thoroughbred: 1 } },
                    { t: { en: 'A deep, dramatic snort.', ko: '깊고 드라마틱한 콧김, "푸르르!"' }, s: { friesian: 2, appaloosa: 1 } },
                    { t: { en: 'A loud squeal the moment snacks appear.', ko: '간식이 보이는 순간 터지는 우렁찬 외침' }, s: { shetland: 2, friesian: 1 } },
                    { t: { en: 'An excited whinny before every race.', ko: '경주 전마다 터지는 신나는 "히히힝!"' }, s: { thoroughbred: 2, shetland: 1 } }
                ]
            },
            {
                q: { en: 'It is a sunny morning in the pasture. What do you do first?', ko: '햇살 좋은 아침, 목장에서 제일 먼저 하는 일은?' },
                options: [
                    { t: { en: 'Sneak to the hay pile before anyone else wakes up.', ko: '다들 일어나기 전에 건초 더미로 몰래 가기' }, s: { shetland: 2, appaloosa: 1 } },
                    { t: { en: 'Race the wind to the far fence and back.', ko: '바람이랑 저쪽 울타리까지 달리기 시합하기' }, s: { thoroughbred: 2, friesian: 1 } },
                    { t: { en: 'Lie in the soft grass and watch the clouds.', ko: '푹신한 풀밭에 누워 구름 구경하기' }, s: { appaloosa: 2, shetland: 1 } },
                    { t: { en: 'Explore a path nobody has taken yet.', ko: '아무도 안 가본 길 탐험하기' }, s: { arabian: 2, thoroughbred: 1 } },
                    { t: { en: 'Trot slowly past everyone so they can admire my mane.', ko: '모두가 내 갈기를 감상할 수 있게 천천히 지나가기' }, s: { friesian: 2, arabian: 1 } }
                ]
            },
            {
                q: { en: 'Pick a snack from the stable treat bucket:', ko: '마구간 간식 통에서 하나를 골라보세요' },
                options: [
                    { t: { en: 'A shiny red apple. Classic and elegant.', ko: '반짝이는 빨간 사과. 클래식하고 우아하게.' }, s: { friesian: 2, appaloosa: 1 } },
                    { t: { en: 'Sweet dates, like a treat from the desert.', ko: '사막에서 온 간식 같은 달콤한 대추야자' }, s: { arabian: 2, friesian: 1 } },
                    { t: { en: 'A bit of everything. Carrot, mint, sugar cube, why choose?', ko: '조금씩 다! 당근, 박하사탕, 각설탕. 왜 하나만 골라요?' }, s: { appaloosa: 2, shetland: 1 } },
                    { t: { en: 'Whatever is in your pocket. Is that a sandwich?', ko: '네 주머니에 있는 거. 그거 샌드위치야?' }, s: { shetland: 2, thoroughbred: 1 } },
                    { t: { en: 'A quick scoop of oats. I have places to be!', ko: '귀리 한 입 후다닥. 나 바쁘거든요!' }, s: { thoroughbred: 2, arabian: 1 } }
                ]
            },
            {
                q: { en: 'How would you wear your mane?', ko: '갈기를 어떤 스타일로 할까요?' },
                options: [
                    { t: { en: 'A big fluffy mess that falls over my eyes.', ko: '눈을 덮는 크고 복슬복슬한 머리' }, s: { shetland: 2, appaloosa: 1 } },
                    { t: { en: 'Silky and swishy, flicking in the breeze.', ko: '바람에 찰랑이는 비단결 머리' }, s: { arabian: 2, friesian: 1 } },
                    { t: { en: 'Long and wavy, all the way to my knees.', ko: '무릎까지 내려오는 길고 웨이브진 머리' }, s: { friesian: 2, arabian: 1 } },
                    { t: { en: 'Short and neat. Nothing slows me down.', ko: '짧고 단정하게. 아무것도 날 느리게 못 해요.' }, s: { thoroughbred: 2, shetland: 1 } },
                    { t: { en: 'Something nobody else has. I like being different.', ko: '아무도 안 한 스타일. 남들과 다른 게 좋아요.' }, s: { appaloosa: 2, thoroughbred: 1 } }
                ]
            },
            {
                q: { en: 'It is the big horse show! Which event do you enter?', ko: '드디어 말 대회 날! 어떤 종목에 나갈까요?' },
                options: [
                    { t: { en: 'The flat race. Just me, the track and the finish line.', ko: '경주. 나와 트랙, 그리고 결승선만 있으면 돼요.' }, s: { thoroughbred: 2, arabian: 1 } },
                    { t: { en: 'The trail class: calmly crossing bridges and puddles.', ko: '트레일 종목: 다리와 웅덩이를 침착하게 건너기' }, s: { appaloosa: 2, friesian: 1 } },
                    { t: { en: 'Dressage: dancing to music with perfect moves.', ko: '마장마술: 음악에 맞춰 완벽하게 춤추기' }, s: { friesian: 2, appaloosa: 1 } },
                    { t: { en: 'The endurance ride: 100 km over hills and sand.', ko: '장거리 경기: 언덕과 모래밭을 지나 100km 달리기' }, s: { arabian: 2, thoroughbred: 1 } },
                    { t: { en: 'The costume class, dressed as a tiny dinosaur.', ko: '코스튬 대회. 꼬마 공룡 옷을 입고!' }, s: { shetland: 2, friesian: 1 } }
                ]
            },
            {
                q: { en: 'A thunderstorm rolls over the stable. You...', ko: '마구간 위로 천둥번개가 몰려와요. 나는...' },
                options: [
                    { t: { en: 'Watch the lightning with wide, curious eyes.', ko: '호기심 가득한 눈으로 번개를 구경해요.' }, s: { arabian: 2, shetland: 1 } },
                    { t: { en: 'Fluff up your coat and carry on. You have seen worse!', ko: '털을 부풀리고 하던 일 계속. 이 정도는 아무것도 아니에요!' }, s: { shetland: 2, arabian: 1 } },
                    { t: { en: 'Pace and stamp. So much energy and nowhere to run!', ko: '이리저리 서성이며 발을 굴러요. 에너지는 넘치는데 달릴 곳이 없어요!' }, s: { thoroughbred: 2, shetland: 1 } },
                    { t: { en: 'Stand nose to tail with your best friend until it passes.', ko: '제일 친한 친구와 꼭 붙어서 지나갈 때까지 기다려요.' }, s: { appaloosa: 2, thoroughbred: 1 } },
                    { t: { en: 'Toss your mane at the thunder. Very dramatic.', ko: '천둥을 향해 갈기를 휘날려요. 아주 드라마틱하게.' }, s: { friesian: 2, thoroughbred: 1 } }
                ]
            },
            {
                q: { en: 'Someone leaves the gate open by mistake! You...', ko: '누가 실수로 문을 열어두고 갔어요! 나는...' },
                options: [
                    { t: { en: 'Head straight for the vegetable garden.', ko: '곧장 텃밭으로 직행해요.' }, s: { shetland: 2, thoroughbred: 1 } },
                    { t: { en: 'Wander out, look around, and come back when you feel like it.', ko: '어슬렁 나가서 둘러보고, 내키면 돌아와요.' }, s: { appaloosa: 2, arabian: 1 } },
                    { t: { en: 'Lead the whole herd on an adventure.', ko: '무리 전체를 이끌고 모험을 떠나요.' }, s: { arabian: 2, thoroughbred: 1 } },
                    { t: { en: 'Wait politely. A proper horse waits to be invited.', ko: '얌전히 기다려요. 멋진 말은 초대받을 때까지 기다리는 법이죠.' }, s: { friesian: 2, appaloosa: 1 } },
                    { t: { en: 'You are already halfway down the road. Bye!', ko: '벌써 길 반쯤 달려갔어요. 안녕!' }, s: { thoroughbred: 2, shetland: 1 } }
                ]
            },
            {
                q: { en: 'Your rider is having a bad day. How do you cheer them up?', ko: '나를 타는 친구가 기분이 안 좋아요. 어떻게 기운을 북돋아 줄까요?' },
                options: [
                    { t: { en: 'Rest your big head gently on their shoulder.', ko: '커다란 머리를 어깨에 살며시 기대요.' }, s: { friesian: 2, appaloosa: 1 } },
                    { t: { en: 'Do something silly, like stealing their hat.', ko: '모자를 훔쳐 가는 것처럼 엉뚱한 장난을 쳐요.' }, s: { shetland: 2, friesian: 1 } },
                    { t: { en: 'Take them for a fast gallop to blow the sadness away.', ko: '신나게 달려서 슬픔을 바람에 날려버려요.' }, s: { thoroughbred: 2, arabian: 1 } },
                    { t: { en: 'Stay close and calm. Sometimes being there is enough.', ko: '곁에서 차분히 있어줘요. 함께 있는 것만으로 충분할 때도 있으니까요.' }, s: { appaloosa: 2, friesian: 1 } },
                    { t: { en: 'Nuzzle them. You always know exactly how they feel.', ko: '코로 살살 비벼요. 친구 마음은 내가 제일 잘 알아요.' }, s: { arabian: 2, shetland: 1 } }
                ]
            },
            {
                q: { en: 'Where would you build your dream stable?', ko: '꿈의 마구간을 어디에 지을까요?' },
                options: [
                    { t: { en: 'At the edge of a golden desert, under a sky full of stars.', ko: '별이 가득한 하늘 아래, 황금빛 사막 끝자락에' }, s: { arabian: 2, appaloosa: 1 } },
                    { t: { en: 'In an old castle courtyard with tall stone arches.', ko: '높은 돌 아치가 있는 오래된 성 안뜰에' }, s: { friesian: 2, arabian: 1 } },
                    { t: { en: 'On a windy island with cliffs and puffins.', ko: '절벽과 퍼핀이 있는 바람 부는 섬에' }, s: { shetland: 2, appaloosa: 1 } },
                    { t: { en: 'Next to a racetrack, where crowds cheer every morning.', ko: '매일 아침 관중의 함성이 들리는 경마장 옆에' }, s: { thoroughbred: 2, friesian: 1 } },
                    { t: { en: 'By a river in rolling hills, with no fences in sight.', ko: '울타리 하나 없는 언덕 사이 강가에' }, s: { appaloosa: 2, shetland: 1 } }
                ]
            },
            {
                q: { en: 'You win a ribbon! What does it say?', ko: '리본 상을 받았어요! 뭐라고 쓰여 있을까요?' },
                options: [
                    { t: { en: 'Smartest in the Stable', ko: '마구간 최고 똑똑이' }, s: { arabian: 2, thoroughbred: 1 } },
                    { t: { en: 'One of a Kind', ko: '세상에 하나뿐인 말' }, s: { appaloosa: 2, shetland: 1 } },
                    { t: { en: 'Biggest Personality (Smallest Horse)', ko: '가장 큰 개성 (가장 작은 말)' }, s: { shetland: 2, friesian: 1 } },
                    { t: { en: 'Most Graceful', ko: '가장 우아한 말' }, s: { friesian: 2, arabian: 1 } },
                    { t: { en: 'Fastest Hooves', ko: '가장 빠른 발굽' }, s: { thoroughbred: 2, appaloosa: 1 } }
                ]
            },
            {
                q: { en: 'At the end of a long day, how do you relax?', ko: '긴 하루가 끝나면 어떻게 쉬나요?' },
                options: [
                    { t: { en: 'A roll in the mud. The muddier, the better!', ko: '진흙탕에서 뒹굴기. 더러울수록 좋아요!' }, s: { shetland: 2, appaloosa: 1 } },
                    { t: { en: 'A long brush until my coat shines like a mirror.', ko: '털이 거울처럼 반짝일 때까지 빗질 받기' }, s: { friesian: 2, arabian: 1 } },
                    { t: { en: 'Swishing flies away with a friend under a shady tree.', ko: '나무 그늘 아래서 친구랑 꼬리로 파리 쫓기' }, s: { appaloosa: 2, friesian: 1 } },
                    { t: { en: 'A cool-down walk while planning tomorrow\'s race.', ko: '천천히 걸으며 내일 경주 계획 세우기' }, s: { thoroughbred: 2, shetland: 1 } },
                    { t: { en: 'Gazing at the stars and wondering what is out there.', ko: '별을 보며 저 너머엔 뭐가 있을지 상상하기' }, s: { arabian: 2, thoroughbred: 1 } }
                ]
            }
        ],

        results: {
            friesian: {
                name: { en: 'Friesian', ko: '프리지안' },
                tagline: { en: 'Graceful, dramatic and gentle at heart', ko: '우아하고 드라마틱한, 마음은 다정한' },
                desc: {
                    en: 'You have main-character energy! Like a Friesian with its long flowing mane and glossy black coat, you love a little drama and always move with grace. But under all that sparkle is a gentle giant who looks after the people you love.',
                    ko: '당신은 주인공 같은 존재예요! 길게 흘러내리는 갈기와 윤기 나는 검은 털을 가진 프리지안처럼, 조금은 드라마틱하고 언제나 우아하게 움직이죠. 하지만 그 반짝임 아래에는 사랑하는 사람들을 챙기는 다정한 거인이 있어요.'
                },
                traits: {
                    en: ['Graceful', 'A natural performer', 'Gentle giant'],
                    ko: ['우아한', '타고난 공연가', '다정한 거인']
                },
                art: 'friesian',
                bg: 'linear-gradient(135deg, #c9c3e3, #8a82ad)',
                color: '#4d4670'
            },
            thoroughbred: {
                name: { en: 'Thoroughbred', ko: '서러브레드' },
                tagline: { en: 'Fast, fearless and always ready to go', ko: '빠르고 겁 없고 언제나 출발 준비 완료' },
                desc: {
                    en: 'Ready, set, GO! You have energy to spare and you love a challenge, especially one with a finish line. You give everything your all, and your big heart keeps you running long after everyone else slows down.',
                    ko: '준비, 땅! 에너지가 넘치고 도전을 좋아해요. 특히 결승선이 있는 도전이라면 더욱요. 무엇이든 온 힘을 다하고, 다른 사람들이 지칠 때에도 커다란 열정으로 계속 달려가요.'
                },
                traits: {
                    en: ['Energetic', 'Competitive', 'Big-hearted'],
                    ko: ['에너지 넘치는', '승부욕 강한', '열정 가득한']
                },
                art: 'thoroughbred',
                bg: 'linear-gradient(135deg, #ffcf9e, #e88b5a)',
                color: '#b8582c'
            },
            arabian: {
                name: { en: 'Arabian', ko: '아라비안' },
                tagline: { en: 'Clever, curious and full of spirit', ko: '똑똑하고 호기심 많고 생기 넘치는' },
                desc: {
                    en: 'You are one of the smartest horses in the stable, and one of the most curious. You love new places and big adventures, and you could keep going for miles. You are deeply loyal too: once you choose a friend, it is forever.',
                    ko: '마구간에서 가장 똑똑하고, 가장 호기심 많은 말이에요. 새로운 곳과 큰 모험을 좋아하고, 몇십 킬로미터를 달려도 지치지 않죠. 그리고 정말 의리 있어요. 한번 친구가 되면 영원한 친구예요.'
                },
                traits: {
                    en: ['Clever', 'Adventurous', 'Loyal'],
                    ko: ['똑똑한', '모험을 좋아하는', '의리 있는']
                },
                art: 'arabian',
                bg: 'linear-gradient(135deg, #f8ead0, #e7c48a)',
                color: '#a87c30'
            },
            shetland: {
                name: { en: 'Shetland Pony', ko: '셰틀랜드 포니' },
                tagline: { en: 'Small but mighty (and a little bit cheeky)', ko: '작지만 강한, 그리고 살짝 장난꾸러기' },
                desc: {
                    en: 'You might be small, but your personality is HUGE! You are funny, brave and clever, especially when there is a snack involved. A bit stubborn sometimes? Maybe. But nobody makes everyone laugh quite like you do.',
                    ko: '몸은 작아도 성격은 엄청 커요! 웃기고 용감하고 똑똑하죠. 특히 간식이 걸려 있을 때는요. 가끔 고집이 세다고요? 그럴지도요. 하지만 당신만큼 모두를 웃게 만드는 친구는 없어요.'
                },
                traits: {
                    en: ['Funny', 'Brave', 'Snack expert'],
                    ko: ['웃긴', '용감한', '간식 전문가']
                },
                art: 'shetland',
                bg: 'linear-gradient(135deg, #ffdbe5, #ffbfa6)',
                color: '#c8657a'
            },
            appaloosa: {
                name: { en: 'Appaloosa', ko: '애팔루사' },
                tagline: { en: 'One of a kind, spots and all', ko: '점박이 무늬까지 세상에 하나뿐인' },
                desc: {
                    en: 'No two Appaloosas have the same spots, and there is nobody quite like you either. You are calm, steady and easy to be around, and you do things your own way, in your own time. Your friends know they can always count on you.',
                    ko: '똑같은 무늬를 가진 애팔루사는 하나도 없듯이, 당신 같은 사람도 세상에 하나뿐이에요. 차분하고 든든해서 함께 있으면 편안하고, 무엇이든 나만의 방식과 속도로 해내요. 친구들은 언제나 당신을 믿을 수 있어요.'
                },
                traits: {
                    en: ['Unique', 'Calm and steady', 'Dependable'],
                    ko: ['개성 있는', '차분하고 든든한', '믿음직한']
                },
                art: 'appaloosa',
                bg: 'linear-gradient(135deg, #d6f1e3, #a5d6bf)',
                color: '#3f8a6a'
            }
        }
    });
})();
