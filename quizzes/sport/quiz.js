/* Which Sport Suits Your Personality? */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    const ART = {
        /* a white ball with dark patches */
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
        /* a flag in the hole, and a ball on the green */
        golf:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<ellipse cx="50" cy="80" rx="36" ry="10" fill="#8fd18a" stroke="#4f8f4a" stroke-width="3"/>' +
            '<ellipse cx="58" cy="79" rx="6" ry="2.6" fill="#2f4a2a"/>' +
            '<path d="M58 79 L58 14" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M59 15 L84 24 L59 33 Z" fill="#e8705f"/>' +
            '<circle cx="31" cy="73" r="7" fill="#ffffff" stroke="#9aa59a" stroke-width="2"/>' +
            '</svg>',
        /* two crossed sticks and a puck */
        hockey:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M28 12 L56 66 Q59 72 66 72 L76 72" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M72 12 L44 66 Q41 72 34 72 L24 72" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M33 20 L37 28 M67 20 L63 28" stroke="#3f62a8" stroke-width="6"/>' +
            '<ellipse cx="50" cy="86" rx="13" ry="4.5" fill="#2a2a33"/>' +
            '<ellipse cx="50" cy="82" rx="13" ry="4.5" fill="#44444f"/>' +
            '</svg>',
        /* a shuttlecock: feathers on a round cork */
        badminton:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M40 70 L26 18 L74 18 L60 70 Z" fill="#ffffff" stroke="#c9a24a" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M44 70 L36 18 M50 70 L50 18 M56 70 L64 18 M33 46 L67 46" stroke="#c9a24a" stroke-width="2.4"/>' +
            '<path d="M38 70 L62 70 Q62 86 50 86 Q38 86 38 70 Z" fill="#e8705f" stroke="#b5503f" stroke-width="3" stroke-linejoin="round"/>' +
            '</svg>',
        /* a frilly tutu */
        ballet:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M43 30 L45 18 M57 30 L55 18" stroke="#c76a92" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M42 52 L40 31 Q50 26 60 31 L58 52 Z" fill="#ffe1ea" stroke="#c76a92" stroke-width="3.5" stroke-linejoin="round"/>' +
            '<path d="M10 60 Q50 42 90 60 Q84 70 75 65 Q69 75 60 68 Q50 78 40 68 Q31 75 25 65 Q16 70 10 60 Z" ' +
            'fill="#ffffff" stroke="#c76a92" stroke-width="3.5" stroke-linejoin="round"/>' +
            '<path d="M20 58 Q50 46 80 58 Q72 63 64 60 Q57 66 50 61 Q43 66 36 60 Q28 63 20 58 Z" fill="#ffc6d8"/>' +
            '<circle cx="50" cy="50" r="3.5" fill="#c76a92"/>' +
            '</svg>',
        /* two crossed skis and a snowflake */
        ski:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<path d="M22 82 L64 22 Q68 15 75 19" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<path d="M78 82 L36 22 Q32 15 25 19" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<path d="M50 70 L50 90 M41 75 L59 85 M41 85 L59 75" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>' +
            '</svg>',
        /* a white ball with red stitches */
        baseball:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<circle cx="50" cy="50" r="34" fill="#ffffff" stroke="#c9c2b8" stroke-width="3"/>' +
            '<path d="M28 24 Q44 50 28 76 M72 24 Q56 50 72 76" stroke="#e0503f" stroke-width="2.5" fill="none"/>' +
            '<path d="M28 24 Q44 50 28 76 M72 24 Q56 50 72 76" stroke="#e0503f" stroke-width="8" fill="none" stroke-dasharray="1.6 5"/>' +
            '</svg>',
        /* an orange ball with its black lines */
        basketball:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<circle cx="50" cy="50" r="34" fill="#f28c3a" stroke="#7a3a12" stroke-width="3.5"/>' +
            '<path d="M50 16 L50 84 M16 50 L84 50 M27 25 Q43 50 27 75 M73 25 Q57 50 73 75" ' +
            'stroke="#7a3a12" stroke-width="3" fill="none"/>' +
            '</svg>',
        /* a white ball with curved panels */
        volleyball:
            '<svg viewBox="0 0 100 100" width="84" height="84">' +
            '<circle cx="50" cy="50" r="34" fill="#ffffff" stroke="#6e55c0" stroke-width="3.5"/>' +
            '<path d="M50 50 C46 36 50 24 60 17 M50 50 C63 56 76 54 83 46 M50 50 C40 60 36 72 38 83" ' +
            'stroke="#6e55c0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
            '<path d="M38 19 C32 32 34 44 41 54 M80 64 C68 70 54 68 44 60 M24 66 C20 54 22 42 30 32" ' +
            'stroke="#6e55c0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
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

        /* each answer gives 2 points to one sport and 1 point to another.
           Every sport is the 2-point answer in 6 of the 12 questions, and
           gets the 1 point 6 times, so each sport has the same chance. */
        questions: [
            {
                q: { en: 'It is group project time. Which part do you take?', ko: '모둠 활동 시간! 나는 어떤 역할을 맡을까요?' },
                options: [
                    { t: { en: 'Cheering everyone on and making sure nobody is left out.', ko: '모두를 응원하고 아무도 소외되지 않게 챙기기' }, s: { soccer: 2, basketball: 1 } },
                    { t: { en: 'Making the presentation look beautiful.', ko: '발표 자료를 아름답게 꾸미기' }, s: { ballet: 2, swimming: 1 } },
                    { t: { en: 'Standing up front and presenting with confidence.', ko: '앞에 나서서 자신 있게 발표하기' }, s: { basketball: 2, ballet: 1 } },
                    { t: { en: 'Quietly doing my part, and doing it really well.', ko: '조용히 내 몫을 정말 잘 해내기' }, s: { swimming: 2, golf: 1 } },
                    { t: { en: 'Helping everyone else shine. I set them up, they score!', ko: '다른 친구들이 빛나도록 돕기. 내가 올려주면 친구가 득점!' }, s: { volleyball: 2, soccer: 1 } },
                    { t: { en: 'Making the plan that beats every other group.', ko: '다른 모둠을 이길 작전 짜기' }, s: { tennis: 2, badminton: 1 } }
                ]
            },
            {
                q: { en: 'You have a free Saturday afternoon. You...', ko: '할 일 없는 토요일 오후, 나는...' },
                options: [
                    { t: { en: 'Take a long, peaceful walk across the green grass.', ko: '푸른 잔디 위를 여유롭게 오래 산책해요.' }, s: { golf: 2, baseball: 1 } },
                    { t: { en: 'Zoom around the ice rink as fast as I can.', ko: '아이스링크를 최대한 빠르게 씽씽 달려요.' }, s: { hockey: 2, ski: 1 } },
                    { t: { en: 'Grab a racket and play with my family in the park.', ko: '라켓 들고 가족이랑 공원에서 한판 쳐요.' }, s: { badminton: 2, tennis: 1 } },
                    { t: { en: 'Go to a game with a big bag of snacks.', ko: '간식 한 봉지 들고 경기 보러 가요.' }, s: { baseball: 2, soccer: 1 } },
                    { t: { en: 'Head off somewhere wild that I have never been.', ko: '한 번도 안 가본 짜릿한 곳으로 떠나요.' }, s: { ski: 2, hockey: 1 } }
                ]
            },
            {
                q: { en: 'What would you most love to hear after a game?', ko: '경기가 끝나고 가장 듣고 싶은 말은?' },
                options: [
                    { t: { en: '"That shot was unbelievable!"', ko: '"그 슛 진짜 말도 안 돼!"' }, s: { basketball: 2, baseball: 1 } },
                    { t: { en: '"You beat your personal best."', ko: '"네 최고 기록을 깼어."' }, s: { swimming: 2, golf: 1 } },
                    { t: { en: '"You were fearless out there!"', ko: '"너 정말 겁이 없더라!"' }, s: { hockey: 2, ski: 1 } },
                    { t: { en: '"That was beautiful to watch!"', ko: '"보는 내내 너무 아름다웠어!"' }, s: { ballet: 2, ski: 1 } },
                    { t: { en: '"You stayed so calm the whole time."', ko: '"끝까지 정말 침착하더라."' }, s: { golf: 2, tennis: 1 } },
                    { t: { en: '"We did it, together!"', ko: '"우리가 해냈어, 다 같이!"' }, s: { soccer: 2, volleyball: 1 } }
                ]
            },
            {
                q: { en: 'You make a big mistake in front of everyone. You...', ko: '모두가 보는 앞에서 큰 실수를 했어요. 나는...' },
                options: [
                    { t: { en: 'Shout "my bad!" and high-five my teammates.', ko: '"내 실수!" 외치고 팀원들이랑 하이파이브해요.' }, s: { volleyball: 2, basketball: 1 } },
                    { t: { en: 'Take a deep breath. There is always the next inning.', ko: '숨 한번 크게 쉬어요. 다음 이닝이 또 있으니까요.' }, s: { baseball: 2, swimming: 1 } },
                    { t: { en: 'Replay it in my head until I know exactly what went wrong.', ko: '뭐가 잘못됐는지 알 때까지 머릿속으로 되돌려 봐요.' }, s: { tennis: 2, golf: 1 } },
                    { t: { en: 'Laugh it off and keep playing. It is supposed to be fun!', ko: '웃어넘기고 계속해요. 원래 재밌자고 하는 거잖아요!' }, s: { badminton: 2, volleyball: 1 } },
                    { t: { en: 'Dust off the snow and go again. Falling is part of it.', ko: '눈 털고 다시 출발! 넘어지는 것도 과정이에요.' }, s: { ski: 2, hockey: 1 } }
                ]
            },
            {
                q: { en: 'Pick a sticker for your water bottle:', ko: '물병에 붙일 스티커를 골라보세요' },
                options: [
                    { t: { en: 'A hot dog with a big smile', ko: '활짝 웃는 핫도그' }, s: { baseball: 2, badminton: 1 } },
                    { t: { en: 'A snowflake', ko: '눈송이' }, s: { ski: 2, ballet: 1 } },
                    { t: { en: 'A lightning bolt', ko: '번개' }, s: { badminton: 2, tennis: 1 } },
                    { t: { en: 'A fierce polar bear', ko: '용맹한 북극곰' }, s: { hockey: 2, ski: 1 } },
                    { t: { en: 'A roaring lion with a team scarf', ko: '팀 목도리를 두른 으르렁 사자' }, s: { soccer: 2, hockey: 1 } },
                    { t: { en: 'A ball on fire', ko: '불타는 공' }, s: { basketball: 2, soccer: 1 } }
                ]
            },
            {
                q: { en: 'How do you like to practise something new?', ko: '새로운 걸 연습할 때 나는?' },
                options: [
                    { t: { en: 'Hitting against a wall until my reactions are lightning fast.', ko: '반응이 번개처럼 빨라질 때까지 벽에 공 치기' }, s: { tennis: 2, badminton: 1 } },
                    { t: { en: 'In front of a mirror, until every move looks perfect.', ko: '모든 동작이 완벽해 보일 때까지 거울 앞에서' }, s: { ballet: 2, swimming: 1 } },
                    { t: { en: 'With a big group, so practice feels like a game.', ko: '여럿이 함께, 연습도 놀이처럼' }, s: { volleyball: 2, baseball: 1 } },
                    { t: { en: 'The same thing, over and over, in my own steady rhythm.', ko: '나만의 일정한 리듬으로 같은 걸 계속 반복하기' }, s: { swimming: 2, ballet: 1 } },
                    { t: { en: 'Slowly and carefully, one tiny detail at a time.', ko: '천천히 꼼꼼하게, 작은 부분 하나하나씩' }, s: { golf: 2, ballet: 1 } }
                ]
            },
            {
                q: { en: 'What is your perfect kind of day outside?', ko: '나에게 딱 맞는 바깥 날씨는?' },
                options: [
                    { t: { en: 'Fresh snow on a sparkling mountain.', ko: '반짝이는 산 위에 쌓인 새하얀 눈' }, s: { ski: 2, hockey: 1 } },
                    { t: { en: 'A warm summer evening under the stadium lights.', ko: '경기장 불빛 아래 따뜻한 여름 저녁' }, s: { baseball: 2, soccer: 1 } },
                    { t: { en: 'A sunny beach with a net and all my friends.', ko: '친구들과 네트가 있는 화창한 해변' }, s: { volleyball: 2, swimming: 1 } },
                    { t: { en: 'A quiet green field, early in the morning.', ko: '이른 아침, 조용한 초록 들판' }, s: { golf: 2, baseball: 1 } },
                    { t: { en: 'A hot summer day by the water.', ko: '물가에서 보내는 더운 여름날' }, s: { swimming: 2, volleyball: 1 } },
                    { t: { en: 'A frozen pond, cold enough to see my breath.', ko: '입김이 보일 만큼 추운 날, 꽁꽁 언 연못' }, s: { hockey: 2, ski: 1 } }
                ]
            },
            {
                q: { en: 'You are the star of a sports movie. Which scene is yours?', ko: '스포츠 영화의 주인공이 됐어요. 나의 명장면은?' },
                options: [
                    { t: { en: 'A lightning-fast smash wins the final point.', ko: '번개 같은 스매시로 마지막 점수를 따내요.' }, s: { badminton: 2, tennis: 1 } },
                    { t: { en: 'A buzzer-beater from halfway down the court!', ko: '하프라인에서 던진 버저비터!' }, s: { basketball: 2, volleyball: 1 } },
                    { t: { en: 'Dancing alone in the spotlight on a giant stage.', ko: '거대한 무대 위, 스포트라이트 아래 홀로 춤추기' }, s: { ballet: 2, swimming: 1 } },
                    { t: { en: 'A last-second goal, and the team piles on top of me.', ko: '종료 직전 결승골! 팀원들이 나에게 우르르 달려와요.' }, s: { soccer: 2, basketball: 1 } },
                    { t: { en: 'The longest rally of the final, and I win the point.', ko: '결승전 최장 랠리, 마지막 점수는 내 거예요.' }, s: { tennis: 2, badminton: 1 } }
                ]
            },
            {
                q: { en: 'What is in your sports bag?', ko: '내 운동 가방 속에는?' },
                options: [
                    { t: { en: 'Hand warmers and a flask of hot chocolate.', ko: '손난로와 따뜻한 핫초코 보온병' }, s: { ski: 2, hockey: 1 } },
                    { t: { en: 'Pointe shoes and about a hundred hair pins.', ko: '토슈즈와 머리핀 백 개쯤' }, s: { ballet: 2, golf: 1 } },
                    { t: { en: 'Goggles and the fluffiest towel ever.', ko: '물안경과 세상에서 제일 폭신한 수건' }, s: { swimming: 2, ballet: 1 } },
                    { t: { en: 'A mouthguard and a stick wrapped in tape.', ko: '마우스피스와 테이프 감은 스틱' }, s: { hockey: 2, soccer: 1 } },
                    { t: { en: 'Tees, a tiny pencil and an umbrella, just in case.', ko: '티, 작은 연필, 그리고 혹시 모를 우산' }, s: { golf: 2, tennis: 1 } },
                    { t: { en: 'Muddy shin guards and my team shirt.', ko: '흙 묻은 정강이 보호대와 우리 팀 유니폼' }, s: { soccer: 2, baseball: 1 } }
                ]
            },
            {
                q: { en: 'Everyone is watching and the pressure is on. You...', ko: '모두가 지켜보는 긴장되는 순간, 나는...' },
                options: [
                    { t: { en: 'Wait patiently for exactly the right moment.', ko: '딱 맞는 순간이 올 때까지 끈기 있게 기다려요.' }, s: { baseball: 2, golf: 1 } },
                    { t: { en: 'Talk to my teammates. We figure it out together.', ko: '팀원들과 이야기해요. 함께 해결하면 돼요.' }, s: { volleyball: 2, basketball: 1 } },
                    { t: { en: 'Get pumped. The louder the crowd, the better!', ko: '오히려 신나요. 함성이 클수록 좋아요!' }, s: { basketball: 2, soccer: 1 } },
                    { t: { en: 'Bounce on my toes. Quick feet, quick mind!', ko: '발끝으로 통통 뛰어요. 발이 빠르면 머리도 빨라요!' }, s: { badminton: 2, tennis: 1 } },
                    { t: { en: 'Think faster. Pressure makes me sharper.', ko: '머리가 더 빨리 돌아가요. 긴장하면 더 날카로워져요.' }, s: { tennis: 2, badminton: 1 } }
                ]
            },
            {
                q: { en: 'Pick a dream trip:', ko: '꿈의 여행지를 골라보세요' },
                options: [
                    { t: { en: 'A tropical island with beach volleyball all day.', ko: '하루 종일 비치발리볼을 하는 열대 섬' }, s: { volleyball: 2, swimming: 1 } },
                    { t: { en: 'An old ballpark, with a hot dog and a glove to catch a home run.', ko: '핫도그와 글러브를 챙겨 홈런볼 잡으러 가는 야구장' }, s: { baseball: 2, basketball: 1 } },
                    { t: { en: 'Front-row seats at a famous tennis tournament.', ko: '유명한 테니스 대회 맨 앞자리' }, s: { tennis: 2, badminton: 1 } },
                    { t: { en: 'Snowy mountains with a cosy cabin at the bottom.', ko: '아래에 아늑한 오두막이 있는 눈 덮인 산' }, s: { ski: 2, ballet: 1 } },
                    { t: { en: 'A giant arena in a big city, full of music and lights.', ko: '음악과 조명이 가득한 대도시의 거대한 경기장' }, s: { basketball: 2, hockey: 1 } },
                    { t: { en: 'A huge badminton final, cheering with thousands of fans.', ko: '수천 명의 팬과 함께 응원하는 배드민턴 결승전' }, s: { badminton: 2, volleyball: 1 } }
                ]
            },
            {
                q: { en: 'What does winning mean to you?', ko: '나에게 이긴다는 건?' },
                options: [
                    { t: { en: 'Never backing down, even when it gets tough.', ko: '힘들어도 절대 물러서지 않는 것' }, s: { hockey: 2, basketball: 1 } },
                    { t: { en: 'Being faster than I was yesterday.', ko: '어제의 나보다 빨라지는 것' }, s: { swimming: 2, golf: 1 } },
                    { t: { en: 'Doing something difficult and making it look easy.', ko: '어려운 걸 쉬워 보이게 해내는 것' }, s: { ballet: 2, ski: 1 } },
                    { t: { en: 'Staying calm and patient right to the very end.', ko: '마지막까지 침착하고 끈기 있게 버티는 것' }, s: { golf: 2, baseball: 1 } },
                    { t: { en: 'Celebrating with the whole team.', ko: '팀 모두와 함께 기뻐하는 것' }, s: { soccer: 2, volleyball: 1 } }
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
            basketball: {
                name: { en: 'Basketball Player', ko: '농구 선수' },
                tagline: { en: 'Confident, flashy and full of energy', ko: '자신감 넘치고 화려하고 에너지 가득한' },
                desc: {
                    en: 'You love the spotlight and you bring the energy! You are confident, quick and creative, and you are not afraid to take the big shot. You also know the best plays happen when you pass to a friend.',
                    ko: '당신은 스포트라이트를 사랑하고 분위기를 끌어올려요! 자신감 있고 빠르고 창의적이며, 결정적인 슛도 두려워하지 않죠. 그리고 최고의 플레이는 친구에게 패스할 때 나온다는 것도 알고 있어요.'
                },
                traits: {
                    en: ['Confident', 'Energetic', 'Takes the big shot'],
                    ko: ['자신감 넘치는', '에너지 가득한', '결정적인 슛을 쏘는']
                },
                art: 'basketball',
                bg: 'linear-gradient(135deg, #ffd9b0, #f29a5a)',
                color: '#c0602a'
            },
            volleyball: {
                name: { en: 'Volleyball Player', ko: '배구 선수' },
                tagline: { en: 'The friend who makes everyone better', ko: '모두를 더 빛나게 하는 친구' },
                desc: {
                    en: 'You are a great communicator and an even better friend. You notice what others need, you set them up to shine, and you are the first to celebrate when they do. With you around, the whole team plays better.',
                    ko: '당신은 소통을 잘하고, 더 좋은 친구예요. 다른 사람에게 필요한 것을 알아채고, 그들이 빛날 수 있게 도와주며, 성공하면 누구보다 먼저 기뻐해 주죠. 당신이 있으면 팀 전체가 더 잘해요.'
                },
                traits: {
                    en: ['Supportive', 'Great communicator', 'Team booster'],
                    ko: ['든든한 지원군', '소통왕', '팀의 활력소']
                },
                art: 'volleyball',
                bg: 'linear-gradient(135deg, #e6dcff, #b4a2ec)',
                color: '#6e55c0'
            },
            baseball: {
                name: { en: 'Baseball Player', ko: '야구 선수' },
                tagline: { en: 'Patient, loyal and ready for the big moment', ko: '끈기 있고 의리 있는, 결정적 순간을 기다리는' },
                desc: {
                    en: 'You know good things are worth waiting for. You are patient and loyal, you love traditions (and ballpark snacks), and you always stay ready, so when your big moment comes, you knock it out of the park.',
                    ko: '당신은 좋은 일은 기다릴 가치가 있다는 걸 알아요. 끈기 있고 의리 있으며, 전통(그리고 야구장 간식)을 사랑하죠. 늘 준비되어 있어서, 결정적인 순간이 오면 홈런을 날려요.'
                },
                traits: {
                    en: ['Patient', 'Loyal', 'Ready for big moments'],
                    ko: ['끈기 있는', '의리 있는', '결정적 순간에 강한']
                },
                art: 'baseball',
                bg: 'linear-gradient(135deg, #ffe0dc, #f2a49a)',
                color: '#c0473a'
            },
            hockey: {
                name: { en: 'Hockey Player', ko: '하키 선수' },
                tagline: { en: 'Fast, fearless and tough as ice', ko: '빠르고 겁 없고 얼음처럼 단단한' },
                desc: {
                    en: 'You are bold and full of energy, and you never back down from a challenge. You move fast, think fast and stick up for your teammates. Cold rink, loud crowd, tough game? Bring it on!',
                    ko: '당신은 대담하고 에너지가 넘치며, 어떤 도전에도 물러서지 않아요. 빠르게 움직이고 빠르게 생각하며, 팀원들을 든든하게 지켜주죠. 차가운 링크, 큰 함성, 힘든 경기? 얼마든지 덤벼요!'
                },
                traits: {
                    en: ['Fearless', 'Fast', 'Protective'],
                    ko: ['겁 없는', '빠른', '든든한']
                },
                art: 'hockey',
                bg: 'linear-gradient(135deg, #d6e2ff, #8fa8e8)',
                color: '#3f62a8'
            },
            ski: {
                name: { en: 'Skier', ko: '스키 선수' },
                tagline: { en: 'Free-spirited and always chasing the next adventure', ko: '자유로운 영혼, 언제나 다음 모험을 찾는' },
                desc: {
                    en: 'You love freedom, fresh air and the feeling of flying downhill. You are adventurous and brave, and a little bit of danger just makes things more exciting. If you fall, you dust off the snow, laugh and go again.',
                    ko: '당신은 자유와 맑은 공기, 그리고 언덕을 날아 내려가는 기분을 사랑해요. 모험심 넘치고 용감하며, 약간의 아슬아슬함은 오히려 더 신나죠. 넘어지면 눈을 털고, 웃고, 다시 출발해요.'
                },
                traits: {
                    en: ['Adventurous', 'Brave', 'Free-spirited'],
                    ko: ['모험을 좋아하는', '용감한', '자유로운']
                },
                art: 'ski',
                bg: 'linear-gradient(135deg, #d8f6f8, #8fd3dc)',
                color: '#2f8f9a'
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
            badminton: {
                name: { en: 'Badminton Player', ko: '배드민턴 선수' },
                tagline: { en: 'Quick, playful and light on your feet', ko: '빠르고 장난기 많고 몸이 가벼운' },
                desc: {
                    en: 'You are quick-witted and full of fun! Your reflexes are lightning fast and your jokes are even faster. You can turn any afternoon into a game, and playing with you is always a good time, win or lose.',
                    ko: '당신은 재치 있고 재미가 넘쳐요! 반응은 번개처럼 빠르고, 농담은 그보다 더 빠르죠. 어떤 오후든 놀이로 바꿀 수 있고, 이기든 지든 당신과 함께하면 언제나 즐거워요.'
                },
                traits: {
                    en: ['Quick reflexes', 'Playful', 'Fun to be with'],
                    ko: ['반응이 빠른', '장난기 많은', '함께하면 즐거운']
                },
                art: 'badminton',
                bg: 'linear-gradient(135deg, #fff4c2, #ffd97a)',
                color: '#b8841a'
            },
            golf: {
                name: { en: 'Golfer', ko: '골프 선수' },
                tagline: { en: 'Patient, precise and calm as a still lake', ko: '고요한 호수처럼 차분하고 정확한' },
                desc: {
                    en: 'You are patient and thoughtful. You take your time, think before you act and care about getting the little details right. You stay calm when others rush, and that quiet focus is your secret strength.',
                    ko: '당신은 참을성 있고 생각이 깊어요. 서두르지 않고, 행동하기 전에 생각하며, 작은 부분까지 꼼꼼히 챙기죠. 다른 사람들이 서두를 때도 침착함을 지키고, 그 조용한 집중력이 당신의 숨은 힘이에요.'
                },
                traits: {
                    en: ['Patient', 'Precise', 'Calm'],
                    ko: ['참을성 있는', '꼼꼼한', '침착한']
                },
                art: 'golf',
                bg: 'linear-gradient(135deg, #e2f3d0, #a9d48a)',
                color: '#4f7f2a'
            },
            ballet: {
                name: { en: 'Ballet Dancer', ko: '발레 무용수' },
                tagline: { en: 'Graceful, artistic and quietly determined', ko: '우아하고 예술적인, 조용히 단단한' },
                desc: {
                    en: 'You turn hard work into something beautiful. You are creative and expressive, and you practise until every move is just right. People see the grace, but you know about the strength and patience behind it.',
                    ko: '당신은 노력을 아름다움으로 바꿔요. 창의적이고 표현력이 풍부하며, 모든 동작이 완벽해질 때까지 연습하죠. 사람들은 우아함을 보지만, 당신은 그 뒤에 숨은 힘과 끈기를 알고 있어요.'
                },
                traits: {
                    en: ['Graceful', 'Expressive', 'Hard-working'],
                    ko: ['우아한', '표현력 풍부한', '노력파']
                },
                art: 'ballet',
                bg: 'linear-gradient(135deg, #f8c7dc, #d9a6e8)',
                color: '#b5609a'
            }
        }
    });
})();
