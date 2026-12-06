/* Amazing Animal Trivia */
/* questions, results and drawings for this quiz; quiz.html shows it */
(function () {
    /* cartoon animals, one per question and one per score */
    function svg(inner) {
        return '<svg viewBox="0 0 100 100" width="96" height="96">' + inner + '</svg>';
    }

    const ART = {
        elephant: svg(
            '<ellipse cx="20" cy="44" rx="15" ry="19" fill="#b9bcc7" stroke="#7d8290" stroke-width="3"/>' +
            '<ellipse cx="80" cy="44" rx="15" ry="19" fill="#b9bcc7" stroke="#7d8290" stroke-width="3"/>' +
            '<path d="M50 60 Q56 80 47 90" stroke="#cdd0d9" stroke-width="13" stroke-linecap="round" fill="none"/>' +
            '<circle cx="50" cy="46" r="26" fill="#cdd0d9" stroke="#7d8290" stroke-width="3"/>' +
            '<circle cx="40" cy="42" r="3.6" fill="#3d4049"/><circle cx="60" cy="42" r="3.6" fill="#3d4049"/>' +
            '<ellipse cx="50" cy="56" rx="7" ry="5" fill="#b0b4bf"/>'),

        shark: svg(
            '<path d="M10 54 Q28 34 58 36 Q78 38 92 54 Q76 70 56 72 Q26 72 10 54 Z" fill="#9db7c9" stroke="#5b7d94" stroke-width="3"/>' +
            '<path d="M46 37 L54 14 L64 39 Z" fill="#9db7c9" stroke="#5b7d94" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M12 54 L2 38 L6 72 Z" fill="#9db7c9" stroke="#5b7d94" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M30 62 Q56 74 84 60 Q60 70 30 62 Z" fill="#eef6fb"/>' +
            '<circle cx="76" cy="50" r="3.4" fill="#2f4150"/>' +
            '<path d="M68 61 Q78 64 86 58" stroke="#2f4150" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),

        octopus: svg(
            '<path d="M24 58 Q16 76 24 90" stroke="#e9a8d4" stroke-width="9" stroke-linecap="round" fill="none"/>' +
            '<path d="M37 64 Q32 82 38 94" stroke="#e9a8d4" stroke-width="9" stroke-linecap="round" fill="none"/>' +
            '<path d="M50 66 Q50 84 50 95" stroke="#e9a8d4" stroke-width="9" stroke-linecap="round" fill="none"/>' +
            '<path d="M63 64 Q68 82 62 94" stroke="#e9a8d4" stroke-width="9" stroke-linecap="round" fill="none"/>' +
            '<path d="M76 58 Q84 76 76 90" stroke="#e9a8d4" stroke-width="9" stroke-linecap="round" fill="none"/>' +
            '<ellipse cx="50" cy="40" rx="28" ry="26" fill="#f3bcdf" stroke="#b86aa0" stroke-width="3"/>' +
            '<circle cx="40" cy="38" r="4" fill="#5a2f4a"/><circle cx="60" cy="38" r="4" fill="#5a2f4a"/>' +
            '<path d="M43 50 Q50 56 57 50" stroke="#5a2f4a" stroke-width="2.8" fill="none" stroke-linecap="round"/>'),

        penguin: svg(
            '<ellipse cx="34" cy="60" rx="9" ry="20" fill="#3a3f4a" stroke="#22262e" stroke-width="3"/>' +
            '<ellipse cx="66" cy="60" rx="9" ry="20" fill="#3a3f4a" stroke="#22262e" stroke-width="3"/>' +
            '<ellipse cx="50" cy="54" rx="26" ry="34" fill="#3a3f4a" stroke="#22262e" stroke-width="3"/>' +
            '<ellipse cx="50" cy="60" rx="17" ry="26" fill="#fffdf5"/>' +
            '<path d="M30 34 Q34 48 42 52 Q32 52 28 44 Z" fill="#ffd54a"/>' +
            '<path d="M70 34 Q66 48 58 52 Q68 52 72 44 Z" fill="#ffd54a"/>' +
            '<circle cx="42" cy="36" r="3.4" fill="#fffdf5"/><circle cx="58" cy="36" r="3.4" fill="#fffdf5"/>' +
            '<path d="M50 42 l7 6 -7 5 -7 -5 z" fill="#f0a93c"/>' +
            '<ellipse cx="40" cy="90" rx="9" ry="4" fill="#f0a93c"/><ellipse cx="60" cy="90" rx="9" ry="4" fill="#f0a93c"/>'),

        cheetah: svg(
            '<circle cx="28" cy="26" r="10" fill="#e8b85c" stroke="#b8862c" stroke-width="3"/>' +
            '<circle cx="72" cy="26" r="10" fill="#e8b85c" stroke="#b8862c" stroke-width="3"/>' +
            '<circle cx="50" cy="52" r="30" fill="#f2cd78" stroke="#b8862c" stroke-width="3"/>' +
            '<circle cx="30" cy="44" r="3" fill="#8a6220"/><circle cx="70" cy="44" r="3" fill="#8a6220"/>' +
            '<circle cx="34" cy="66" r="2.6" fill="#8a6220"/><circle cx="66" cy="66" r="2.6" fill="#8a6220"/>' +
            '<circle cx="50" cy="30" r="2.6" fill="#8a6220"/>' +
            '<circle cx="42" cy="48" r="4" fill="#3d2a10"/><circle cx="58" cy="48" r="4" fill="#3d2a10"/>' +
            '<path d="M42 54 L38 68 M58 54 L62 68" stroke="#3d2a10" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M50 60 l5 5 -5 4 -5 -4 z" fill="#3d2a10"/>' +
            '<path d="M43 72 Q50 77 57 72" stroke="#3d2a10" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),

        tiger: svg(
            '<circle cx="26" cy="26" r="11" fill="#e2893a" stroke="#ab5c1c" stroke-width="3"/>' +
            '<circle cx="74" cy="26" r="11" fill="#e2893a" stroke="#ab5c1c" stroke-width="3"/>' +
            '<circle cx="50" cy="52" r="31" fill="#f2a254" stroke="#ab5c1c" stroke-width="3"/>' +
            '<path d="M50 22 L50 34 M30 30 L36 40 M70 30 L64 40 M22 50 L34 52 M78 50 L66 52" stroke="#4a2a10" stroke-width="4" stroke-linecap="round"/>' +
            '<ellipse cx="50" cy="66" rx="19" ry="13" fill="#fff3e2"/>' +
            '<circle cx="39" cy="48" r="4.2" fill="#3b2208"/><circle cx="61" cy="48" r="4.2" fill="#3b2208"/>' +
            '<path d="M50 60 l6 5 -6 5 -6 -5 z" fill="#c0603a"/>' +
            '<path d="M50 70 Q44 76 38 72 M50 70 Q56 76 62 72" stroke="#3b2208" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),

        polarbear: svg(
            '<circle cx="24" cy="26" r="12" fill="#fdfaf2" stroke="#b9b0a0" stroke-width="3"/>' +
            '<circle cx="76" cy="26" r="12" fill="#fdfaf2" stroke="#b9b0a0" stroke-width="3"/>' +
            '<circle cx="50" cy="52" r="31" fill="#fffdf6" stroke="#b9b0a0" stroke-width="3"/>' +
            '<circle cx="39" cy="46" r="4" fill="#33302a"/><circle cx="61" cy="46" r="4" fill="#33302a"/>' +
            '<ellipse cx="50" cy="64" rx="17" ry="13" fill="#f4eee0"/>' +
            '<ellipse cx="50" cy="60" rx="7" ry="5.5" fill="#33302a"/>' +
            '<path d="M50 65 L50 70 M50 70 Q44 75 39 71 M50 70 Q56 75 61 71" stroke="#33302a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),

        otter: svg(
            '<circle cx="24" cy="28" r="10" fill="#9a6b45" stroke="#6d472a" stroke-width="3"/>' +
            '<circle cx="76" cy="28" r="10" fill="#9a6b45" stroke="#6d472a" stroke-width="3"/>' +
            '<ellipse cx="50" cy="54" rx="30" ry="29" fill="#b07c52" stroke="#6d472a" stroke-width="3"/>' +
            '<ellipse cx="50" cy="66" rx="21" ry="15" fill="#f0dcc2"/>' +
            '<circle cx="38" cy="46" r="4" fill="#3b2715"/><circle cx="62" cy="46" r="4" fill="#3b2715"/>' +
            '<ellipse cx="50" cy="60" rx="6" ry="4.5" fill="#3b2715"/>' +
            '<path d="M50 65 Q44 72 38 68 M50 65 Q56 72 62 68" stroke="#3b2715" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
            '<path d="M20 60 L8 56 M20 66 L8 68 M80 60 L92 56 M80 66 L92 68" stroke="#6d472a" stroke-width="2" stroke-linecap="round"/>'),

        dolphin: svg(
            '<path d="M6 46 Q26 24 56 32 Q78 38 94 64 Q74 72 52 66 Q24 60 6 46 Z" fill="#9fc3dd" stroke="#4f7b9c" stroke-width="3"/>' +
            '<path d="M44 32 L48 12 L62 36 Z" fill="#9fc3dd" stroke="#4f7b9c" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M92 62 L98 50 L96 76 Z" fill="#9fc3dd" stroke="#4f7b9c" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M6 46 Q4 54 10 58 L24 54 Z" fill="#9fc3dd" stroke="#4f7b9c" stroke-width="3" stroke-linejoin="round"/>' +
            '<path d="M30 58 Q54 70 80 66 Q52 64 30 58 Z" fill="#eaf4fb"/>' +
            '<circle cx="22" cy="45" r="3.2" fill="#2d4a5e"/>' +
            '<path d="M8 53 Q16 57 24 55" stroke="#2d4a5e" stroke-width="2.4" fill="none" stroke-linecap="round"/>'),

        turtle: svg(
            '<ellipse cx="24" cy="70" rx="11" ry="8" fill="#9ccf86" stroke="#5e8a4a" stroke-width="3"/>' +
            '<ellipse cx="76" cy="70" rx="11" ry="8" fill="#9ccf86" stroke="#5e8a4a" stroke-width="3"/>' +
            '<ellipse cx="78" cy="42" rx="15" ry="13" fill="#a9d994" stroke="#5e8a4a" stroke-width="3"/>' +
            '<ellipse cx="46" cy="52" rx="34" ry="27" fill="#7fb86a" stroke="#4d7a3c" stroke-width="3"/>' +
            '<path d="M46 25 L46 79 M14 46 L78 46 M16 60 L76 60" stroke="#4d7a3c" stroke-width="2.6" fill="none"/>' +
            '<circle cx="84" cy="38" r="3" fill="#2f4a24"/>' +
            '<path d="M86 48 Q90 50 92 47" stroke="#2f4a24" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),

        sloth: svg(
            '<ellipse cx="50" cy="52" rx="31" ry="30" fill="#cdb292" stroke="#95765a" stroke-width="3"/>' +
            '<ellipse cx="50" cy="58" rx="22" ry="20" fill="#eee0cb"/>' +
            '<ellipse cx="37" cy="48" rx="10" ry="12" transform="rotate(-18 37 48)" fill="#8f6f52"/>' +
            '<ellipse cx="63" cy="48" rx="10" ry="12" transform="rotate(18 63 48)" fill="#8f6f52"/>' +
            '<circle cx="38" cy="49" r="4" fill="#33251a"/><circle cx="62" cy="49" r="4" fill="#33251a"/>' +
            '<ellipse cx="50" cy="62" rx="6" ry="4.5" fill="#33251a"/>' +
            '<path d="M42 70 Q50 76 58 70" stroke="#33251a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'),

        bee: svg(
            '<ellipse cx="30" cy="34" rx="17" ry="13" transform="rotate(-24 30 34)" fill="#e8f4fb" stroke="#8fb7cd" stroke-width="3"/>' +
            '<ellipse cx="70" cy="34" rx="17" ry="13" transform="rotate(24 70 34)" fill="#e8f4fb" stroke="#8fb7cd" stroke-width="3"/>' +
            '<path d="M42 16 Q38 8 32 6 M58 16 Q62 8 68 6" stroke="#3b3320" stroke-width="3" fill="none" stroke-linecap="round"/>' +
            '<ellipse cx="50" cy="60" rx="25" ry="28" fill="#ffd54a" stroke="#c99a1e" stroke-width="3"/>' +
            '<clipPath id="beeBody"><ellipse cx="50" cy="60" rx="25" ry="28"/></clipPath>' +
            '<g clip-path="url(#beeBody)">' +
            '<rect x="22" y="66" width="56" height="9" fill="#3b3320"/>' +
            '<rect x="22" y="80" width="56" height="9" fill="#3b3320"/>' +
            '</g>' +
            '<circle cx="42" cy="52" r="3.6" fill="#3b3320"/><circle cx="58" cy="52" r="3.6" fill="#3b3320"/>' +
            '<path d="M44 60 Q50 65 56 60" stroke="#3b3320" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
    };

    QUIZZES.push({
        id: 'animals',
        type: 'trivia',
        art: ART,
        icon: 'bi bi-tree-fill',
        title: { en: 'Amazing Animal Trivia', ko: '신기한 동물 퀴즈' },
        blurb: {
            en: '12 questions about the animal kingdom. How many can you get?',
            ko: '동물 왕국에 대한 12개의 질문! 몇 개나 맞힐 수 있나요?'
        },

        questions: [
            {
                q: { en: 'Which of these animals is the largest land animal?', ko: '다음 중 육지에서 가장 큰 동물은?' },
                options: [
                    { en: 'Elephant', ko: '코끼리' }, { en: 'Giraffe', ko: '기린' },
                    { en: 'Hippopotamus', ko: '하마' }, { en: 'Rhinoceros', ko: '코뿔소' }
                ],
                answer: 0, art: 'elephant',
                fact: {
                    en: 'African elephants can weigh 6 tonnes - about the same as four cars!',
                    ko: '아프리카코끼리는 6톤까지 나가요. 자동차 네 대와 비슷하죠!'
                }
            },
            {
                q: { en: 'Which of these animals is an apex predator?', ko: '다음 중 최상위 포식자는?' },
                options: [
                    { en: 'Sharks', ko: '상어' }, { en: 'Coyotes', ko: '코요테' },
                    { en: 'Rhinoceroses', ko: '코뿔소' }, { en: 'Blue whales', ko: '흰긴수염고래' }
                ],
                answer: 0, art: 'shark',
                fact: {
                    en: 'An apex predator sits right at the top of the food chain - nothing hunts it.',
                    ko: '최상위 포식자는 먹이사슬의 가장 꼭대기에 있어요. 아무도 그들을 사냥하지 않죠.'
                }
            },
            {
                q: { en: 'Which sea creature has 3 hearts?', ko: '심장이 3개인 바다 생물은?' },
                options: [
                    { en: 'Octopus', ko: '문어' }, { en: 'Seahorse', ko: '해마' },
                    { en: 'Sea turtle', ko: '바다거북' }, { en: 'Shark', ko: '상어' }
                ],
                answer: 0, art: 'octopus',
                fact: {
                    en: 'Two hearts pump blood to the gills and one pumps it round the body. Their blood is blue!',
                    ko: '두 개는 아가미로, 하나는 온몸으로 피를 보내요. 게다가 피가 파란색이에요!'
                }
            },
            {
                q: { en: 'Which species of penguin is the biggest?', ko: '가장 큰 펭귄 종류는?' },
                options: [
                    { en: 'Emperor penguins', ko: '황제펭귄' }, { en: 'King penguins', ko: '킹펭귄' },
                    { en: 'African penguins', ko: '아프리카펭귄' }, { en: 'Adelie penguins', ko: '아델리펭귄' }
                ],
                answer: 0, art: 'penguin',
                fact: {
                    en: 'Emperor penguins grow up to 1.2 metres tall - taller than a lot of kids!',
                    ko: '황제펭귄은 키가 1.2미터까지 자라요. 어린이보다 큰 경우도 많아요!'
                }
            },
            {
                q: { en: 'Which of these animals is the fastest land animal in the world?', ko: '세계에서 가장 빠른 육지 동물은?' },
                options: [
                    { en: 'Cheetah', ko: '치타' }, { en: 'Ostrich', ko: '타조' },
                    { en: 'Tiger', ko: '호랑이' }, { en: 'Lion', ko: '사자' }
                ],
                answer: 0, art: 'cheetah',
                fact: {
                    en: 'Cheetahs hit 120 km/h, but they can only keep it up for about 30 seconds.',
                    ko: '치타는 시속 120킬로미터로 달리지만 30초 정도밖에 버티지 못해요.'
                }
            },
            {
                q: { en: 'Which of these animals can be found in the wild in India?', ko: '다음 중 인도의 야생에서 볼 수 있는 동물은?' },
                options: [
                    { en: 'Tiger', ko: '호랑이' }, { en: 'Polar bear', ko: '북극곰' },
                    { en: 'Platypus', ko: '오리너구리' }, { en: 'Cheetah', ko: '치타' }
                ],
                answer: 0, art: 'tiger',
                fact: {
                    en: 'About 70% of all the wild tigers in the world live in India.',
                    ko: '전 세계 야생 호랑이의 약 70%가 인도에 살고 있어요.'
                }
            },
            {
                q: { en: 'Which of these animals has black skin?', ko: '다음 중 피부가 검은 동물은?' },
                hint: { en: 'This is a bit of a trick question.', ko: '조금 함정이 있는 질문이에요.' },
                options: [
                    { en: 'Polar bears', ko: '북극곰' }, { en: 'Alligator', ko: '악어' },
                    { en: 'Jellyfish', ko: '해파리' }, { en: 'Lions', ko: '사자' }
                ],
                answer: 0, art: 'polarbear',
                fact: {
                    en: 'Polar bear fur is see-through, not white, and the skin underneath is black to soak up the sun.',
                    ko: '북극곰의 털은 하얀 게 아니라 투명해요. 그 아래 피부는 햇빛을 모으려고 까맣답니다.'
                }
            },
            {
                q: { en: 'Which of these animals holds hands while sleeping?', ko: '잘 때 손을 잡는 동물은?' },
                options: [
                    { en: 'Otters', ko: '수달' }, { en: 'Monkeys', ko: '원숭이' },
                    { en: 'Pandas', ko: '판다' }, { en: 'Badgers', ko: '오소리' }
                ],
                answer: 0, art: 'otter',
                fact: {
                    en: 'Sea otters hold paws while they sleep so they do not float away from each other.',
                    ko: '해달은 잠자는 동안 서로 떠내려가지 않으려고 손을 꼭 잡아요.'
                }
            },
            {
                q: { en: 'Which sea animals have individual names that they use for each other?', ko: '서로를 부르는 이름이 있는 바다 동물은?' },
                hint: { en: "They're also known for sleeping with one eye open!", ko: '한쪽 눈을 뜨고 자는 걸로도 유명해요!' },
                options: [
                    { en: 'Dolphins', ko: '돌고래' }, { en: 'Whales', ko: '고래' },
                    { en: 'Turtles', ko: '거북' }, { en: 'Jellyfish', ko: '해파리' }
                ],
                answer: 0, art: 'dolphin',
                fact: {
                    en: 'Every dolphin has its own signature whistle, and the others use it like a name.',
                    ko: '돌고래마다 자기만의 휘파람 소리가 있고, 친구들은 그걸 이름처럼 불러요.'
                }
            },
            {
                q: { en: 'Which of these animals does not have teeth?', ko: '다음 중 이빨이 없는 동물은?' },
                hint: { en: "They've also been on Earth for over 200 million years.", ko: '2억 년 넘게 지구에 살고 있어요.' },
                options: [
                    { en: 'Turtles', ko: '거북' }, { en: 'Snails', ko: '달팽이' },
                    { en: 'Beavers', ko: '비버' }, { en: 'Narwhals', ko: '일각고래' }
                ],
                answer: 0, art: 'turtle',
                fact: {
                    en: 'Turtles use a sharp beak instead of teeth, and they are older than the dinosaurs!',
                    ko: '거북은 이빨 대신 날카로운 부리를 써요. 공룡보다도 먼저 지구에 있었답니다!'
                }
            },
            {
                q: { en: 'Which land animal can hold their breath longer than dolphins?', ko: '돌고래보다 숨을 오래 참을 수 있는 육지 동물은?' },
                hint: { en: "They're also faster in water than on land!", ko: '땅에서보다 물에서 더 빨라요!' },
                options: [
                    { en: 'Sloth', ko: '나무늘보' }, { en: 'Elephant', ko: '코끼리' },
                    { en: 'Badger', ko: '오소리' }, { en: 'Lemur', ko: '여우원숭이' }
                ],
                answer: 0, art: 'sloth',
                fact: {
                    en: 'A sloth can hold its breath for 40 minutes. A dolphin only manages about 10!',
                    ko: '나무늘보는 40분이나 숨을 참을 수 있어요. 돌고래는 10분 정도랍니다!'
                }
            },
            {
                q: { en: 'Which of these insects can recognize human faces?', ko: '사람 얼굴을 알아볼 수 있는 곤충은?' },
                hint: { en: "They're also able to solve puzzles!", ko: '퍼즐도 풀 수 있어요!' },
                options: [
                    { en: 'Bees', ko: '꿀벌' }, { en: 'Beetles', ko: '딱정벌레' },
                    { en: 'Ladybugs', ko: '무당벌레' }, { en: 'Ants', ko: '개미' }
                ],
                answer: 0, art: 'bee',
                fact: {
                    en: 'Bees can learn and remember human faces, and they can work out simple puzzles too.',
                    ko: '꿀벌은 사람 얼굴을 기억할 수 있고, 간단한 퍼즐도 풀 수 있어요.'
                }
            }
        ],

        /* what you get told at the end, depending on your score */
        ranks: [
            {
                min: 12, art: 'elephant',
                name: { en: 'Animal Genius!', ko: '동물 천재!' },
                desc: { en: 'A perfect score! You know the animal kingdom inside out.', ko: '만점이에요! 동물 왕국을 완벽하게 알고 있네요.' },
                bg: 'linear-gradient(135deg, #ffd54a, #ffb347)', color: '#c98a1e'
            },
            {
                min: 9, art: 'dolphin',
                name: { en: 'Animal Expert!', ko: '동물 박사!' },
                desc: { en: 'Brilliant work! You really know your animals.', ko: '훌륭해요! 동물에 대해 정말 잘 알고 있네요.' },
                bg: 'linear-gradient(135deg, #bfe3fa, #9fc3dd)', color: '#4f7b9c'
            },
            {
                min: 6, art: 'otter',
                name: { en: 'Animal Explorer!', ko: '동물 탐험가!' },
                desc: { en: 'Nice going! You know plenty, and there is still more to discover.', ko: '잘했어요! 많이 알고 있고, 알아갈 것도 아직 많아요.' },
                bg: 'linear-gradient(135deg, #c9f0c9, #9ccf86)', color: '#5e8a4a'
            },
            {
                min: 0, art: 'turtle',
                name: { en: 'Animal Friend!', ko: '동물 친구!' },
                desc: { en: 'Good try! Every animal fact you just read is one you now know.', ko: '잘 도전했어요! 방금 읽은 동물 이야기는 이제 전부 내 지식이에요.' },
                bg: 'linear-gradient(135deg, #f8c7d5, #e9a8d4)', color: '#b86aa0'
            }
        ]
    });
})();
