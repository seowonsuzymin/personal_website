/* Which Magical Creature Are You? */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    const ART = {
        horn:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<path d="M50 8 L63 64 L37 64 Z" fill="#fff0c2" stroke="#d9a33c" stroke-width="5" stroke-linejoin="round"/>' +
            '<path d="M41 54 L60 49 M43 42 L58 37 M45 30 L55 26" stroke="#d9a33c" stroke-width="4.5" stroke-linecap="round"/>' +
            '<path d="M20 30 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4 z" fill="#fff0c2"/>' +
            '<path d="M80 46 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 z" fill="#fff0c2"/>' +
            '</svg>',
        claw:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<path d="M24 14 Q34 48 30 88" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/>' +
            '<path d="M50 8 Q58 48 52 92" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>' +
            '<path d="M76 14 Q80 48 72 88" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/>' +
            '</svg>',
        flame:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<path d="M50 8 C60 30 78 38 73 60 C69 80 58 90 50 90 C42 90 30 80 27 60 C24 42 40 36 43 20 C50 32 47 46 52 50 C58 45 56 26 50 8 Z" ' +
            'fill="#fff0c2" stroke="#e07a3c" stroke-width="4" stroke-linejoin="round"/>' +
            '</svg>',
        tail:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<path d="M50 10 C55 32 55 48 52 58 C66 48 84 54 90 70 C74 82 56 76 50 66 C44 76 26 82 10 70 C16 54 34 48 48 58 C45 48 45 32 50 10 Z" ' +
            'fill="#e6f7ff" stroke="#4c93b8" stroke-width="4" stroke-linejoin="round"/>' +
            '</svg>',
        wings:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<ellipse cx="32" cy="36" rx="19" ry="25" transform="rotate(-22 32 36)" fill="#ffffff" stroke="#c79be0" stroke-width="4"/>' +
            '<ellipse cx="68" cy="36" rx="19" ry="25" transform="rotate(22 68 36)" fill="#ffffff" stroke="#c79be0" stroke-width="4"/>' +
            '<ellipse cx="37" cy="69" rx="13" ry="17" transform="rotate(-16 37 69)" fill="#ffffff" stroke="#c79be0" stroke-width="4"/>' +
            '<ellipse cx="63" cy="69" rx="13" ry="17" transform="rotate(16 63 69)" fill="#ffffff" stroke="#c79be0" stroke-width="4"/>' +
            '</svg>',
        paw:
            '<svg viewBox="0 0 100 100" width="78" height="78">' +
            '<ellipse cx="50" cy="68" rx="23" ry="18" fill="#ffffff" stroke="#6f7a8a" stroke-width="4"/>' +
            '<ellipse cx="25" cy="42" rx="9" ry="12" fill="#ffffff" stroke="#6f7a8a" stroke-width="4"/>' +
            '<ellipse cx="42" cy="30" rx="9" ry="12" fill="#ffffff" stroke="#6f7a8a" stroke-width="4"/>' +
            '<ellipse cx="60" cy="30" rx="9" ry="12" fill="#ffffff" stroke="#6f7a8a" stroke-width="4"/>' +
            '<ellipse cx="76" cy="42" rx="9" ry="12" fill="#ffffff" stroke="#6f7a8a" stroke-width="4"/>' +
            '</svg>',
    };

    QUIZZES.push({
        id: 'creature',
        type: 'personality',
        art: ART,
        icon: 'bi bi-magic',
        title: { en: 'Which Magical Creature Are You?', ko: '나는 어떤 마법 생물일까?' },
        blurb: {
            en: '12 questions to uncover the magic hiding inside you.',
            ko: '12개의 질문으로 내 안에 숨은 마법을 찾아보세요.'
        },

        questions: [
            {
                q: { en: 'What motivates you most?', ko: '나를 가장 움직이게 하는 것은?' },
                options: [
                    { t: { en: 'Having fun. I just want to enjoy myself.', ko: '재미! 그냥 즐기고 싶어요.' }, s: { fairy: 2, mermaid: 1 } },
                    { t: { en: 'Competition. I want to win!', ko: '경쟁! 이기고 싶어요!' }, s: { dragon: 2, phoenix: 1 } },
                    { t: { en: 'Learning, growing, and evolving. I want to be my best self.', ko: '배우고 성장하기! 최고의 내가 되고 싶어요.' }, s: { phoenix: 2, unicorn: 1 } }
                ]
            },
            {
                q: { en: "Choose a career you'd like to try:", ko: '해보고 싶은 직업을 골라보세요' },
                options: [
                    { t: { en: 'Food critic', ko: '음식 평론가' }, s: { unicorn: 2 } },
                    { t: { en: 'Circus performer', ko: '서커스 공연가' }, s: { fairy: 2, dragon: 1 } },
                    { t: { en: 'Teacher', ko: '선생님' }, s: { phoenix: 2, unicorn: 1 } },
                    { t: { en: 'Comedian', ko: '코미디언' }, s: { fairy: 2, mermaid: 1 } }
                ]
            },
            {
                q: { en: "Generally, you'd rather be:", ko: '보통 나는 이런 게 더 좋아요' },
                options: [
                    { t: { en: 'In a crowd of strangers.', ko: '모르는 사람들 속에 있기' }, s: { dragon: 2, fairy: 1 } },
                    { t: { en: 'With a group of friends.', ko: '친구들과 함께 있기' }, s: { fairy: 2, mermaid: 1 } },
                    { t: { en: 'Hanging with just my bestie.', ko: '가장 친한 친구랑 단둘이' }, s: { mermaid: 2, unicorn: 1 } },
                    { t: { en: 'Alone with my thoughts.', ko: '혼자 생각에 잠기기' }, s: { wolf: 2, phoenix: 1 } }
                ]
            },
            {
                q: { en: 'If you could super-charge one of your 5 senses, which would it be?', ko: '오감 중 하나를 엄청나게 강하게 만들 수 있다면?' },
                options: [
                    { t: { en: 'Vision', ko: '시각' }, s: { unicorn: 2 } },
                    { t: { en: 'Hearing', ko: '청각' }, s: { wolf: 2 } },
                    { t: { en: 'Smell', ko: '후각' }, s: { wolf: 1, dragon: 1 } },
                    { t: { en: 'Touch', ko: '촉각' }, s: { mermaid: 2 } },
                    { t: { en: 'Taste', ko: '미각' }, s: { fairy: 2 } }
                ]
            },
            {
                q: { en: "You're the friend who's most likely to:", ko: '친구들 중에서 내가 가장 그럴 것 같은 일은?' },
                options: [
                    { t: { en: 'Become famous.', ko: '유명해지기' }, s: { dragon: 2, fairy: 1 } },
                    { t: { en: 'Disappear without a trace.', ko: '흔적도 없이 사라지기' }, s: { wolf: 2 } },
                    { t: { en: 'Create an artistic masterpiece.', ko: '멋진 예술 작품 만들기' }, s: { mermaid: 2, unicorn: 1 } },
                    { t: { en: 'Travel the world.', ko: '세계 여행하기' }, s: { phoenix: 2, fairy: 1 } }
                ]
            },
            {
                q: { en: 'You want to be more:', ko: '나는 더 이런 사람이 되고 싶어요' },
                options: [
                    { t: { en: 'Curious', ko: '호기심 많은' }, s: { fairy: 2, phoenix: 1 } },
                    { t: { en: 'Accepting', ko: '받아들일 줄 아는' }, s: { unicorn: 2 } },
                    { t: { en: 'Patient', ko: '참을성 있는' }, s: { mermaid: 2 } },
                    { t: { en: 'Bold', ko: '용감한' }, s: { dragon: 2, phoenix: 1 } }
                ]
            },
            {
                q: { en: 'Choose one option:', ko: '하나만 고른다면?' },
                options: [
                    { t: { en: 'Meet my idol/hero. I look up to them!', ko: '내 영웅을 만나기! 정말 존경해요!' }, s: { phoenix: 2, unicorn: 1 } },
                    { t: { en: 'Go skydiving. I love a thrill!', ko: '스카이다이빙 하기! 짜릿한 게 좋아요!' }, s: { dragon: 2, fairy: 1 } },
                    { t: { en: 'Get a tattoo. I want to make myself a work of art!', ko: '타투 하기! 나 자신을 작품으로 만들고 싶어요!' }, s: { mermaid: 2, wolf: 1 } },
                    { t: { en: "Find love. I'm a hopeless romantic!", ko: '사랑 찾기! 저는 로맨틱한 사람이에요!' }, s: { unicorn: 2, mermaid: 1 } }
                ]
            },
            {
                q: { en: 'The worst thing someone can be is:', ko: '사람이 가질 수 있는 최악의 모습은?' },
                options: [
                    { t: { en: 'Lazy', ko: '게으른' }, s: { phoenix: 2, dragon: 1 } },
                    { t: { en: 'Ungrateful', ko: '고마움을 모르는' }, s: { unicorn: 2 } },
                    { t: { en: 'Cruel', ko: '못된' }, s: { mermaid: 2 } },
                    { t: { en: 'Clingy', ko: '너무 달라붙는' }, s: { wolf: 2, dragon: 1 } }
                ]
            },
            {
                q: { en: 'Choose an element that speaks to you:', ko: '나와 어울리는 원소를 골라보세요' },
                options: [
                    { t: { en: 'Water', ko: '물' }, s: { mermaid: 3 } },
                    { t: { en: 'Earth', ko: '흙' }, s: { wolf: 3 } },
                    { t: { en: 'Air', ko: '바람' }, s: { fairy: 2, unicorn: 1 } },
                    { t: { en: 'Fire', ko: '불' }, s: { phoenix: 3, dragon: 1 } }
                ]
            },
            {
                q: { en: "What's the secret to a happy life?", ko: '행복한 삶의 비밀은?' },
                options: [
                    { t: { en: 'Hard work', ko: '열심히 노력하기' }, s: { phoenix: 2, dragon: 1 } },
                    { t: { en: 'Relaxation', ko: '푹 쉬기' }, s: { mermaid: 2, wolf: 1 } },
                    { t: { en: 'Lots of friends', ko: '많은 친구' }, s: { fairy: 2, unicorn: 1 } },
                    { t: { en: 'Money', ko: '돈' }, s: { dragon: 2 } }
                ]
            },
            {
                q: { en: 'Which of these scares you the most?', ko: '이 중에 가장 무서운 것은?' },
                options: [
                    { t: { en: 'Darkness', ko: '어둠' }, s: { unicorn: 2 } },
                    { t: { en: 'Heights', ko: '높은 곳' }, s: { mermaid: 1, wolf: 1 } },
                    { t: { en: 'Insects', ko: '벌레' }, s: { fairy: 2 } },
                    { t: { en: 'People', ko: '사람' }, s: { wolf: 2, phoenix: 1 } }
                ]
            },
            {
                q: { en: 'How do you want to be seen?', ko: '사람들에게 어떻게 보이고 싶나요?' },
                options: [
                    { t: { en: 'I want people to fear me.', ko: '나를 무서워했으면 좋겠어요.' }, s: { dragon: 3 } },
                    { t: { en: 'I want people to love me.', ko: '나를 사랑했으면 좋겠어요.' }, s: { unicorn: 2, mermaid: 1, fairy: 1 } },
                    { t: { en: 'I want people to leave me alone.', ko: '나를 내버려 뒀으면 좋겠어요.' }, s: { wolf: 3 } }
                ]
            }
        ],

        results: {
            unicorn: {
                name: { en: 'Unicorn', ko: '유니콘' },
                tagline: { en: 'Pure magic, through and through', ko: '어디부터 어디까지 순수한 마법' },
                desc: {
                    en: 'You are pure magic! Kind, dreamy and a little bit rare. You look for the good in everybody, and just by being here you make the world a softer place.',
                    ko: '당신은 그 자체로 마법이에요! 다정하고 꿈이 많고 조금은 특별하죠. 모두에게서 좋은 점을 찾아내고, 그저 함께 있는 것만으로 세상을 더 따뜻하게 만들어요.'
                },
                traits: {
                    en: ['Kind-hearted', 'Dreamer', 'Sees the best in people'],
                    ko: ['마음이 따뜻한', '꿈이 많은', '좋은 점을 보는']
                },
                art: 'horn',
                bg: 'linear-gradient(135deg, #f8c7d5, #d9c7f2)',
                color: '#c07f95'
            },
            dragon: {
                name: { en: 'Dragon', ko: '드래곤' },
                tagline: { en: 'Bold and impossible to ignore', ko: '절대 지나칠 수 없는 강렬함' },
                desc: {
                    en: 'Fierce, brave and full of fire! You go straight after what you want and you are not scared of much. People notice the moment you walk into a room.',
                    ko: '용감하고 뜨거운 불꽃 같아요! 원하는 것을 향해 곧장 달려가고 무서운 게 별로 없죠. 당신이 들어서는 순간 모두가 알아봐요.'
                },
                traits: {
                    en: ['Brave', 'Confident', 'A born leader'],
                    ko: ['용감한', '자신감 넘치는', '타고난 리더']
                },
                art: 'claw',
                bg: 'linear-gradient(135deg, #ff9a6b, #e8705f)',
                color: '#c4503f'
            },
            phoenix: {
                name: { en: 'Phoenix', ko: '불사조' },
                tagline: { en: 'Always rising, always growing', ko: '언제나 다시 날아오르는' },
                desc: {
                    en: 'You are always growing! Every stumble just makes you stronger, and you come back brighter than before. Your determination lights up everyone around you.',
                    ko: '당신은 늘 성장하고 있어요! 넘어질 때마다 더 강해지고, 전보다 더 환하게 다시 날아올라요. 당신의 끈기는 주변 사람들까지 밝혀줘요.'
                },
                traits: {
                    en: ['Ambitious', 'Never gives up', 'Always improving'],
                    ko: ['목표가 뚜렷한', '포기하지 않는', '늘 발전하는']
                },
                art: 'flame',
                bg: 'linear-gradient(135deg, #ffd98e, #ff9a6b)',
                color: '#d1762f'
            },
            mermaid: {
                name: { en: 'Mermaid', ko: '인어' },
                tagline: { en: 'Deep, calm and full of feeling', ko: '깊고 잔잔하고 감성 가득한' },
                desc: {
                    en: 'Artistic and gentle, with feelings as deep as the sea. You love beauty and calm places, and the friends closest to you know just how big your heart is.',
                    ko: '예술적이고 다정하며, 바다처럼 깊은 마음을 가졌어요. 아름답고 고요한 곳을 좋아하고, 가까운 친구들은 당신의 마음이 얼마나 넓은지 알고 있어요.'
                },
                traits: {
                    en: ['Creative', 'Gentle', 'Loyal to close friends'],
                    ko: ['창의적인', '다정한', '친구에게 진심인']
                },
                art: 'tail',
                bg: 'linear-gradient(135deg, #bfe3fa, #c9f5e9)',
                color: '#4c93b8'
            },
            fairy: {
                name: { en: 'Fairy', ko: '요정' },
                tagline: { en: 'Playful and full of sparkle', ko: '장난기 가득 반짝반짝' },
                desc: {
                    en: 'Curious, playful and sparkling with energy! You turn ordinary days into little adventures, and everybody smiles when you show up.',
                    ko: '호기심 많고 장난기 가득하고 에너지가 반짝여요! 평범한 하루도 작은 모험으로 바꾸고, 당신이 나타나면 모두가 웃어요.'
                },
                traits: {
                    en: ['Playful', 'Curious', 'Brings the fun'],
                    ko: ['장난기 많은', '호기심 많은', '즐거움을 주는']
                },
                art: 'wings',
                bg: 'linear-gradient(135deg, #e2d4f7, #ffd6ea)',
                color: '#a888d6'
            },
            wolf: {
                name: { en: 'Wolf', ko: '늑대' },
                tagline: { en: 'Independent and quietly strong', ko: '조용하지만 단단한' },
                desc: {
                    en: 'Independent and quietly strong. You do not need a crowd to feel sure of yourself, and the people you do let in are kept close for life.',
                    ko: '독립적이고 조용히 강해요. 많은 사람이 없어도 흔들리지 않고, 한번 마음을 준 사람은 오래오래 곁에 두죠.'
                },
                traits: {
                    en: ['Independent', 'Thoughtful', 'Fiercely loyal'],
                    ko: ['독립적인', '사려 깊은', '의리 있는']
                },
                art: 'paw',
                bg: 'linear-gradient(135deg, #c9d2de, #aab6c7)',
                color: '#5f6b7c'
            }
        }
    });
})();
