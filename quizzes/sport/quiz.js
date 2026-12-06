/* Which Sport Suits Your Personality? */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    const ART = {
        /* a white ball with a dark patch in the middle */
        soccer:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<clipPath id="soccerBall"><circle cx="50" cy="50" r="36"/></clipPath>' +
            '<circle cx="50" cy="50" r="36" fill="#ffffff"/>' +
            '<g clip-path="url(#soccerBall)" fill="#2f3a33">' +
            '<circle cx="50" cy="10" r="12"/><circle cx="88" cy="37.6" r="12"/><circle cx="73.5" cy="82.4" r="12"/>' +
            '<circle cx="26.5" cy="82.4" r="12"/><circle cx="12" cy="37.6" r="12"/>' +
            '</g>' +
            '<path d="M50 37 L62.4 46 L57.6 60.5 L42.4 60.5 L37.6 46 Z" fill="#2f3a33"/>' +
            '<path d="M50 37 L50 22 M62.4 46 L76.6 41.3 M57.6 60.5 L66.5 72.7 M42.4 60.5 L33.5 72.7 M37.6 46 L23.4 41.3" ' +
            'stroke="#2f3a33" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="50" cy="50" r="36" fill="none" stroke="#2f3a33" stroke-width="4"/>' +
            '</svg>',
        /* three rolling waves */
        swimming:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M14 34 q9 -9 18 0 t18 0 t18 0 t18 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<path d="M14 52 q9 -9 18 0 t18 0 t18 0 t18 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<path d="M14 70 q9 -9 18 0 t18 0 t18 0 t18 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '</svg>',
        /* a fuzzy yellow ball with its two curved seams */
        tennis:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<circle cx="50" cy="50" r="34" fill="#e3f25a" stroke="#9cb12a" stroke-width="4"/>' +
            '<path d="M24 28 Q46 50 24 72" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<path d="M76 28 Q54 50 76 72" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '</svg>',
        /* a star with a twirling ribbon */
        gymnastics:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M14 80 C30 60 10 52 26 42 C40 33 48 56 62 46 C74 38 66 22 80 16" ' +
            'stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<path d="M58 54 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 z" ' +
            'fill="#fff0c2" stroke="#d9a33c" stroke-width="3.5" stroke-linejoin="round"/>' +
            '</svg>',
        /* a mountain with a flag on top */
        climbing:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M8 84 L42 30 L56 50 L67 36 L92 84 Z" fill="#ffffff" stroke="#8a5a3a" stroke-width="4" stroke-linejoin="round"/>' +
            '<path d="M42 30 L34 43 L40 40 L45 46 L50 42 Z" fill="#cfe6f5"/>' +
            '<path d="M42 30 L42 10" stroke="#8a5a3a" stroke-width="3.5" stroke-linecap="round"/>' +
            '<path d="M42 11 L58 16 L42 21 Z" fill="#e8705f"/>' +
            '</svg>'
    };

    QUIZZES.push({
        id: 'sport',
        type: 'personality',
        art: ART,
        icon: 'bi bi-trophy-fill',
        title: { en: 'Which Sport Suits Your Personality?', ko: '내 성격에 딱 맞는 운동은?' },
        blurb: {
            en: '12 questions to find the sport that fits the real you.',
            ko: '12개의 질문으로 진짜 나에게 맞는 운동을 찾아보세요.'
        },

        /* every question has one answer for each sport (2 points),
           and each answer gives 1 point to a second sport */
        questions: [
            {
                q: { en: 'It is group project time. Which part do you take?', ko: '모둠 활동 시간! 나는 어떤 역할을 맡을까요?' },
                options: [
                    { t: { en: 'Cheering everyone on and making sure nobody is left out.', ko: '모두를 응원하고 아무도 소외되지 않게 챙기기' }, s: { soccer: 2, climbing: 1 } },
                    { t: { en: 'Making the presentation look amazing.', ko: '발표 자료를 멋지게 꾸미기' }, s: { gymnastics: 2, swimming: 1 } },
                    { t: { en: 'Quietly doing my part, and doing it really well.', ko: '조용히 내 몫을 정말 잘 해내기' }, s: { swimming: 2, tennis: 1 } },
                    { t: { en: 'The hardest part, the one nobody else wants.', ko: '아무도 하기 싫어하는 제일 어려운 부분' }, s: { climbing: 2, gymnastics: 1 } },
                    { t: { en: 'Making the plan that beats every other group.', ko: '다른 모둠을 이길 작전 짜기' }, s: { tennis: 2, soccer: 1 } }
                ]
            },
            {
                q: { en: 'You have a free Saturday afternoon. You...', ko: '할 일 없는 토요일 오후, 나는...' },
                options: [
                    { t: { en: 'Find a trail you have never tried and explore it.', ko: '한 번도 안 가본 산책길을 찾아 탐험해요.' }, s: { climbing: 2, tennis: 1 } },
                    { t: { en: 'Kick a ball around the park with friends.', ko: '친구들이랑 공원에서 공을 차요.' }, s: { soccer: 2, gymnastics: 1 } },
                    { t: { en: 'Challenge someone to a rematch of yesterday\'s game.', ko: '어제 진 게임, 다시 한판 붙자고 해요.' }, s: { tennis: 2, swimming: 1 } },
                    { t: { en: 'Make up a dance routine in my room.', ko: '방에서 나만의 춤 동작을 만들어요.' }, s: { gymnastics: 2, soccer: 1 } },
                    { t: { en: 'Go somewhere quiet with my headphones on.', ko: '이어폰을 끼고 조용한 곳으로 가요.' }, s: { swimming: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'What would you most love to hear after a game?', ko: '경기가 끝나고 가장 듣고 싶은 말은?' },
                options: [
                    { t: { en: '"That was beautiful to watch!"', ko: '"보는 내내 너무 멋있었어!"' }, s: { gymnastics: 2, soccer: 1 } },
                    { t: { en: '"You beat your personal best."', ko: '"네 최고 기록을 깼어."' }, s: { swimming: 2, gymnastics: 1 } },
                    { t: { en: '"We did it, together!"', ko: '"우리가 해냈어, 다 같이!"' }, s: { soccer: 2, tennis: 1 } },
                    { t: { en: '"I can\'t believe you even tried that!"', ko: '"그걸 시도했다니 믿을 수가 없어!"' }, s: { climbing: 2, swimming: 1 } },
                    { t: { en: '"You totally outsmarted them."', ko: '"네가 완전히 머리로 이겼어."' }, s: { tennis: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'You make a big mistake in front of everyone. You...', ko: '모두가 보는 앞에서 큰 실수를 했어요. 나는...' },
                options: [
                    { t: { en: 'Replay it in my head until I know exactly what went wrong.', ko: '뭐가 잘못됐는지 알 때까지 머릿속으로 되돌려 봐요.' }, s: { tennis: 2, gymnastics: 1 } },
                    { t: { en: 'Laugh it off with my teammates.', ko: '친구들이랑 같이 웃어넘겨요.' }, s: { soccer: 2, swimming: 1 } },
                    { t: { en: 'Shrug and try again. Falling is part of it.', ko: '어깨 한번 으쓱하고 다시 도전! 넘어지는 것도 과정이에요.' }, s: { climbing: 2, tennis: 1 } },
                    { t: { en: 'Take a deep breath and focus on the next thing.', ko: '숨을 깊게 쉬고 다음에 집중해요.' }, s: { swimming: 2, soccer: 1 } },
                    { t: { en: 'Turn it into a move, as if I meant to do it.', ko: '원래 하려던 동작인 척 멋지게 이어가요.' }, s: { gymnastics: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'Pick a sticker for your water bottle:', ko: '물병에 붙일 스티커를 골라보세요' },
                options: [
                    { t: { en: 'A mountain with a tiny flag on top', ko: '꼭대기에 작은 깃발이 꽂힌 산' }, s: { climbing: 2, soccer: 1 } },
                    { t: { en: 'A lightning bolt', ko: '번개' }, s: { tennis: 2, swimming: 1 } },
                    { t: { en: 'A roaring lion with a team scarf', ko: '팀 목도리를 두른 으르렁 사자' }, s: { soccer: 2, climbing: 1 } },
                    { t: { en: 'A sparkly star', ko: '반짝이는 별' }, s: { gymnastics: 2, tennis: 1 } },
                    { t: { en: 'A calm blue wave', ko: '잔잔한 파란 파도' }, s: { swimming: 2, gymnastics: 1 } }
                ]
            },
            {
                q: { en: 'How do you like to practise something new?', ko: '새로운 걸 연습할 때 나는?' },
                options: [
                    { t: { en: 'The same thing, over and over, in my own steady rhythm.', ko: '나만의 일정한 리듬으로 같은 걸 계속 반복해요.' }, s: { swimming: 2, tennis: 1 } },
                    { t: { en: 'In front of a mirror, until every move looks perfect.', ko: '모든 동작이 완벽해 보일 때까지 거울 앞에서 연습해요.' }, s: { gymnastics: 2, swimming: 1 } },
                    { t: { en: 'No plan. I learn by jumping in and figuring it out.', ko: '계획은 없어요. 일단 부딪히면서 알아내요.' }, s: { climbing: 2, soccer: 1 } },
                    { t: { en: 'With a big group, so practice feels like a game.', ko: '여럿이 함께, 연습도 놀이처럼 해요.' }, s: { soccer: 2, gymnastics: 1 } },
                    { t: { en: 'Quick drills until my reactions are lightning fast.', ko: '반응이 번개처럼 빨라질 때까지 짧고 빠르게 훈련해요.' }, s: { tennis: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'What is your perfect kind of day outside?', ko: '나에게 딱 맞는 바깥 날씨는?' },
                options: [
                    { t: { en: 'A hot summer day by the water.', ko: '물가에서 보내는 더운 여름날' }, s: { swimming: 2, climbing: 1 } },
                    { t: { en: 'A clear, still afternoon with no wind at all.', ko: '바람 한 점 없는 맑은 오후' }, s: { tennis: 2, gymnastics: 1 } },
                    { t: { en: 'A crisp, cool morning up in the mountains.', ko: '산 위의 상쾌하고 서늘한 아침' }, s: { climbing: 2, swimming: 1 } },
                    { t: { en: 'A sunny day with the park full of people.', ko: '공원이 사람들로 북적이는 화창한 날' }, s: { soccer: 2, tennis: 1 } },
                    { t: { en: 'Honestly? A rainy day, practising indoors.', ko: '솔직히? 비 오는 날 실내에서 연습하기' }, s: { gymnastics: 2, soccer: 1 } }
                ]
            },
            {
                q: { en: 'You are the star of a sports movie. Which scene is yours?', ko: '스포츠 영화의 주인공이 됐어요. 나의 명장면은?' },
                options: [
                    { t: { en: 'A perfect routine, and the whole crowd gasps.', ko: '완벽한 연기에 관중 모두가 숨을 멈춰요.' }, s: { gymnastics: 2, climbing: 1 } },
                    { t: { en: 'Reaching the top just as the sun comes up.', ko: '해가 떠오르는 순간 정상에 도착해요.' }, s: { climbing: 2, tennis: 1 } },
                    { t: { en: 'A last-second goal, and the team piles on top of me.', ko: '종료 직전 결승골! 팀원들이 나에게 우르르 달려와요.' }, s: { soccer: 2, swimming: 1 } },
                    { t: { en: 'Training alone at dawn while everyone else sleeps.', ko: '모두가 잠든 새벽, 혼자 훈련해요.' }, s: { swimming: 2, gymnastics: 1 } },
                    { t: { en: 'The longest rally of the final, and I win the point.', ko: '결승전 최장 랠리, 마지막 점수는 내 거예요.' }, s: { tennis: 2, soccer: 1 } }
                ]
            },
            {
                q: { en: 'What is in your sports bag?', ko: '내 운동 가방 속에는?' },
                options: [
                    { t: { en: 'Goggles and the fluffiest towel ever.', ko: '물안경과 세상에서 제일 폭신한 수건' }, s: { swimming: 2, soccer: 1 } },
                    { t: { en: 'A chalk bag, and snacks for the top.', ko: '초크 가방, 그리고 정상에서 먹을 간식' }, s: { climbing: 2, swimming: 1 } },
                    { t: { en: 'A notebook full of plans to beat my rivals.', ko: '라이벌을 이길 작전이 가득한 수첩' }, s: { tennis: 2, gymnastics: 1 } },
                    { t: { en: 'Glitter, hairspray and a lucky scrunchie.', ko: '반짝이, 헤어스프레이, 행운의 곱창 머리끈' }, s: { gymnastics: 2, tennis: 1 } },
                    { t: { en: 'Muddy shin guards and my team shirt.', ko: '흙 묻은 정강이 보호대와 우리 팀 유니폼' }, s: { soccer: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'Everyone is watching and the pressure is on. You...', ko: '모두가 지켜보는 긴장되는 순간, 나는...' },
                options: [
                    { t: { en: 'Get pumped. The louder the crowd, the better!', ko: '오히려 신나요. 함성이 클수록 좋아요!' }, s: { soccer: 2, gymnastics: 1 } },
                    { t: { en: 'Think only about the very next step.', ko: '딱 다음 한 걸음만 생각해요.' }, s: { climbing: 2, tennis: 1 } },
                    { t: { en: 'Trust my practice. I have done this a hundred times.', ko: '연습을 믿어요. 이미 백 번은 해봤으니까요.' }, s: { gymnastics: 2, swimming: 1 } },
                    { t: { en: 'Think faster. Pressure makes me sharper.', ko: '머리가 더 빨리 돌아가요. 긴장하면 더 날카로워져요.' }, s: { tennis: 2, soccer: 1 } },
                    { t: { en: 'Go calm and quiet inside, like being underwater.', ko: '물속에 있는 것처럼 마음이 고요해져요.' }, s: { swimming: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'Pick a dream trip:', ko: '꿈의 여행지를 골라보세요' },
                options: [
                    { t: { en: 'A famous tennis tournament, with front-row seats.', ko: '유명한 테니스 대회 맨 앞자리' }, s: { tennis: 2, swimming: 1 } },
                    { t: { en: 'Giant cliffs and canyons to explore.', ko: '탐험할 거대한 절벽과 협곡' }, s: { climbing: 2, soccer: 1 } },
                    { t: { en: 'A turquoise lagoon so clear you can see the fish.', ko: '물고기가 다 보이는 맑은 에메랄드빛 바다' }, s: { swimming: 2, gymnastics: 1 } },
                    { t: { en: 'A packed stadium on the night of the big final.', ko: '결승전 날 밤, 관중으로 가득 찬 경기장' }, s: { soccer: 2, tennis: 1 } },
                    { t: { en: 'The Olympics, cheering on the gymnasts.', ko: '올림픽에서 체조 선수들 응원하기' }, s: { gymnastics: 2, climbing: 1 } }
                ]
            },
            {
                q: { en: 'What does winning mean to you?', ko: '나에게 이긴다는 건?' },
                options: [
                    { t: { en: 'Doing something difficult and making it look easy.', ko: '어려운 걸 쉬워 보이게 해내는 것' }, s: { gymnastics: 2, soccer: 1 } },
                    { t: { en: 'Being faster than I was yesterday.', ko: '어제의 나보다 빨라지는 것' }, s: { swimming: 2, tennis: 1 } },
                    { t: { en: 'Celebrating with the whole team.', ko: '팀 모두와 함께 기뻐하는 것' }, s: { soccer: 2, swimming: 1 } },
                    { t: { en: 'Getting somewhere I was scared to go.', ko: '무서웠던 곳에 결국 도착하는 것' }, s: { climbing: 2, gymnastics: 1 } },
                    { t: { en: 'Beating a really tough opponent.', ko: '정말 강한 상대를 이기는 것' }, s: { tennis: 2, climbing: 1 } }
                ]
            }
        ],

        results: {
            soccer: {
                name: { en: 'Soccer Player', ko: '축구 선수' },
                tagline: { en: 'Team spirit through and through', ko: '뼛속까지 팀플레이어' },
                desc: {
                    en: 'You shine brightest when you are part of a team! You are energetic, friendly and always cheering everyone on. You pass the ball, share the glory, and make every win feel like it belongs to everybody.',
                    ko: '당신은 팀과 함께할 때 가장 빛나요! 에너지 넘치고 다정하며, 언제나 모두를 응원하죠. 공을 패스하고 기쁨을 나누며, 모든 승리를 모두의 것으로 만들어요.'
                },
                traits: {
                    en: ['Team player', 'Energetic', 'Great cheerleader'],
                    ko: ['팀플레이어', '에너지 넘치는', '최고의 응원단장']
                },
                art: 'soccer',
                bg: 'linear-gradient(135deg, #c8f0c0, #7cc88a)',
                color: '#3f8a4a'
            },
            swimming: {
                name: { en: 'Swimmer', ko: '수영 선수' },
                tagline: { en: 'Calm, focused and quietly strong', ko: '차분하고 집중력 있는, 조용히 강한' },
                desc: {
                    en: 'You have a calm, steady strength. You do not need a crowd to push you, because your biggest rival is yesterday\'s you. Lap after lap, you keep going, and little by little you get better than anyone expected.',
                    ko: '당신에게는 차분하고 꾸준한 힘이 있어요. 누가 밀어주지 않아도 괜찮아요. 가장 큰 라이벌은 어제의 나니까요. 한 바퀴, 또 한 바퀴 계속 나아가며 조금씩, 누구보다 더 성장해요.'
                },
                traits: {
                    en: ['Focused', 'Self-motivated', 'Calm under pressure'],
                    ko: ['집중력 있는', '스스로 동기부여하는', '긴장해도 침착한']
                },
                art: 'swimming',
                bg: 'linear-gradient(135deg, #a8dcf5, #5aa9d6)',
                color: '#3a7fae'
            },
            tennis: {
                name: { en: 'Tennis Player', ko: '테니스 선수' },
                tagline: { en: 'Quick thinking and always one step ahead', ko: '빠른 판단력, 언제나 한 수 앞서는' },
                desc: {
                    en: 'You are a quick thinker who loves a good challenge. You spot patterns, plan your moves and react in a flash. You enjoy a one-on-one battle of skill, and you are always thinking one shot ahead.',
                    ko: '당신은 좋은 도전을 사랑하는 빠른 판단력의 소유자예요. 패턴을 읽고, 작전을 세우고, 순식간에 반응하죠. 실력으로 겨루는 일대일 승부를 즐기고, 언제나 한 수 앞을 내다봐요.'
                },
                traits: {
                    en: ['Strategic', 'Quick reactions', 'Loves a challenge'],
                    ko: ['전략적인', '반응이 빠른', '도전을 즐기는']
                },
                art: 'tennis',
                bg: 'linear-gradient(135deg, #f4f7b8, #c9df6a)',
                color: '#7f9620'
            },
            gymnastics: {
                name: { en: 'Gymnast', ko: '체조 선수' },
                tagline: { en: 'Creative, expressive and full of flair', ko: '창의적이고 표현력 가득한' },
                desc: {
                    en: 'You turn effort into art! You are creative, expressive and love making things look beautiful. You practise until every move is just right, and when it is your turn to shine, everybody stops to watch.',
                    ko: '당신은 노력을 예술로 만들어요! 창의적이고 표현력이 풍부하며, 무엇이든 아름답게 만드는 걸 좋아하죠. 모든 동작이 완벽해질 때까지 연습하고, 당신이 빛날 차례가 오면 모두가 멈춰서 바라봐요.'
                },
                traits: {
                    en: ['Creative', 'Expressive', 'Hard-working'],
                    ko: ['창의적인', '표현력 풍부한', '노력파']
                },
                art: 'gymnastics',
                bg: 'linear-gradient(135deg, #f8c7dc, #d9a6e8)',
                color: '#b5609a'
            },
            climbing: {
                name: { en: 'Rock Climber', ko: '암벽 등반가' },
                tagline: { en: 'Brave, curious and always reaching higher', ko: '용감하고 호기심 많은, 언제나 더 높이' },
                desc: {
                    en: 'You are an adventurer and a puzzle solver! You love a challenge nobody else will try, and you figure things out one step at a time. Falling does not scare you, because every slip teaches you a better way up.',
                    ko: '당신은 모험가이자 문제 해결사예요! 아무도 도전하지 않는 일을 좋아하고, 한 걸음씩 차근차근 방법을 찾아내죠. 넘어지는 건 무섭지 않아요. 미끄러질 때마다 더 좋은 길을 배우니까요.'
                },
                traits: {
                    en: ['Brave', 'Problem solver', 'Adventurous'],
                    ko: ['용감한', '문제 해결사', '모험을 좋아하는']
                },
                art: 'climbing',
                bg: 'linear-gradient(135deg, #ffd9b0, #e8a070)',
                color: '#b0623a'
            }
        }
    });
})();
