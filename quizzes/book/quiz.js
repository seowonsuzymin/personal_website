/* Which Book Genre Matches You? */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    /* a closed book seen from the front, with its pages peeking out;
       each genre changes the cover colour and the picture on it */
    function book(o) {
        return '<svg viewBox="0 0 100 100" width="88" height="88">' +
            '<rect x="25" y="16" width="54" height="72" rx="4" fill="#fffaf0" stroke="' + o.line + '" stroke-width="3"/>' +
            '<path d="M76 22 L76 82 M30 85 L72 85" stroke="#e3d9c6" stroke-width="2" stroke-linecap="round"/>' +
            '<rect x="20" y="12" width="54" height="72" rx="5" fill="' + o.cover + '" stroke="' + o.line + '" stroke-width="3"/>' +
            '<rect x="21.5" y="13.5" width="8" height="69" rx="3" fill="' + o.spine + '"/>' +
            '<path d="M30 13.5 L30 82.5" stroke="' + o.line + '" stroke-width="2"/>' +
            o.picture +
            '<path d="M38 72 L66 72" stroke="' + o.title + '" stroke-width="3" stroke-linecap="round"/>' +
            '</svg>';
    }

    /* a little four-pointed sparkle */
    function sparkle(x, y, r, colour) {
        return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y +
            ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y +
            ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z" fill="' + colour + '"/>';
    }

    const ART = {
        /* purple, with a golden crescent moon and stars */
        fantasy: book({
            cover: '#8b6fc7', spine: '#6d52a8', line: '#4e3a7d', title: '#ffd66b',
            picture:
                '<circle cx="50" cy="44" r="13" fill="#ffd66b"/>' +
                '<circle cx="56" cy="39" r="11" fill="#8b6fc7"/>' +
                sparkle(62, 54, 5, '#fff1b8') + sparkle(42, 26, 4, '#fff1b8') + sparkle(66, 28, 3, '#fff1b8')
        }),
        /* deep teal, with a magnifying glass */
        mystery: book({
            cover: '#3f6f73', spine: '#2d5457', line: '#1f3a3c', title: '#f3e3b5',
            picture:
                '<path d="M56 50 L65 60" stroke="#8a5a32" stroke-width="6" stroke-linecap="round"/>' +
                '<circle cx="49" cy="42" r="11" fill="#bfe6e8" fill-opacity="0.55" stroke="#f3e3b5" stroke-width="4"/>' +
                '<path d="M43 38 Q45 34 49 34" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>'
        }),
        /* pink, with a big white heart */
        romance: book({
            cover: '#f2879f', spine: '#d96d85', line: '#a84a60', title: '#ffffff',
            picture:
                '<path d="M52 60 C40 51 36 44 39 38 C42 32 49 32 52 38 C55 32 62 32 65 38 C68 44 64 51 52 60 Z" fill="#ffffff"/>' +
                sparkle(40, 26, 3.5, '#ffe3ea') + sparkle(65, 56, 3, '#ffe3ea')
        }),
        /* navy, with a ringed planet and stars */
        scifi: book({
            cover: '#2f3f78', spine: '#22305e', line: '#151e40', title: '#7fd3e8',
            picture:
                '<circle cx="52" cy="44" r="10" fill="#7fd3e8"/>' +
                '<ellipse cx="52" cy="44" rx="18" ry="5" fill="none" stroke="#ffd66b" stroke-width="3" transform="rotate(-18 52 44)"/>' +
                '<path d="M42 41 Q52 37 62 41" stroke="#5bb8cf" stroke-width="2" fill="none"/>' +
                '<circle cx="38" cy="26" r="1.6" fill="#ffffff"/><circle cx="66" cy="58" r="1.6" fill="#ffffff"/>' +
                '<circle cx="64" cy="24" r="1.2" fill="#ffffff"/><circle cx="40" cy="60" r="1.2" fill="#ffffff"/>'
        }),
        /* nearly black, with a little ghost */
        horror: book({
            cover: '#3a3340', spine: '#29232e', line: '#16121a', title: '#c9c3e3',
            picture:
                '<path d="M41 60 L41 44 Q41 31 52 31 Q63 31 63 44 L63 60 L59.3 56 L55.7 60 L52 56 L48.3 60 L44.7 56 Z" fill="#f4f1f8"/>' +
                '<ellipse cx="48" cy="43" rx="2.4" ry="3.4" fill="#3a3340"/>' +
                '<ellipse cx="56" cy="43" rx="2.4" ry="3.4" fill="#3a3340"/>' +
                '<ellipse cx="52" cy="51" rx="2.2" ry="2.8" fill="#3a3340"/>'
        }),
        /* orange, with a compass */
        adventure: book({
            cover: '#e08a45', spine: '#c06d2e', line: '#7a4a20', title: '#fff3dc',
            picture:
                '<circle cx="52" cy="44" r="14" fill="#fff3dc" stroke="#7a4a20" stroke-width="3"/>' +
                '<path d="M52 32 L56 44 L48 44 Z" fill="#d4544a"/>' +
                '<path d="M52 56 L56 44 L48 44 Z" fill="#9b97a8"/>' +
                '<circle cx="52" cy="44" r="2" fill="#7a4a20"/>'
        })
    };

    QUIZZES.push({
        id: 'book',
        type: 'personality',
        art: ART,
        icon: 'bi bi-book-fill',
        title: { en: 'Which Book Genre Matches You?', ko: '나와 어울리는 책 장르는?' },
        blurb: {
            en: 'Find out which kind of story was written just for you.',
            ko: '나를 위해 쓰인 이야기는 어떤 장르일지 알아보세요.'
        },
        /* "You are a Fantasy!" sounds odd, so this quiz words its result differently */
        resultIntro: { en: 'Your genre is ', ko: '나와 어울리는 장르는 ' },

        /* every question has one answer for each genre (2 points),
           and each answer gives 1 point to a second genre */
        questions: [
            {
                q: { en: 'You walk into a bookshop. Which shelf pulls you in first?', ko: '서점에 들어갔어요. 가장 먼저 끌리는 책장은?' },
                options: [
                    { t: { en: 'The one with dragons on the covers and maps of made-up kingdoms.', ko: '표지엔 용이, 속엔 상상 속 왕국 지도가 있는 책장' }, s: { fantasy: 2, adventure: 1 } },
                    { t: { en: 'A dim corner where every cover has a shadowy figure on it.', ko: '모든 표지에 수상한 그림자가 그려진 어둑한 구석' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: 'Shiny covers with planets, robots and spaceships.', ko: '행성, 로봇, 우주선이 그려진 반짝이는 표지들' }, s: { scifi: 2, mystery: 1 } },
                    { t: { en: 'The table of pastel covers tied with ribbons.', ko: '리본으로 묶인 파스텔 표지 책들이 놓인 테이블' }, s: { romance: 2, fantasy: 1 } },
                    { t: { en: 'The shelf at the very back, where the light keeps flickering.', ko: '맨 뒤쪽, 불빛이 자꾸 깜빡거리는 책장' }, s: { horror: 2, scifi: 1 } },
                    { t: { en: 'Travel books full of dreamy faraway places.', ko: '꿈같은 먼 나라들이 가득한 여행 책' }, s: { adventure: 2, romance: 1 } }
                ]
            },
            {
                q: { en: 'Where is your perfect reading spot?', ko: '나만의 완벽한 독서 장소는?' },
                options: [
                    { t: { en: 'Under the covers with a torch, long after midnight.', ko: '자정이 훌쩍 넘은 시간, 이불 속에서 손전등 켜고' }, s: { horror: 2, mystery: 1 } },
                    { t: { en: 'A window seat in an old castle tower.', ko: '오래된 성 탑의 창가 자리' }, s: { fantasy: 2, romance: 1 } },
                    { t: { en: 'On a train, speeding towards somewhere new.', ko: '새로운 곳을 향해 달리는 기차 안' }, s: { adventure: 2, scifi: 1 } },
                    { t: { en: 'A leather armchair in a quiet library at night.', ko: '밤의 조용한 도서관, 가죽 안락의자' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: 'A picnic blanket in a flower field at sunset.', ko: '노을 지는 꽃밭 위 피크닉 담요' }, s: { romance: 2, fantasy: 1 } },
                    { t: { en: 'A beanbag on a space station, with Earth glowing outside.', ko: '창밖으로 지구가 빛나는 우주정거장의 빈백' }, s: { scifi: 2, adventure: 1 } }
                ]
            },
            {
                q: { en: 'Plot twist! The friendly character was the villain all along. You...', ko: '반전! 친절하던 인물이 사실 악당이었어요. 나는...' },
                options: [
                    { t: { en: 'Was it a clone? A robot? Time travel? I need answers!', ko: '복제인간? 로봇? 시간 여행? 이유를 알아야겠어요!' }, s: { scifi: 2, fantasy: 1 } },
                    { t: { en: '"I knew it! The clues were there in chapter 3."', ko: '"그럴 줄 알았어! 3장에 단서가 있었다고."' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: 'Great, a new enemy to chase across the map!', ko: '좋아, 지도 끝까지 쫓아갈 새로운 적이 생겼어!' }, s: { adventure: 2, scifi: 1 } },
                    { t: { en: 'Maybe they are under an evil spell. They can still be saved!', ko: '나쁜 마법에 걸린 걸 거예요. 아직 구할 수 있어요!' }, s: { fantasy: 2, romance: 1 } },
                    { t: { en: 'Shiver. Now I can\'t trust anyone in this book.', ko: '오싹. 이제 이 책 속 누구도 못 믿겠어요.' }, s: { horror: 2, mystery: 1 } },
                    { t: { en: 'My heart! I have to keep reading to make sure the hero is okay.', ko: '내 마음이 아파요! 주인공이 괜찮은지 계속 읽어야겠어요.' }, s: { romance: 2, adventure: 1 } }
                ]
            },
            {
                q: { en: 'Pick a first line for your next book:', ko: '다음에 읽을 책의 첫 문장을 골라보세요' },
                options: [
                    { t: { en: '"Nobody noticed the missing key until the clock struck thirteen."', ko: '"시계가 열세 번 울리고 나서야, 누군가 열쇠가 없어졌다는 걸 알아차렸다."' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: '"On the night the stars fell, Mira found one glowing in her garden."', ko: '"별이 쏟아진 밤, 미라는 정원에서 빛나는 별 하나를 발견했다."' }, s: { fantasy: 2, romance: 1 } },
                    { t: { en: '"Every night at midnight, the painting in the hallway blinks."', ko: '"매일 자정, 복도에 걸린 그림이 눈을 깜빡인다."' }, s: { horror: 2, fantasy: 1 } },
                    { t: { en: '"In the year 3024, the robots asked us a question we couldn\'t answer."', ko: '"3024년, 로봇들이 우리가 대답할 수 없는 질문을 던졌다."' }, s: { scifi: 2, mystery: 1 } },
                    { t: { en: '"The letter arrived on the first day of spring, signed only: someone who noticed you."', ko: '"봄의 첫날 편지가 도착했다. 보낸 사람은 \'너를 지켜본 누군가\'."' }, s: { romance: 2, adventure: 1 } },
                    { t: { en: '"The map was torn in half, and the other half was on a ship leaving at dawn."', ko: '"지도는 반으로 찢겨 있었고, 나머지 반쪽은 새벽에 떠나는 배에 있었다."' }, s: { adventure: 2, scifi: 1 } }
                ]
            },
            {
                q: { en: 'Which sidekick would you want in your story?', ko: '내 이야기에 함께할 단짝은?' },
                options: [
                    { t: { en: 'A loyal dog who never leaves your side.', ko: '절대 곁을 떠나지 않는 충직한 강아지' }, s: { adventure: 2, romance: 1 } },
                    { t: { en: 'A pocket-sized robot that can scan for clues.', ko: '단서를 스캔하는 손바닥만 한 로봇' }, s: { scifi: 2, mystery: 1 } },
                    { t: { en: 'A tiny dragon who sneezes sparks.', ko: '재채기하면 불꽃이 튀는 꼬마 용' }, s: { fantasy: 2, adventure: 1 } },
                    { t: { en: 'A friendly ghost who can float through walls.', ko: '벽을 통과해 둥둥 떠다니는 친절한 유령' }, s: { horror: 2, scifi: 1 } },
                    { t: { en: 'A talking cat who gives great love advice.', ko: '연애 상담을 잘해주는 말하는 고양이' }, s: { romance: 2, fantasy: 1 } },
                    { t: { en: 'A sharp-eyed raven who remembers everything.', ko: '모든 걸 기억하는 눈 밝은 까마귀' }, s: { mystery: 2, horror: 1 } }
                ]
            },
            {
                q: { en: 'You find a strange little door in the school library. You...', ko: '학교 도서관에서 이상한 작은 문을 발견했어요. 나는...' },
                options: [
                    { t: { en: 'Go and get my best friend first. We do everything together.', ko: '먼저 제일 친한 친구를 데려와요. 우린 뭐든 같이 하니까요.' }, s: { romance: 2, adventure: 1 } },
                    { t: { en: 'Press my ear to it... wait, was that breathing?', ko: '문에 귀를 대 봐요... 잠깐, 방금 숨소리 아니었어?' }, s: { horror: 2, mystery: 1 } },
                    { t: { en: 'Knock three times. Doors like this are always magic.', ko: '세 번 두드려요. 이런 문은 늘 마법의 문이거든요.' }, s: { fantasy: 2, romance: 1 } },
                    { t: { en: 'Look for fingerprints and work out who used it last.', ko: '지문을 찾아서 마지막으로 누가 썼는지 알아내요.' }, s: { mystery: 2, scifi: 1 } },
                    { t: { en: 'Open it right away. Adventure is calling!', ko: '바로 열어요. 모험이 나를 부르고 있어요!' }, s: { adventure: 2, fantasy: 1 } },
                    { t: { en: 'Check whether it\'s a portal, and hope nothing follows me back.', ko: '차원의 문인지 확인해요. 뭔가 따라오지 않기를 바라면서.' }, s: { scifi: 2, horror: 1 } }
                ]
            },
            {
                q: { en: 'Which book cover would you pick up?', ko: '어떤 표지의 책을 집어 들까요?' },
                options: [
                    { t: { en: 'A tiny boat on a huge, stormy sea.', ko: '거대한 폭풍우 바다 위의 작은 배' }, s: { adventure: 2, horror: 1 } },
                    { t: { en: 'Two silhouettes sharing one umbrella in the rain.', ko: '빗속에서 우산 하나를 함께 쓴 두 사람의 실루엣' }, s: { romance: 2, mystery: 1 } },
                    { t: { en: 'A silver city under two moons.', ko: '두 개의 달 아래 은빛 도시' }, s: { scifi: 2, fantasy: 1 } },
                    { t: { en: 'A single red rose lying next to a magnifying glass.', ko: '돋보기 옆에 놓인 빨간 장미 한 송이' }, s: { mystery: 2, romance: 1 } },
                    { t: { en: 'A glowing castle floating among purple clouds.', ko: '보랏빛 구름 사이에 떠 있는 빛나는 성' }, s: { fantasy: 2, scifi: 1 } },
                    { t: { en: 'A dark forest with one lit window far away.', ko: '저 멀리 창문 하나만 불 켜진 어두운 숲' }, s: { horror: 2, adventure: 1 } }
                ]
            },
            {
                q: { en: 'How do you read a book?', ko: '나는 책을 어떻게 읽나요?' },
                options: [
                    { t: { en: 'I stop to look up whether the science could be real.', ko: '중간중간 멈춰서 이 과학이 진짜 가능한지 찾아봐요.' }, s: { scifi: 2, mystery: 1 } },
                    { t: { en: 'Slowly, so I can stay in that world as long as possible.', ko: '천천히요. 그 세계에 최대한 오래 머물고 싶어서요.' }, s: { fantasy: 2, romance: 1 } },
                    { t: { en: 'With snacks and tissues, ready for every feeling.', ko: '간식이랑 휴지를 챙겨서, 모든 감정에 대비하고요.' }, s: { romance: 2, adventure: 1 } },
                    { t: { en: 'By candlelight, for the full spooky effect.', ko: '촛불 하나 켜 두고. 오싹함을 제대로 느껴야 하니까요.' }, s: { horror: 2, fantasy: 1 } },
                    { t: { en: 'Fast! I can\'t stop until I know what happens.', ko: '빠르게! 어떻게 되는지 알기 전엔 못 멈춰요.' }, s: { adventure: 2, horror: 1 } },
                    { t: { en: 'I guess the ending and keep score of how often I\'m right.', ko: '결말을 추리하고, 몇 번 맞혔는지 점수를 매겨요.' }, s: { mystery: 2, scifi: 1 } }
                ]
            },
            {
                q: { en: 'Which superpower would you want in a story?', ko: '이야기 속에서 갖고 싶은 초능력은?' },
                options: [
                    { t: { en: 'Seeing what happened in a room just by touching the walls.', ko: '벽만 만져도 그 방에서 무슨 일이 있었는지 보이는 능력' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: 'Flying anywhere in the world in a second.', ko: '1초 만에 세상 어디든 날아가는 능력' }, s: { adventure: 2, scifi: 1 } },
                    { t: { en: 'Seeing ghosts, and making friends with them.', ko: '유령을 보고, 유령과 친구가 되는 능력' }, s: { horror: 2, romance: 1 } },
                    { t: { en: 'Talking to animals and trees.', ko: '동물, 나무와 대화하는 능력' }, s: { fantasy: 2, adventure: 1 } },
                    { t: { en: 'Knowing exactly how everyone feels.', ko: '모두의 마음을 정확히 읽는 능력' }, s: { romance: 2, mystery: 1 } },
                    { t: { en: 'Building any machine I can imagine.', ko: '상상하는 기계는 뭐든 만드는 능력' }, s: { scifi: 2, fantasy: 1 } }
                ]
            },
            {
                q: { en: 'What should happen in the last chapter?', ko: '마지막 장에서는 무슨 일이 일어나면 좋을까요?' },
                options: [
                    { t: { en: 'The two best friends finally say how they feel, under a sky of fireworks.', ko: '불꽃놀이 하늘 아래, 두 단짝이 마침내 마음을 고백해요.' }, s: { romance: 2, fantasy: 1 } },
                    { t: { en: 'The detective names the culprit in a room full of suspects.', ko: '탐정이 용의자들로 가득한 방에서 범인을 지목해요.' }, s: { mystery: 2, scifi: 1 } },
                    { t: { en: 'The hero comes home after a long journey, wiser and a little taller.', ko: '긴 여정을 마친 주인공이 조금 더 자라고 지혜로워져서 집에 돌아와요.' }, s: { fantasy: 2, adventure: 1 } },
                    { t: { en: 'The monster is gone... or is it?', ko: '괴물은 사라졌어요... 정말일까요?' }, s: { horror: 2, mystery: 1 } },
                    { t: { en: 'A message finally comes back from the stars. It says: "We\'re coming."', ko: '드디어 별에서 답장이 와요. "우리가 간다."' }, s: { scifi: 2, horror: 1 } },
                    { t: { en: 'The friends find the treasure and share it with the whole town.', ko: '친구들이 보물을 찾아서 온 마을과 나눠요.' }, s: { adventure: 2, romance: 1 } }
                ]
            },
            {
                q: { en: 'What would you find at the bottom of your book bag?', ko: '내 책가방 맨 아래에 들어 있을 물건은?' },
                options: [
                    { t: { en: 'A smooth stone that glows faintly in the dark.', ko: '어둠 속에서 은은하게 빛나는 매끈한 돌' }, s: { fantasy: 2, horror: 1 } },
                    { t: { en: 'A compass and a friendship bracelet from my travel buddy.', ko: '나침반, 그리고 여행 친구가 준 우정 팔찌' }, s: { adventure: 2, romance: 1 } },
                    { t: { en: 'A notebook full of codes and clues.', ko: '암호와 단서로 가득한 수첩' }, s: { mystery: 2, scifi: 1 } },
                    { t: { en: 'A bent old key that nobody can explain.', ko: '아무도 출처를 모르는 구부러진 낡은 열쇠' }, s: { horror: 2, fantasy: 1 } },
                    { t: { en: 'A gadget with far too many buttons.', ko: '버튼이 너무 많이 달린 수상한 기계' }, s: { scifi: 2, mystery: 1 } },
                    { t: { en: 'A letter folded into a tiny heart, waiting to be delivered.', ko: '전해 주기만을 기다리는, 작은 하트로 접은 편지' }, s: { romance: 2, adventure: 1 } }
                ]
            },
            {
                q: { en: 'If you were a character, what would readers say about you?', ko: '내가 책 속 인물이라면, 독자들은 나를 뭐라고 할까요?' },
                options: [
                    { t: { en: 'Super smart, and secretly very sweet.', ko: '엄청 똑똑한데, 알고 보면 정말 다정해.' }, s: { scifi: 2, romance: 1 } },
                    { t: { en: 'Fearless. Never stays in one place for long.', ko: '겁이 없어. 한곳에 오래 머무는 법이 없지.' }, s: { adventure: 2, fantasy: 1 } },
                    { t: { en: 'Always three steps ahead. A little bit scary, honestly.', ko: '항상 세 걸음 앞서 있어. 솔직히 좀 무서울 정도야.' }, s: { mystery: 2, horror: 1 } },
                    { t: { en: 'Notices what everyone feels before they say a word.', ko: '말하기도 전에 모두의 마음을 알아차려.' }, s: { romance: 2, mystery: 1 } },
                    { t: { en: 'Full of wonder, and secretly the chosen one.', ko: '호기심 가득한, 알고 보니 선택받은 아이.' }, s: { fantasy: 2, scifi: 1 } },
                    { t: { en: 'The only one brave enough to open the basement door.', ko: '지하실 문을 열 만큼 용감한 유일한 사람.' }, s: { horror: 2, adventure: 1 } }
                ]
            }
        ],

        results: {
            fantasy: {
                name: { en: 'Fantasy', ko: '판타지' },
                tagline: { en: 'Dreamy, imaginative and a little bit magical', ko: '꿈 많고 상상력 넘치는, 살짝 마법 같은' },
                desc: {
                    en: 'You see magic where others see ordinary things. A puddle could be a portal, and a stray cat could be a wizard in disguise. Your imagination is your superpower, and you believe the world is full of wonders waiting to be found.',
                    ko: '남들이 평범하다고 지나치는 곳에서 당신은 마법을 발견해요. 웅덩이는 다른 세계로 가는 문일 수 있고, 길고양이는 변장한 마법사일지도 몰라요. 상상력이 당신의 초능력이고, 세상은 아직 발견되지 않은 신비로 가득하다고 믿어요.'
                },
                traits: {
                    en: ['Imaginative', 'Full of wonder', 'Big dreamer'],
                    ko: ['상상력 풍부한', '호기심 가득한', '꿈이 큰']
                },
                books: [
                    { en: 'The Hobbit', ko: '호빗' },
                    { en: 'The Wizard of Oz', ko: '오즈의 마법사' },
                    { en: 'Alice in Wonderland', ko: '이상한 나라의 앨리스' },
                    { en: 'The Little Prince', ko: '어린 왕자' },
                    { en: 'Harry Potter and the Philosopher\'s Stone', ko: '해리 포터와 마법사의 돌' }
                ],
                art: 'fantasy',
                bg: 'linear-gradient(135deg, #e3d6f7, #b49ae0)',
                color: '#6d52a8'
            },
            mystery: {
                name: { en: 'Mystery', ko: '미스터리' },
                tagline: { en: 'Sharp-eyed, clever and always curious', ko: '예리하고 영리하고 언제나 궁금한' },
                desc: {
                    en: 'You notice the little things everyone else misses. You love a good puzzle, and you can\'t rest until every piece fits. Friends come to you when something doesn\'t add up, because you always get to the bottom of it.',
                    ko: '남들이 놓치는 작은 것까지 알아차려요. 좋은 수수께끼를 사랑하고, 모든 조각이 맞춰질 때까지 쉬지 않죠. 뭔가 이상할 때 친구들이 당신을 찾아오는 이유예요. 당신은 늘 진실에 닿으니까요.'
                },
                traits: {
                    en: ['Observant', 'Logical', 'Puzzle lover'],
                    ko: ['관찰력 좋은', '논리적인', '수수께끼 애호가']
                },
                books: [
                    { en: 'Sherlock Holmes', ko: '셜록 홈즈의 모험' },
                    { en: 'Encyclopedia Brown', ko: '과학 탐정 브라운' },
                    { en: 'The Westing Game', ko: '웨스팅 게임' },
                    { en: 'The London Eye Mystery', ko: '런던 아이 미스터리' },
                    { en: 'Arsène Lupin', ko: '괴도 뤼팽' }
                ],
                art: 'mystery',
                bg: 'linear-gradient(135deg, #cfe8e6, #7fb3b0)',
                color: '#2d5457'
            },
            romance: {
                name: { en: 'Romance', ko: '로맨스' },
                tagline: { en: 'Warm-hearted, caring and full of feelings', ko: '마음이 따뜻하고, 다정하고, 감정이 풍부한' },
                desc: {
                    en: 'You have the biggest heart in the room. You care deeply about people, notice how they feel, and believe in happy endings. You love stories about friendship and love, and you make everyone around you feel like they belong.',
                    ko: '누구보다 큰 마음을 가졌어요. 사람들을 진심으로 아끼고, 그들의 감정을 알아차리고, 해피엔딩을 믿어요. 우정과 사랑 이야기를 좋아하고, 곁에 있는 모두가 소중한 사람이라고 느끼게 해 줘요.'
                },
                traits: {
                    en: ['Kind', 'Thoughtful', 'Believes in happy endings'],
                    ko: ['다정한', '사려 깊은', '해피엔딩을 믿는']
                },
                books: [
                    { en: 'Flipped', ko: '플립' },
                    { en: 'Anne of Green Gables', ko: '빨간 머리 앤' },
                    { en: 'Little Women', ko: '작은 아씨들' },
                    { en: 'The Secret Garden', ko: '비밀의 화원' },
                    { en: 'Pride and Prejudice', ko: '오만과 편견' }
                ],
                art: 'romance',
                bg: 'linear-gradient(135deg, #ffe0e8, #f6a5b8)',
                color: '#c4536d'
            },
            scifi: {
                name: { en: 'Science Fiction', ko: 'SF' },
                tagline: { en: 'Curious, inventive and thinking about tomorrow', ko: '호기심 많고, 창의적이고, 늘 내일을 생각하는' },
                desc: {
                    en: 'Your mind is always asking "what if?" What if we lived on Mars? What if robots had feelings? You love big ideas, clever inventions and imagining the future. One day, you might build some of the things you read about!',
                    ko: '당신의 머릿속은 늘 "만약에?"라고 물어요. 화성에 산다면? 로봇에게 감정이 있다면? 큰 아이디어와 기발한 발명, 미래를 상상하는 걸 좋아하죠. 언젠가 책에서 읽은 것들을 직접 만들게 될지도 몰라요!'
                },
                traits: {
                    en: ['Inventive', 'Asks "what if?"', 'Future thinker'],
                    ko: ['창의적인', '"만약에?"를 묻는', '미래를 생각하는']
                },
                books: [
                    { en: 'The Wild Robot', ko: '와일드 로봇' },
                    { en: 'A Wrinkle in Time', ko: '시간의 주름' },
                    { en: 'City of Ember', ko: '시티 오브 엠버' },
                    { en: 'The Giver', ko: '기억 전달자' },
                    { en: 'Twenty Thousand Leagues Under the Seas', ko: '해저 2만 리' }
                ],
                art: 'scifi',
                bg: 'linear-gradient(135deg, #cfd9f5, #7f93d1)',
                color: '#2f3f78'
            },
            horror: {
                name: { en: 'Horror', ko: '공포' },
                tagline: { en: 'Brave, bold and fond of a good shiver', ko: '용감하고 대담한, 짜릿한 오싹함을 즐기는' },
                desc: {
                    en: 'Creaky doors and spooky stories don\'t scare you away. They pull you in! You are braver than most, you love a thrill, and you have a wonderfully dark sense of humour. You are the first to tell ghost stories at a sleepover.',
                    ko: '삐걱거리는 문과 오싹한 이야기에 도망가기는커녕 오히려 끌려요! 누구보다 용감하고, 짜릿한 걸 좋아하고, 은근히 엉뚱한 유머 감각도 있죠. 친구들과 밤샘할 때 제일 먼저 귀신 이야기를 꺼내는 사람이 바로 당신이에요.'
                },
                traits: {
                    en: ['Brave', 'Thrill seeker', 'Spooky sense of humour'],
                    ko: ['용감한', '스릴을 즐기는', '오싹한 유머 감각']
                },
                books: [
                    { en: 'Goosebumps', ko: '구스범스' },
                    { en: 'Coraline', ko: '코렐라인' },
                    { en: 'The Graveyard Book', ko: '그레이브야드 북' },
                    { en: 'Scary Stories to Tell in the Dark', ko: '어두운 데서 읽으면 더 무서운 이야기' },
                    { en: 'Frankenstein', ko: '프랑켄슈타인' }
                ],
                art: 'horror',
                bg: 'linear-gradient(135deg, #d9d3e0, #8a8194)',
                color: '#3a3340'
            },
            adventure: {
                name: { en: 'Adventure', ko: '모험' },
                tagline: { en: 'Bold, restless and always ready to explore', ko: '대담하고, 가만있지 못하고, 언제나 떠날 준비가 된' },
                desc: {
                    en: 'You can\'t sit still for long. There is always another hill to climb, a river to cross or a secret path to follow! You are brave, quick on your feet and a fantastic friend to have on any journey.',
                    ko: '가만히 앉아 있는 건 못 참아요. 오를 언덕, 건널 강, 따라가 볼 비밀 길이 늘 기다리고 있으니까요! 용감하고, 몸도 마음도 날쌔고, 어떤 여정이든 함께하면 최고인 친구예요.'
                },
                traits: {
                    en: ['Daring', 'Energetic', 'Born explorer'],
                    ko: ['대담한', '에너지 넘치는', '타고난 탐험가']
                },
                books: [
                    { en: 'Percy Jackson and the Lightning Thief', ko: '퍼시 잭슨과 번개 도둑' },
                    { en: 'Holes', ko: '구덩이' },
                    { en: 'Hatchet', ko: '손도끼' },
                    { en: 'Treasure Island', ko: '보물섬' },
                    { en: 'Around the World in Eighty Days', ko: '80일간의 세계 일주' }
                ],
                art: 'adventure',
                bg: 'linear-gradient(135deg, #ffe2c2, #f0a868)',
                color: '#b8602a'
            }
        }
    });
})();
