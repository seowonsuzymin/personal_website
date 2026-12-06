/* The Sorting Ceremony */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    const ART = {
        lion:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<g fill="#d98b22">' +
            '<circle cx="50" cy="13" r="13"/><circle cx="76" cy="24" r="13"/><circle cx="87" cy="50" r="13"/>' +
            '<circle cx="76" cy="76" r="13"/><circle cx="50" cy="87" r="13"/><circle cx="24" cy="76" r="13"/>' +
            '<circle cx="13" cy="50" r="13"/><circle cx="24" cy="24" r="13"/></g>' +
            '<circle cx="28" cy="30" r="9" fill="#f2c268" stroke="#a66a14" stroke-width="3"/>' +
            '<circle cx="72" cy="30" r="9" fill="#f2c268" stroke="#a66a14" stroke-width="3"/>' +
            '<circle cx="50" cy="50" r="29" fill="#f7d085" stroke="#a66a14" stroke-width="3"/>' +
            '<circle cx="39" cy="45" r="4" fill="#4a2c08"/><circle cx="61" cy="45" r="4" fill="#4a2c08"/>' +
            '<ellipse cx="50" cy="62" rx="17" ry="12" fill="#fff0cf"/>' +
            '<path d="M50 56 l6 5 -6 5 -6 -5 z" fill="#9a5c12"/>' +
            '<path d="M50 66 Q44 72 38 68 M50 66 Q56 72 62 68" stroke="#4a2c08" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
            '</svg>',

        badger:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<circle cx="24" cy="24" r="10" fill="#4a4a52" stroke="#2b2b33" stroke-width="3"/>' +
            '<circle cx="76" cy="24" r="10" fill="#4a4a52" stroke="#2b2b33" stroke-width="3"/>' +
            '<ellipse cx="50" cy="52" rx="30" ry="31" fill="#fdfaf2" stroke="#8a8a94" stroke-width="3"/>' +
            '<path d="M34 24 Q28 50 33 76 L44 74 Q40 50 44 26 Z" fill="#3f3f47"/>' +
            '<path d="M66 24 Q72 50 67 76 L56 74 Q60 50 56 26 Z" fill="#3f3f47"/>' +
            '<circle cx="38" cy="46" r="4" fill="#1d1d24"/><circle cx="62" cy="46" r="4" fill="#1d1d24"/>' +
            '<ellipse cx="50" cy="66" rx="7" ry="5" fill="#1d1d24"/>' +
            '<path d="M50 71 Q44 77 39 73 M50 71 Q56 77 61 73" stroke="#1d1d24" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
            '</svg>',

        eagle:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M30 20 L36 6 L44 18 L50 4 L56 18 L64 6 L70 20 Z" fill="#9fc0e8" stroke="#44628c" stroke-width="3" stroke-linejoin="round"/>' +
            '<circle cx="50" cy="50" r="31" fill="#cfe2f5" stroke="#44628c" stroke-width="3"/>' +
            '<circle cx="38" cy="44" r="5" fill="#1f3350"/><circle cx="62" cy="44" r="5" fill="#1f3350"/>' +
            '<circle cx="39.5" cy="42.5" r="1.6" fill="#ffffff"/><circle cx="63.5" cy="42.5" r="1.6" fill="#ffffff"/>' +
            '<path d="M50 54 Q58 60 54 70 Q50 78 46 70 Q42 60 50 54 Z" fill="#d9a33c" stroke="#9a6c1c" stroke-width="2.6" stroke-linejoin="round"/>' +
            '<path d="M22 60 Q30 66 38 64 M78 60 Q70 66 62 64" stroke="#8fb0d4" stroke-width="3" fill="none" stroke-linecap="round"/>' +
            '</svg>',

        snake:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M74 78 Q20 80 22 56 Q24 36 50 36 Q70 36 70 50 Q70 60 56 60" ' +
            'stroke="#7cb86a" stroke-width="13" fill="none" stroke-linecap="round"/>' +
            '<path d="M74 78 Q20 80 22 56 Q24 36 50 36 Q70 36 70 50 Q70 60 56 60" ' +
            'stroke="#4d7a3c" stroke-width="13" fill="none" stroke-linecap="round" opacity="0.25"/>' +
            '<ellipse cx="50" cy="26" rx="18" ry="14" fill="#8fcc7a" stroke="#4d7a3c" stroke-width="3"/>' +
            '<circle cx="43" cy="23" r="3.4" fill="#2f4a24"/><circle cx="57" cy="23" r="3.4" fill="#2f4a24"/>' +
            '<path d="M50 38 L50 46 M50 46 L45 51 M50 46 L55 51" stroke="#d9566a" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
            '</svg>'
    };

    QUIZZES.push({
        id: 'sorting',
        type: 'personality',
        art: ART,
        icon: 'bi bi-mortarboard-fill',
        title: { en: 'The Sorting Ceremony', ko: '기숙사 배정식' },
        blurb: {
            en: 'Sit on the stool, let the hat decide. Which house claims you? (Harry\u00a0Potter)',
            ko: '의자에 앉으면 모자가 결정해요. 어느 기숙사가 당신을 부를까요? (해리\u00a0포터)'
        },

        questions: [
            {
                q: { en: 'A classmate is being picked on in the corridor. What do you do?', ko: '복도에서 친구가 괴롭힘을 당하고 있어요. 어떻게 할까요?' },
                options: [
                    { t: { en: 'Step in front of them and tell the bully to stop.', ko: '앞을 막아서고 그만하라고 말해요.' }, s: { gryffindor: 2 } },
                    { t: { en: 'Take them somewhere quiet and stay with them.', ko: '조용한 곳으로 데려가서 곁에 있어 줘요.' }, s: { hufflepuff: 2, gryffindor: 1 } },
                    { t: { en: 'Fetch a teacher who will actually deal with it.', ko: '제대로 해결해 줄 선생님을 데려와요.' }, s: { ravenclaw: 2, hufflepuff: 1 } },
                    { t: { en: 'Say nothing, but remember exactly who did it.', ko: '아무 말도 안 하지만, 누가 그랬는지 똑똑히 기억해요.' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'You find a door that has been locked for a hundred years. You...', ko: '백 년 동안 잠겨 있던 문을 발견했어요. 당신은...' },
                options: [
                    { t: { en: 'Try the handle straight away.', ko: '바로 손잡이를 돌려봐요.' }, s: { gryffindor: 2, slytherin: 1 } },
                    { t: { en: 'Leave it. Locked usually means locked for a reason.', ko: '그냥 둬요. 잠겨 있는 데는 이유가 있겠죠.' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Read everything you can find about that door first.', ko: '그 문에 대한 자료를 먼저 다 찾아 읽어요.' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Work out who has the key, and become their friend.', ko: '열쇠를 가진 사람을 알아내고 친해져요.' }, s: { slytherin: 2, ravenclaw: 1 } }
                ]
            },
            {
                q: { en: 'A wand chooses you. Which one?', ko: '지팡이가 당신을 선택했어요. 어떤 지팡이인가요?' },
                options: [
                    { t: { en: 'Scarlet oak, springy and warm.', ko: '붉은 참나무, 탄력 있고 따뜻한 지팡이' }, s: { gryffindor: 2 } },
                    { t: { en: 'Honey willow, steady and kind.', ko: '꿀빛 버드나무, 든든하고 다정한 지팡이' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Dark walnut, slim and precise.', ko: '짙은 호두나무, 가늘고 정확한 지팡이' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Polished yew, cool to the touch.', ko: '윤이 나는 주목, 서늘한 지팡이' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'What do you want your magic to be known for?', ko: '당신의 마법이 어떤 것으로 유명해지면 좋겠나요?' },
                options: [
                    { t: { en: 'Doing something nobody else dared try.', ko: '아무도 감히 하지 못한 일을 해낸 것' }, s: { gryffindor: 2, slytherin: 1 } },
                    { t: { en: 'Helping people when they needed it most.', ko: '가장 필요할 때 사람들을 도운 것' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Discovering something nobody knew.', ko: '아무도 몰랐던 것을 발견한 것' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Taking you exactly where you want to go.', ko: '원하는 자리까지 정확히 데려다준 것' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'It is midnight and something is moving in the common room. You...', ko: '한밤중, 휴게실에서 무언가 움직이는 소리가 나요. 당신은...' },
                options: [
                    { t: { en: 'Grab your wand and go and look.', ko: '지팡이를 들고 보러 가요.' }, s: { gryffindor: 2 } },
                    { t: { en: 'Wake a friend so nobody goes alone.', ko: '친구를 깨워요. 혼자 가면 안 되니까요.' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Listen carefully and work out what it is first.', ko: '먼저 귀 기울여 무엇인지 알아내요.' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Stay perfectly still and watch.', ko: '가만히 숨죽이고 지켜봐요.' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'Your greatest fear is:', ko: '당신이 가장 두려워하는 것은?' },
                options: [
                    { t: { en: 'Being a coward when it really counted.', ko: '중요한 순간에 겁먹은 내 모습' }, s: { gryffindor: 2 } },
                    { t: { en: 'Someone you love getting hurt.', ko: '사랑하는 사람이 다치는 것' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Not knowing the answer.', ko: '답을 모르는 것' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Turning out completely ordinary.', ko: '완전히 평범해지는 것' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'A teacher offers extra credit. You...', ko: '선생님이 추가 점수 과제를 주셨어요. 당신은...' },
                options: [
                    { t: { en: 'Take the hardest option on the list.', ko: '목록에서 가장 어려운 걸 골라요.' }, s: { gryffindor: 2, slytherin: 1 } },
                    { t: { en: 'Take it, and help a friend with theirs too.', ko: '과제를 하면서 친구 것도 도와줘요.' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Ask if you can pick your own topic instead.', ko: '주제를 직접 정해도 되는지 물어봐요.' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Ask how many points it is worth first.', ko: '몇 점짜리인지부터 물어봐요.' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'Which would you rather be?', ko: '어느 쪽이 더 되고 싶나요?' },
                options: [
                    { t: { en: 'Fearless', ko: '두려움 없는 사람' }, s: { gryffindor: 2 } },
                    { t: { en: 'Trusted', ko: '믿음직한 사람' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Clever', ko: '똑똑한 사람' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Powerful', ko: '강한 사람' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'Your team is losing badly and you are the captain. You...', ko: '당신이 주장인데 팀이 크게 지고 있어요. 당신은...' },
                options: [
                    { t: { en: 'Change the plan and lead the charge yourself.', ko: '작전을 바꾸고 직접 앞장서요.' }, s: { gryffindor: 2 } },
                    { t: { en: 'Tell everyone you are proud of them and keep going.', ko: '모두가 자랑스럽다고 말하고 끝까지 가요.' }, s: { hufflepuff: 2 } },
                    { t: { en: 'Study what the other team keeps doing and counter it.', ko: '상대 팀의 패턴을 읽고 맞받아쳐요.' }, s: { ravenclaw: 2 } },
                    { t: { en: 'Find their one weakness and aim everything at it.', ko: '약점 하나를 찾아 거기에 전부 집중해요.' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'Pick a place in the castle:', ko: '성 안에서 한 곳을 고른다면?' },
                options: [
                    { t: { en: 'The top of the tallest tower', ko: '가장 높은 탑 꼭대기' }, s: { gryffindor: 2 } },
                    { t: { en: 'The warm kitchens', ko: '따뜻한 주방' }, s: { hufflepuff: 2 } },
                    { t: { en: 'The oldest shelf in the library', ko: '도서관의 가장 오래된 책장' }, s: { ravenclaw: 2 } },
                    { t: { en: 'A quiet passage nobody else has found', ko: '아무도 모르는 조용한 비밀 통로' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'Your friends would say you are the one who...', ko: '친구들은 당신을 이렇게 말할 거예요' },
                options: [
                    { t: { en: 'says "let\'s do it" first.', ko: '제일 먼저 "해보자"라고 하는 사람' }, s: { gryffindor: 2 } },
                    { t: { en: 'always turns up.', ko: '언제나 곁에 있어 주는 사람' }, s: { hufflepuff: 2 } },
                    { t: { en: 'knows the answer.', ko: '답을 아는 사람' }, s: { ravenclaw: 2 } },
                    { t: { en: 'already has a plan.', ko: '이미 계획이 있는 사람' }, s: { slytherin: 2 } }
                ]
            },
            {
                q: { en: 'A hundred years from now, you want to be remembered as...', ko: '백 년 뒤, 당신은 어떻게 기억되고 싶나요?' },
                options: [
                    { t: { en: 'A hero.', ko: '영웅으로' }, s: { gryffindor: 2 } },
                    { t: { en: 'A good person.', ko: '좋은 사람으로' }, s: { hufflepuff: 2 } },
                    { t: { en: 'A great mind.', ko: '위대한 천재로' }, s: { ravenclaw: 2 } },
                    { t: { en: 'A legend.', ko: '전설로' }, s: { slytherin: 2 } }
                ]
            }
        ],

        results: {
            gryffindor: {
                name: { en: 'Gryffindor', ko: '그리핀도르' },
                tagline: { en: 'Brave at heart', ko: '용감한 마음' },
                desc: {
                    en: 'You lead with courage. When something needs doing and everyone else is staring at their shoes, you are the one who steps forward. You would rather try and get it wrong than never try at all.',
                    ko: '당신은 용기로 앞장서요. 누군가 나서야 하는데 모두가 눈치만 볼 때, 한 걸음 내딛는 사람이 바로 당신이에요. 아예 해보지 않는 것보다 해보고 틀리는 쪽을 택하죠.'
                },
                traits: {
                    en: ['Brave', 'Daring', 'Stands up for people'],
                    ko: ['용감한', '대담한', '편이 되어 주는']
                },
                art: 'lion',
                bg: 'linear-gradient(135deg, #f0a24b, #e8705f)',
                color: '#b4502f'
            },
            hufflepuff: {
                name: { en: 'Hufflepuff', ko: '후플푸프' },
                tagline: { en: 'Loyal, patient and true', ko: '충실하고 다정한' },
                desc: {
                    en: 'You are the friend everybody counts on. You work hard without needing anyone to notice, you play fair even when it costs you, and you never leave anybody behind.',
                    ko: '당신은 모두가 믿고 기대는 친구예요. 알아주지 않아도 묵묵히 노력하고, 손해를 보더라도 정정당당하게 하고, 누구도 뒤에 두고 가지 않아요.'
                },
                traits: {
                    en: ['Loyal', 'Kind', 'Hard-working'],
                    ko: ['의리 있는', '다정한', '성실한']
                },
                art: 'badger',
                bg: 'linear-gradient(135deg, #ffd54a, #e8b84b)',
                color: '#a67c14'
            },
            ravenclaw: {
                name: { en: 'Ravenclaw', ko: '래번클로' },
                tagline: { en: 'Wit beyond measure', ko: '끝없는 지혜' },
                desc: {
                    en: 'Your mind never switches off. You collect ideas the way other people collect sweets, you ask the question nobody else thought of, and you would happily stay up all night to finish understanding something.',
                    ko: '당신의 머리는 쉬는 법이 없어요. 다른 사람이 사탕을 모으듯 아이디어를 모으고, 아무도 생각 못 한 질문을 던지고, 무언가를 이해하려고 밤을 새워도 즐겁죠.'
                },
                traits: {
                    en: ['Clever', 'Curious', 'Creative'],
                    ko: ['똑똑한', '호기심 많은', '창의적인']
                },
                art: 'eagle',
                bg: 'linear-gradient(135deg, #9fc3dd, #6f9fc4)',
                color: '#3f6d8a'
            },
            slytherin: {
                name: { en: 'Slytherin', ko: '슬리데린' },
                tagline: { en: 'Ambitious and clever', ko: '야망 있고 영리한' },
                desc: {
                    en: 'You know what you want and you work out how to get there. You read people well, you are patient when patience pays, and you are fiercely protective of the few you truly let in.',
                    ko: '당신은 원하는 것을 알고, 거기에 닿는 길을 찾아내요. 사람을 잘 읽고, 기다려야 할 때는 기다리고, 마음을 연 몇 안 되는 사람은 끝까지 지켜요.'
                },
                traits: {
                    en: ['Ambitious', 'Determined', 'Resourceful'],
                    ko: ['야망 있는', '끈기 있는', '지혜로운']
                },
                art: 'snake',
                bg: 'linear-gradient(135deg, #9ccf86, #5e9a6a)',
                color: '#3f6d4a'
            }
        }
    });
})();
