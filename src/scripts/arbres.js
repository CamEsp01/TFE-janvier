'use strict';

// Burger Menu

const burger = document.getElementById('burger');
const menu = document.getElementById('menuList');

if (burger && menu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        menu.classList.toggle('active');
        document.body.classList.toggle("menu-open");
    });
}

// DATA

const loveBtns = document.querySelectorAll('#filter-love, #filter-love-menu');
const familyBtns = document.querySelectorAll('#filter-family, #filter-family-menu');
const overlay = document.getElementById('fadeOverlay');

const allCharacters = {
    love: [
        { id: '1', name: 'Elena Gilbert', x: 400, y: 200, img: 'elena.webp', w: 100, h: 120 },
        { id: '2', name: 'Matt Donovan', x: 200, y: 200, img: 'matt.webp', w: 100, h: 120 },
        { id: '3', name: 'Damon Salvatore', x: 600, y: 200, img: 'damon.webp', w: 100, h: 120 },
        { id: '4', name: 'Stefan Salvatore', x: 400, y: 0, img: 'stefan.webp', w: 100, h: 120 },
        { id: '5', name: 'Caroline Forbes', x: 800, y: 800, img: 'caroline.webp', w: 100, h: 120 },
        { id: '6', name: 'Matt Donovan', x: 600, y: 800, img: 'matt.webp', w: 100, h: 120 },
        { id: '7', name: 'Tyler Lockwood', x: 800, y: 600, img: 'tyler.webp', w: 100, h: 120 },
        { id: '8', name: 'Stefan Salvatore', x: 800, y: 1000, img: 'stefan.webp', w: 100, h: 120 },
        { id: '9', name: 'Klaus Mikaelson', x: 1000, y: 800, img: 'klaus.webp', w: 100, h: 120 },
        { id: '10', name: 'Katherine Pierce', x: 300, y: 1400, img: 'katherine2.webp', w: 100, h: 120 },
        { id: '11', name: 'Stefan Salvatore', x: 100, y: 1400, img: 'stefan.webp', w: 100, h: 120 },
        { id: '12', name: 'Damon Salvatore', x: 300, y: 1200, img: 'damon.webp', w: 100, h: 120 },
        { id: '13', name: 'Mason Lockwood', x: 500, y: 1400, img: 'mason2.webp', w: 100, h: 120 },
        { id: '14', name: 'Alaric Saltzman', x: 0, y: 700, img: 'alaric.webp', w: 100, h: 120 },
        { id: '15', name: 'Jenna Sommers', x: -200, y: 700, img: 'jenna2.webp', w: 100, h: 120 },
        { id: '16', name: 'Jo Parker', x: 200, y: 700, img: 'jo2.webp', w: 100, h: 120 },
        { id: '17', name: 'Bonnie Bennett', x: 1300, y: 300, img: 'bonnie.webp', w: 100, h: 120 },
        { id: '18', name: 'Jeremy Gilbert', x: 1100, y: 300, img: 'jeremy.webp', w: 100, h: 120 },
        { id: '19', name: 'Enzo St John', x: 1500, y: 300, img: 'enzo.webp', w: 100, h: 120 },
        { id: '20', name: 'Stefan Salvatore', x: 1600, y: 800, img: 'stefan.webp', w: 100, h: 120 },
        { id: '21', name: 'Katherine Pierce', x: 1400, y: 800, img: 'katherine2.webp', w: 100, h: 120 },
        { id: '22', name: 'Elena Gilbert', x: 1600, y: 600, img: 'elena.webp', w: 100, h: 120 },
        { id: '23', name: 'Caroline Forbes', x: 1800, y: 800, img: 'caroline.webp', w: 100, h: 120 },
        { id: '24', name: 'Matt Donovan', x: 1400, y: 1400, img: 'matt.webp', w: 100, h: 120 },
        { id: '25', name: 'Elena Gilbert', x: 1200, y: 1400, img: 'elena.webp', w: 100, h: 120 },
        { id: '26', name: 'Caroline Forbes', x: 1400, y: 1200, img: 'caroline.webp', w: 100, h: 120 },
        { id: '27', name: 'Rebekah Mikaelson', x: 1600, y: 1400, img: 'rebecca.webp', w: 100, h: 120 },
        { id: '28', name: 'Vicky Donovan', x: -300, y: 1100, img: 'vicky.webp', w: 100, h: 120 },
        { id: '29', name: 'Tyler Lockwood', x: -500, y: 1100, img: 'tyler.webp', w: 100, h: 120 },
        { id: '30', name: 'Jeremy Gilbert', x: -100, y: 1100, img: 'jeremy.webp', w: 100, h: 120 }
    ],
    family: [
        { id: '1', name: 'Lily Salvatore', x: 300, y: 100, img: 'lily.webp', w: 100, h: 120 },
        { id: '2', name: 'Giuseppe Salvatore', x: 500, y: 100, img: 'giuseppe2.webp', w: 100, h: 120 },
        { id: '3', name: 'Stefan Salvatore', x: 300, y: 300, img: 'stefan.webp', w: 100, h: 120 },
        { id: '4', name: 'Damon Salvatore', x: 500, y: 300, img: 'damon.webp', w: 100, h: 120 },
        { id: '5', name: 'Bill Forbes', x: 800, y: 500, img: 'bill2.webp', w: 100, h: 120 },
        { id: '6', name: 'Liz Forbes', x: 1000, y: 500, img: 'liz.webp', w: 100, h: 120 },
        { id: '7', name: 'Caroline Forbes', x: 900, y: 700, img: 'caroline.webp', w: 100, h: 120 },
        { id: '8', name: 'John Gilbert', x: -400, y: 800, img: 'john.webp', gender: 'male', w: 100, h: 120 },
        { id: '9', name: 'Isobel Flemming', x: -200, y: 800, img: 'isobel2.webp', gender: 'female', w: 100, h: 120 },
        { id: '10', name: 'Elena Gilbert', x: -300, y: 1000, img: 'elena.webp', w: 100, h: 120 },
        { id: '11', name: 'Peter Maxwell', x: 1300, y: 1100, img: 'peter.webp', w: 100, h: 120 },
        { id: '12', name: 'Kelly Donovan', x: 1500, y: 1100, img: 'kelly.webp', w: 100, h: 120 },
        { id: '13', name: 'Matt Donovan', x: 1300, y: 1300, img: 'matt.webp', w: 100, h: 120 },
        { id: '14', name: 'Vicky Donovan', x: 1500, y: 1300, img: 'vicky.webp', w: 100, h: 120 },
        { id: '15', name: 'Abby Bennett', x: 400, y: 900, img: 'abby2.webp', w: 100, h: 120 },
        { id: '16', name: 'Inconnu', x: 600, y: 900, img: 'croix.webp', w: 100, h: 120, clickable: false },
        { id: '17', name: 'Bonnie Bennett', x: 500, y: 1100, img: 'bonnie.webp', w: 100, h: 120 },
        { id: '18', name: 'Carole Lockwood', x: 1300, y: 100, img: 'carole2.webp', w: 100, h: 120 },
        { id: '19', name: 'Richard Lockwood', x: 1500, y: 100, img: 'richard.webp', gender: 'male', w: 100, h: 120 },
        { id: '20', name: 'Tyler Lockwood', x: 1400, y: 300, img: 'tyler.webp', w: 100, h: 120 },
        { id: '21', name: 'Esther Mikaelson', x: -400, y: 100, img: 'esther2.webp', w: 100, h: 120 },
        { id: '22', name: 'Mikael Mikaelson', x: -200, y: 100, img: 'mikael2.webp', w: 100, h: 120 },
        { id: '23', name: 'Klaus Mikaelson', x: -400, y: 300, img: 'klaus.webp', w: 100, h: 120 },
        { id: '24', name: 'Rebekah Mikaelson', x: -200, y: 300, img: 'rebecca.webp', w: 100, h: 120 },
        { id: '25', name: 'Miranda Gilbert', x: 1500, y: 600, img: 'miranda2.webp', gender: 'female', w: 100, h: 120 },
        { id: '26', name: 'Grayson Gilbert', x: 1700, y: 600, img: 'grayson.webp', w: 100, h: 120 },
        { id: '27', name: 'Jeremy Gilbert', x: 1600, y: 800, img: 'jeremy.webp', w: 100, h: 120 },
        { id: '28', name: 'Mason Lockwood', x: 1700, y: 100, img: 'mason2.webp', gender: 'male', w: 100, h: 120 },
        { id: '29', name: 'Jenna Sommers', x: 1300, y: 600, img: 'jenna2.webp', gender: 'female', w: 100, h: 120 },
        { id: '30', name: 'Grayson Gilbert', x: -600, y: 800, img: 'grayson.webp', gender: 'male', w: 100, h: 120 }
    ]
};

const relations = {
    love: [
        { from: '1', to: '3', order: 3 },
        { from: '1', to: '4', order: 2 },
        { from: '1', to: '2', order: 1 },
        { from: '5', to: '6', order: 1 },
        { from: '5', to: '7', order: 2 },
        { from: '5', to: '8', order: 4 },
        { from: '5', to: '9', order: 3 },
        { from: '10', to: '11', order: 1 },
        { from: '10', to: '12', order: 2 },
        { from: '10', to: '13', order: 3 },
        { from: '14', to: '15', order: 1 },
        { from: '14', to: '16', order: 2 },
        { from: '17', to: '18', order: 1 },
        { from: '17', to: '19', order: 2 },
        { from: '20', to: '21', order: 1 },
        { from: '20', to: '22', order: 2 },
        { from: '20', to: '23', order: 3 },
        { from: '24', to: '25', order: 1 },
        { from: '24', to: '26', order: 2 },
        { from: '24', to: '27', order: 3 },
        { from: '28', to: '29', order: 1 },
        { from: '28', to: '30', order: 2 }
    ],
    family: [
        { type: 'parentsToChildren', parents: ['1', '2'], children: ['3', '4'] },
        { type: 'parentsToChildren', parents: ['5', '6'], children: ['7'] },
        { type: 'parentsToChildren', parents: ['8', '9'], children: ['10'] },
        { type: 'parentsToChildren', parents: ['11', '12'], children: ['13', '14'] },
        { type: 'parentsToChildren', parents: ['15', '16'], children: ['17'] },
        { type: 'parentsToChildren', parents: ['18', '19'], children: ['20'] },
        { type: 'parentsToChildren', parents: ['21', '22'], children: ['23', '24'] },
        { type: 'parentsToChildren', parents: ['25', '26'], children: ['27'] },
        { type: 'siblings', siblings: ['19', '28'] },
        { type: 'siblings', siblings: ['25', '29'] },
        { type: 'siblings', siblings: ['8', '30'] }
    ]
};

const characterDetails = {
    "Elena Gilbert": {
        title: "Elena Gilbert",
        bios: {
            1: [
                "Elena Gilbert est une adolescente qui vient de perdre ses parents dans un accident de voiture. Elle sort avec le sportif Matt Donovan, mais après ce bouleversement, elle décide de remettre les choses à zéro. Elle rencontre alors un homme nommé Stefan Salvatore, sans savoir qu’il est un vampire. Après avoir découvert la vérité, toute sa vie va changer. Elle apprend également qu’il existe une femme âgée de plus de 100 ans qui lui ressemble trait pour trait : Katherine Pierce."],
            2: [
                "Elena fait la rencontre de Katherine Pierce, et son couple avec Stefan est mis à rude épreuve à cause de son passé avec elle. Elle apprend également que son sang est très important pour un hybride immortel nommé Klaus, qui la recherche afin de l’utiliser pour créer de nouveaux hybrides."],
            3: [
                "Klaus finit par la retrouver pour utiliser son sang, mais grâce à la protection de Stefan et de Damon, Elena parvient à rester en vie. Cependant, Stefan part avec Klaus pour sauver la vie de son frère. Pendant son absence, Elena se rapproche énormément de Damon. À la fin de la saison, Elena a un accident de voiture sur le même pont où ses parents sont morts, mais cette fois-ci, elle ne s’en sort pas. Heureusement, elle avait du sang de vampire dans son organisme."],
            4: [
                "Elena se réveille et réalise qu’elle est devenue un vampire. Cette transformation est très difficile à accepter, et sa relation avec Stefan ne résiste pas, car Elena a été sauvée par le sang de Damon. Elle développe alors un lien d’asservissement envers lui et tombe amoureuse de Damon. Elle cherche un remède contre le vampirisme, mais finit par abandonner et vivre pleinement sa relation avec lui."],
            5: [
                "Elena part à l’université avec Caroline et Bonnie. Sa relation avec Damon connaît des hauts et des bas, et pour compliquer les choses, Katherine prend possession de son corps en se faisant passer pour elle. Malheureusement, Damon et Bonnie meurent — du moins, c’est ce que tout le monde croit — et Elena est dévastée par cet événement."],
            6: [
                "Incapable de faire face à la mort de Damon, Elena décide d’effacer tous ses souvenirs de lui pour ne plus souffrir. Damon revient finalement de la prison où il était enfermé, et Elena retrouve ses souvenirs. Cependant, un sort est lancé sur elle, la plongeant dans un profond sommeil tant que Bonnie est en vie."],
            8: [
                "L’homme qui avait lancé le sort sur Elena meurt, et Elena se réveille enfin. Elle retrouve Damon, mais reste profondément marquée par la mort de Stefan. Finalement, Elena redevient humaine et vit sa vie aux côtés de Damon."]
        },
        seasons: {
            1: "assets/images/elenas1-2.webp",
            2: "assets/images/elenas2.webp",
            3: "assets/images/elenas3.webp",
            4: "assets/images/elenas4.webp",
            5: "assets/images/elenas5.webp",
            6: "assets/images/elenas6.webp",
            8: "assets/images/elenas8.webp"
        },
        defaultSeason: 1,
        alt: "Elena Gilbert",
        relations: {
            family: ["Jeremy Gilbert", "Miranda Gilbert", "Grayson Gilbert", "John Gilbert", "Isobel Flemming", "Jenna Sommers"],
            love: ["Matt Donovan", "Stefan Salvatore", "Damon Salvatore",]
        }
    },
    "Damon Salvatore": {
        title: "Damon Salvatore",
        bios: {
            1: [
                "Damon Salvatore est un vampire rempli de rancœur qui revient à Mystic Falls pour retrouver son grand amour, Katherine Pierce. Il apprend cependant plus tard que Katherine n’est pas là où elle était censée être et qu’il s’est fait mener en bateau. Peu à peu, il commence à développer des sentiments pour la petite amie de son frère."],
            2: [
                "Lorsque Katherine revient, Damon refuse de se laisser manipuler à nouveau. Il passe son temps à protéger Elena, mais se fait malheureusement mordre par un loup-garou, dont la morsure est mortelle pour les vampires. La seule façon de survivre est alors de boire le sang de Klaus."],
            3: [
                "Grâce au sacrifice de Stefan, Damon survit. Il tente ensuite de retrouver son frère, parti avec Klaus, mais Stefan ne souhaite pas être retrouvé. Au fil du temps, Elena et Damon se rapprochent de plus en plus, jusqu’à s’embrasser."],
            4: [
                "Elena, devenue vampire grâce au sang de Damon, est liée à lui par un lien d’asservissement. Damon, fou amoureux, refuse d’admettre qu’elle ne l’aime peut-être pas réellement. Il l’aide à chercher un remède pour redevenir humaine et, finalement, Elena et Damon tombent véritablement amoureux l’un de l’autre."],
            5: [
                "Damon et Elena vivent une relation heureuse, mais un événement tragique vient frapper le couple, Damon et Bonnie se retrouvent bloqués de l’Autre Côté, et tout le monde les croit morts."],
            6: [
                "Enfermés dans la prison de Kai Parker, Bonnie et Damon renforcent leur amitié. Damon parvient à s’échapper, laissant Bonnie seule. Lorsqu’il revient, il découvre qu’Elena a fait effacer tous ses souvenirs de lui. Le choc est immense, et au moment où elle retrouve enfin la mémoire, Elena est plongée dans un profond sommeil."],
            7: [
                "Damon n’arrive pas à se remettre de la perte d’Elena. Sa mère, Lily, revient avec les Hérétiques, qui sèment le chaos dans la ville. Une chasseuse arrive également à Mystic Falls pour tenter de tuer tous les vampires, et Damon se bat aux côtés des autres pour l’arrêter."],
            8: [
                "Damon se retrouve ensuite avec Enzo sous l’influence de Sybil, une sirène dangereuse, et perd temporairement son humanité. Il finit par se battre une dernière fois pour sauver la ville avec ses amis, mais perd son frère Stefan, qui se sacrifie pour eux. Damon retrouve finalement Elena, et ensemble ils prennent le remède pour redevenir humains."]
        },
        seasons: {
            1: "assets/images/damons1.webp",
            2: "assets/images/damons2.webp",
            3: "assets/images/damons3.webp",
            4: "assets/images/damons4.webp",
            5: "assets/images/damons5.webp",
            6: "assets/images/damons6.webp",
            7: "assets/images/damons7.webp",
            8: "assets/images/damons8.webp"
        },
        defaultSeason: 1,
        alt: "Damon Salvatore",
        relations: {
            family: ["Stefan Salvatore", "Lily Salvatore", "Giuseppe Salvatore"],
            love: ["Katherine Pierce", "Caroline Forbes", "Rebekah Mikaelson", "Elena Gilbert"]
        }
    },
    "Stefan Salvatore": {
        title: "Stefan Salvatore",
        bios: {
            1: [
                "Stefan revient à Mystic Falls et rencontre Elena, le sosie de son ancien amour, Katherine. Ils tombent amoureux, mais Elena ignore qu’il est un vampire âgé de plus de 100 ans. Avec le retour de son frère Damon, les choses se compliquent, et Stefan passe son temps à essayer de protéger Elena."],
            2: [
                "Stefan doit faire face au retour de Katherine, qui complique encore davantage sa relation avec Elena. Puis Klaus, l’un des Originels, revient à Mystic Falls à la recherche d’Elena. Stefan fait tout pour la protéger, jusqu’au jour où Damon se fait mordre par un loup-garou. Pour sauver son frère, Stefan se sacrifie en acceptant de partir avec Klaus, laissant Elena seule avec Damon."],
            3: [
                "Stefan se retrouve alors en fuite avec Klaus. À eux deux, ils commettent de nombreux meurtres. Stefan éteint son humanité et perd le contrôle. Elena tente de le ramener à la raison, sans succès, ce qui rapproche beaucoup Elena et Damon."],
            4: [
                "Elena devient un vampire et Stefan se remet avec elle. Il essaie de l’aider à surmonter cette transformation, mais Elena est liée à Damon par un lien d’asservissement et s’éloigne peu à peu de Stefan. Il a du mal à accepter cette situation, mais continue malgré tout à aider Elena dans sa quête du remède."],
            5: [
                "Stefan est ensuite enfermé dans un coffre plongé dans l’eau par Silas, son double et puissant sorcier. Après en être sorti, il perd la mémoire, et Elena l’aide à retrouver ses souvenirs."],
            6: [
                "Après la perte de Damon, Stefan décide de quitter Mystic Falls afin de refaire sa vie loin de tous ses problèmes. Sauf que Caroline et Enzo viennent le chercher. Plus tard, Damon revient de l’Autre Côté, et les deux frères mettent tout en œuvre pour vaincre Kai Parker, une tâche qui s’avère plus compliquée que prévu."],
            7: [
                "La mère de Stefan revient ensuite avec les Hérétiques, qui sèment le chaos. Stefan et les autres tentent de les arrêter, mais doivent également faire face à une chasseuse de vampires déterminée à les tuer. À travers toutes ces épreuves, Stefan et Caroline se rapprochent énormément."],
            8: [
                "Stefan est forcé de servir Cade et le diable. Il commet des crimes atroces dont la mort de Enzo. Par après, Stefan se sent tellement coupable et à la fin il se sacrifie pour sauver la ville de mystic falls et laisser une chance à son frère Damon de vivre."]
        },
        seasons: {
            1: "assets/images/stefans1.webp",
            2: "assets/images/stefans2.webp",
            3: "assets/images/stefans3.webp",
            4: "assets/images/stefans4-2.webp",
            5: "assets/images/stefans5.webp",
            6: "assets/images/stefans6.webp",
            7: "assets/images/stefans7.webp",
            8: "assets/images/stefans8.webp"
        },
        defaultSeason: 1,
        alt: "Stefan Salvatore",
        relations: {
            family: ["Damon Salvatore", "Lily Salvatore", "Giuseppe Salvatore"],
            love: ["Katherine Pierce", "Rebekah Mikaelson", "Elena Gilbert", "Caroline Forbes"]
        }
    },
    "Caroline Forbes": {
        title: "Caroline Forbes",
        bios: {
            1: [
                "Caroline est l’une des meilleures amies d’Elena. Elle ne connaît rien au monde surnaturel qui l’entoure. Elle sort avec Damon, qui la manipule afin de boire son sang. Elle finit par s’en détacher et se rapproche de Matt, l’ex-petit ami d’Elena."],
            2: [
                "Katherine revient en ville et décide de tuer Caroline. Comme Caroline avait du sang de vampire dans son organisme, elle se transforme alors en vampire. Elle a du mal à comprendre ce qui lui arrive, mais heureusement Stefan et Damon sont là pour l’aider à gérer sa transition. Elle se rapproche beaucoup de Tyler, qui vient d’apprendre qu’il possède le gène du loup-garou."],
            3: [
                "Caroline entame une relation avec Tyler, qui devient ensuite un hybride de Klaus. Elle a du mal à accepter la nouvelle nature de Tyler et doit également faire face au fait que Klaus développe des sentiments pour elle."],
            4: [
                "Caroline aide Elena dans sa transition en tant que vampire. Tyler s’éloigne afin de tenter de se libérer de l’asservissement de Klaus, et Caroline se sent seule. Elle essaie de rabibocher Stefan et Elena, mais sans succès."],
            5: [
                "Caroline part à l’université avec Bonnie et Elena. Elle se rapproche dangereusement de Klaus, alors même qu’il a tué la mère de Tyler, son ex-petit ami. Lorsque Tyler l’apprend, il en veut terriblement à Caroline."],
            6: [
                "Caroline traverse ensuite un événement tragique : la mort de sa mère, qui l’affecte profondément. Pour ne plus ressentir la douleur, elle décide d’éteindre son humanité. Ses amis tentent de l’aider à revenir à la raison, mais elle entraîne Stefan dans cette spirale."],
            7: [
                "Les Hérétiques arrivent ensuite en ville et sèment le chaos. Caroline tente de les combattre, mais cela s’avère plus compliqué que prévu. Plus tard, elle apprend qu’elle est enceinte, mais pas de ses propres enfants, un sort a été lancé sur elle, transférant en elle les enfants que Jo attendait avec Alaric avant sa mort."],
            8: [
                "Caroline reste à Mystic Falls et élève les enfants de Jo et d’Alaric, qui se révèlent être des jumelles siphonneuses. Elle finit par épouser Stefan, mais leur mariage est de courte durée, car Stefan se sacrifie pour sauver la ville, laissant Caroline dévastée."]
        },
        seasons: {
            1: "assets/images/carolines1-2.webp",
            2: "assets/images/carolines2.webp",
            3: "assets/images/carolines3.webp",
            4: "assets/images/carolines4.webp",
            5: "assets/images/carolines5.webp",
            6: "assets/images/carolines6-2.webp",
            7: "assets/images/carolines7-2.webp",
            8: "assets/images/carolines8-2.webp"
        },
        defaultSeason: 1,
        alt: "Caroline Forbes",
        relations: {
            family: ["Liz Forbes", "Bill Forbes"],
            love: ["Damon Salvatore", "Matt Donovan", "Tyler Lockwood", "Klaus Mikaelson", "Stefan Salvatore"]
        }
    },
    "Bonnie Bennett": {
        title: "Bonnie Bennett",
        bios: {
            1: [
                "Peu à peu, Bonnie se rend compte qu’elle a des pouvoirs. Elle a du mal à gérer cette découverte, mais apprend par la suite qu’elle descend d’une lignée de sorcières puissantes. Grâce à sa magie, elle aide ses amis à faire face aux dangers de Mystic Falls."],
            2: [
                "Bonnie utilise de plus en plus ses pouvoirs. Avec l’aide de sa grand-mère, elle se bat contre Klaus. Malheureusement, ces combats demandent trop d’énergie à sa grand-mère, qui finit par mourir. Bonnie est dévastée par cette perte, mais elle continue malgré tout à protéger ses amis."],
            3: [
                "Bonnie est en couple avec Jeremy, mais leur relation traverse une période compliquée, car Jeremy voit les fantômes de ses ex. Cette situation est difficile à vivre pour Bonnie, qui finit par le quitter afin de se concentrer sur la protection de ses proches."],
            4: [
                "Bonnie se rapproche ensuite d’un professeur pour ressusciter Jeremy grâce à un rituel utilisant le sang de douze chasseurs de vampires. Pour cela, elle doit recourir à la magie noire, ce qui entraîne un sort liant Elena et Bonnie : si l’une meurt, l’autre meurt également."],
            5: [
                "Bonnie sacrifie sa vie pour sauver Jeremy, mais devient alors l’Ancre de l’Autre Côté, ce qui l’oblige à ressentir le passage des morts. Elle finit par se retrouver définitivement coincée de l’Autre Côté avec Damon."],
            6: [
                "Bonnie se retrouve ensuite coincée dans un monde-prison avec Damon, où ils font la connaissance de Kai Parker, un homme extrêmement dangereux pour qui cette prison a été créée. Damon parvient à s’échapper, laissant Bonnie seule. Elle finit elle aussi par sortir, mais reste liée à un sort : tant qu’elle est en vie, Elena demeure plongée dans un profond sommeil."],
            7: [
                "Depuis la perte d’Elena, Bonnie est aux côtés de Damon pour l’aider à surmonter cette épreuve. Elle se rend compte que Damon a hésité à la sauver, car sa mort aurait permis à Elena de se réveiller. Malgré cela, leur lien se renforce, et Bonnie entame une relation avec Enzo."],
            8: [
                "Enzo tombe ensuite sous l’emprise des Sirènes et du diable. Bonnie tente désespérément de le sauver, mais lorsqu’Enzo parvient enfin à se libérer, Stefan, à son tour sous emprise, le tue. Cet événement anéantit Bonnie. Malgré tout, elle parvient à sauver la ville d’une explosion grâce à ses pouvoirs."]
        },
        seasons: {
            1: "assets/images/bonnies1-2.webp",
            2: "assets/images/bonnies2-2.webp",
            3: "assets/images/bonnies3-2.webp",
            4: "assets/images/bonnies4.webp",
            5: "assets/images/bonnies5.webp",
            6: "assets/images/bonnies6-2.webp",
            7: "assets/images/bonnies7.webp",
            8: "assets/images/bonnies8.webp"
        },
        defaultSeason: 1,
        alt: "Bonnie Bennett",
        relations: {
            family: ["Abby Bennett"],
            love: ["Jeremy Gilbert", "Enzo St John"]
        }
    },
    "Jeremy Gilbert": {
        title: "Jeremy Gilbert",
        bios: {
            1: [
                "Jeremy est le frère d’Elena. Il est en deuil après la mort de ses parents dans un accident de voiture. Il se réfugie dans la drogue et cherche du réconfort auprès de Vicky Donovan, qui meurt par la suite, tuée par Stefan. Jeremy ne connaît alors rien au monde surnaturel qui l’entoure."],
            2: [
                "Jeremy possède une bague transmise dans sa famille depuis très longtemps, qui lui permet de revenir à la vie s’il meurt de manière surnaturelle. Il développe une relation amoureuse avec Bonnie."],
            3: [
                "Jeremy est hanté par les fantômes de ses ex-petites amies, Vicky et Anna. Alors qu’il est en couple avec Bonnie, il entame une relation avec Anna, pourtant morte. Après plusieurs événements mettant sa vie en danger, Elena décide de l’envoyer vivre ailleurs pour le protéger."],
            4: [
                "Jeremy revient plus tard et devient un chasseur de vampires. Il a du mal à se contrôler en présence de vampires, y compris sa sœur Elena, car il ressent une envie irrépressible de les tuer. Jeremy finit par mourir, mais grâce à Bonnie, il revient à la vie."],
            5: [
                "Bonnie se retrouve de l’Autre Côté, mais Jeremy est le seul à être au courant de sa situation, car son statut de chasseur lui permet de la voir malgré sa mort. Il aide ensuite ses amis à combattre les Voyageurs et Silas."],
            6: [
                "Pour Jeremy et les autres, Bonnie et Damon sont morts, mais Jeremy a beaucoup de mal à accepter la mort de Bonnie. Il décide alors de s’entraîner avec Alaric pour devenir un chasseur hors pair et choisit finalement de quitter la ville pour de bon."]
        },
        seasons: {
            1: "assets/images/jeremys1.webp",
            2: "assets/images/jeremys2.webp",
            3: "assets/images/jeremys3.webp",
            4: "assets/images/jeremys4.webp",
            5: "assets/images/jeremys5.webp",
            6: "assets/images/jeremys6.webp"
        },
        defaultSeason: 1,
        alt: "Jeremy Gilbert",
        relations: {
            family: ["Elena Gilbert", "Miranda Gilbert", "Grayson Gilbert", "Jenna Sommers"],
            love: ["Bonnie Bennett"]
        }
    },
    "Tyler Lockwood": {
        title: "Tyler Lockwood",
        bios: {
            1: [
                "Tyler est en couple avec Vicky Donovan. C’est un sportif au tempérament colérique qui ne connaît rien au monde surnaturel qui l’entoure. Cependant, il ignore encore qu’il porte en lui un gène particulier."],
            2: [
                "Après la mort de son père, Mason son oncle arrive en ville et c’est là que Tyler se rend compte qu’il à le gène du Loup-garou en lui. Mais pour en devenir un, il doit tuer quelqu'un sauf que Tyler ne veut pas de ça mais un jour par erreur il entraîne la mort de quelqu'un et devient un loup-garou, heureusement il peut compter sur l’aide de Caroline."],
            3: [
                "Tyler entame ensuite une relation avec Caroline, devenue vampire. Klaus arrive en ville afin de créer de nouveaux hybrides et, une fois qu’il a trouvé la solution, il transforme Tyler. Celui-ci devient alors un hybride, mais se retrouve asservi à Klaus, ce qui pose problème tout au long de la saison."],
            4: [
                "Tyler parvient finalement à se libérer de l’asservissement de Klaus et décide de quitter la ville pour aider d’autres hybrides créés par Klaus à se libérer à leur tour. Cependant, Klaus l’apprend et, pour se venger, il décide de tuer Carole, la mère de Tyler."],
            5: [
                "Tyler revient avec un esprit de vengeance contre Klaus qui à tué sa mère mais il apprend que Caroline, son ex, à couché avec Klaus et ça, il a du mal à pardonner à Caroline, il prend ça comme une trahison."],
            6: [
                "Tyler est à l’université, il fait la rencontre de Liv, une sorcière, qui malheureusement est tuée. Il doit toujours faire face à la malédiction du loup-garou et décide de quitter la ville."]
        },
        seasons: {
            1: "assets/images/tylers1-2.webp",
            2: "assets/images/tylers2-2.webp",
            3: "assets/images/tylers3-2.webp",
            4: "assets/images/tylers4-2.webp",
            5: "assets/images/tylers5.webp",
            6: "assets/images/tylers6.webp"
        },
        defaultSeason: 1,
        alt: "Tyler Lockwood",
        relations: {
            family: ["Carole Lockwood", "Richard Lockwood", "Mason Lockwood"],
            love: ["Caroline Forbes"]
        }
    },
    "Matt Donovan": {
        title: "Matt Donovan",
        bios: {
            1: [
                "Matt est l’ex-petit ami d’Elena. Il a du mal à se remettre de leur rupture. Il vit seul avec sa sœur, qui meurt malheureusement plus tard, tuée par Stefan, ce que Matt ignore puisqu’il ne connaît pas encore l’existence des vampires. Il entame ensuite une relation avec Caroline."],
            2: [
                "Sa relation avec Caroline bat de l’aile : Matt en a assez qu’elle lui cache des choses, mais Caroline souhaite le protéger en ne lui révélant pas l’existence des vampires. Plus tard, Matt découvre la vérité, ce qui est très difficile à accepter pour lui."],
            3: [
                "Matt tente alors de se suicider afin de pouvoir voir le fantôme de sa sœur, Vicky. Grâce à Bonnie, il y parvient et peut enfin lui parler. Plus tard, il a un accident de voiture avec Elena. Il survit grâce à Stefan, tandis qu’Elena meurt et devient un vampire."],
            4: [
                "Matt aide ensuite ses amis à combattre les chasseurs, notamment en aidant Jeremy à en devenir un. Il est tué par Damon afin d’aider Elena à retrouver son humanité, mais il est ressuscité grâce à la bague d’Alaric."],
            5: [
                "Matt revient à Mystic Falls et entame une relation avec Rebekah. Il est brièvement possédé par un Voyageur. Il découvre que Katherine a pris possession du corps d’Elena, mais est kidnappé par Nadia, la fille de Katherine, afin d’empêcher la révélation de la vérité."],
            6: [
                "Matt rejoint ensuite un groupe anti-vampires, lassé des morts causées par les êtres surnaturels dans la ville. Il devient policier pour tenter de protéger les habitants."],
            7: [
                "Il devient de plus en plus radical face aux vampires, il se bat toujours contre eux, ce qui entraîne souvent des conflits avec ses amis qui sont eux aussi des êtres surnaturels. Il veut juste protéger les humains."],
            8: [
                "Lorsque les Sirènes arrivent en ville, Matt découvre qu’une cloche magique capable de les tuer a été créée par l’un de ses ancêtres. Plus tard, sa sœur et sa mère réapparaissent, mais l’on apprend que sa mère est également morte. Elle revient animée par un désir de vengeance et cherche à semer le chaos dans la ville."]
        },
        seasons: {
            1: "assets/images/matts1-2.webp",
            2: "assets/images/matts2-2.webp",
            3: "assets/images/matts3-3.webp",
            4: "assets/images/matts4.webp",
            5: "assets/images/matts5-2.webp",
            6: "assets/images/matts6-2.webp",
            7: "assets/images/matts7.webp",
            8: "assets/images/matts8.webp"
        },
        defaultSeason: 1,
        alt: "Matt Donovan",
        relations: {
            family: ["Vicky Donovan", "Kelly Donovan", "Peter Maxwell"],
            love: ["Elena Gilbert", "Caroline Forbes", "Rebekah Mikaelson"]
        }
    },
    "Liz Forbes": {
        title: "Liz Forbes",
        bios: {
            1: [
                "Liz est la mère de Caroline. Elle est shérif de la ville. Elle est au courant de l’existence des vampires, mais essaie de le cacher aux habitants."],
            2: [
                "Elle découvre que sa fille est devenue un vampire. Elle ne sait pas comment réagir, car elle déteste les vampires, mais leur relation évolue positivement."],
            3: [
                "Elle travaille toujours en tant que shérif et essaie de protéger sa fille, qui est soumise à beaucoup de dangers puisqu’elle est un vampire."],
            4: [
                "Liz fait équipe avec Damon et les autres pour protéger la ville et éviter que les habitants découvrent leur existence."],
            5: [
                "Liz continue d’aider les autres, elle est également impliquée dans la lutte contre les Voyageurs."],
            6: [
                "Liz apprend qu’elle est atteinte d’une tumeur. Caroline a du mal à l’accepter et veut la transformer en vampire, mais Liz refuse et finit par mourir en paix."]
        },
        seasons: {
            1: "assets/images/lizs1.webp",
            2: "assets/images/lizs2.webp",
            3: "assets/images/lizs3.webp",
            4: "assets/images/lizs4.webp",
            5: "assets/images/lizs5.webp",
            6: "assets/images/lizs6.webp"
        },
        defaultSeason: 1,
        alt: "Liz Forbes",
        relations: {
            family: ["Bill Forbes", "Caroline Forbes"]
        }
    },
    "Katherine Pierce": {
        title: "Katherine Pierce",
        bios: {
            1: [
                "Katherine est présente à travers des flashbacks. Elle est tombée amoureuse des frères Salvatore en 1864 et les a transformés en vampires. D’après Damon, elle se trouvait bloquée dans une crypte, mais on se rend compte que ce n’est pas le cas et on ne sait pas où elle se trouve réellement."],
            2: [
                "Katherine fait un retour fracassant. Elle revient pour tenter de renouer avec Stefan et Damon, mais cela ne fonctionne pas. Elle cherche alors à se cacher de Klaus, qui est à sa poursuite."],
            3: [
                "Elle tente de survivre en manipulant Klaus. Elle manipule tout le monde afin d’arriver à ses fins, mais cela se retourne souvent contre elle."],
            4: [
                "Katherine est traquée par les chasseurs et par Silas. Elle parvient à trouver le remède contre le vampirisme et redevient finalement humaine, mais à ses risques et périls."],
            5: [
                "Après avoir pris le remède, elle commence à vieillir très rapidement et finit par en mourir. Cependant, elle a toujours un plan de secours, elle réussit à prendre possession du corps d’Elena. Mais lorsque les autres s’en rendent compte, elle finit par mourir."],
            8: [
                "Katherine revient une dernière fois des enfers, pour se venger elle veut détruire mystic falls mais son plan se retourne contre elle et Stefan se sacrifie en se suicidant et entraînant Katherine avec lui sous les flammes."]
        },
        seasons: {
            1: "assets/images/katherines1-2.webp",
            2: "assets/images/katherines2-2.webp",
            3: "assets/images/katherines3.webp",
            4: "assets/images/katherines4.webp",
            5: "assets/images/katherines5.webp",
            8: "assets/images/katherines8.webp"
        },
        defaultSeason: 1,
        alt: "Katherine Pierce",
        relations: {
            love: ["Stefan Salvatore", "Damon Salvatore", "Mason Lockwood"]
        }
    },
    "Alaric Saltzman": {
        title: "Alaric Saltzman",
        bios: {
            1: [
                "Alaric est le nouveau professeur. Il a l’air banal, mais en réalité il est au courant de l’existence des vampires. Il pensait que sa femme, Isobel, avait été tuée par Damon, mais en fait, celui-ci l’a simplement transformée en vampire à sa demande."],
            2: [
                "Isobel est de retour et Alaric est chamboulé. On apprend qu’en réalité Isobel est la véritable mère d’Elena. Alaric entame une relation avec Jenna, mais c’est compliqué car elle n’est pas au courant de l’existence des vampires. Il veut la protéger, donc ne lui dit rien, et elle se sent mise à l’écart."],
            3: [
                "Après la mort de Jenna, Alaric s’occupe d’Elena et de Jeremy, mais il ne se sent pas à sa place et décide donc de partir de chez eux. Plus tard, il est transformé en un vampire chasseur de vampires très dangereux, mais il finit par mourir."],
            4: [
                "Alaric est absent pendant une grande partie de la série, mais revient sous forme d’esprit lié à l’Autre Côté. Il aide Jeremy à s’entraîner en tant que chasseur."],
            5: [
                "Grâce à un sort de Bonnie, Alaric revient enfin à la vie. Il reprend l’enseignement et tente de mener une vie normale, mais reste toujours mêlé aux problèmes des êtres surnaturels."],
            6: [
                "Alaric rencontre Jo, c’est le coup de foudre. Ils décident de se marier et elle tombe enceinte, mais malheureusement, lors de leur mariage, Jo est tuée par son frère jumeau, Kai, venu se venger de sa famille."],
            7: [
                "Après la mort de Jo, Alaric est désemparé. Il veut la faire revenir à tout prix et trouve une solution, la pierre du Phénix. Cependant, il se rend compte que ce n’est pas Jo dans son corps, mais l’âme d’un ancien vampire mort. Il se rend donc à l’évidence : Jo ne reviendra pas."],
            8: [
                "On apprend que les enfants d’Alaric et de Jo ont été transférés dans le corps de Caroline. Alaric se consacre alors à la protection de ses enfants, qui sont des siphons. À la fin, il ouvre une école dédiée aux jeunes créatures surnaturelles."]
        },
        seasons: {
            1: "assets/images/alarics1.webp",
            2: "assets/images/alarics2.webp",
            3: "assets/images/alarics3.webp",
            4: "assets/images/alarics4.webp",
            5: "assets/images/alarics5.webp",
            6: "assets/images/alarics6.webp",
            7: "assets/images/alarics7.webp",
            8: "assets/images/alarics8.webp"
        },
        defaultSeason: 1,
        alt: "Alaric Saltzman",
        relations: {
            family: ["Jo Parker"],
            love: ["Isobel Flemming", "Jenna Sommers"]
        }
    },
    "Jo Parker": {
        title: "Jo Parker",
        bios: {
            6: [
                "Jo est médecin. Plus tard, on apprend qu’elle est une sorcière liée à la Congrégation des Gémeaux, sœur jumelle de Kai, qui a été enfermé dans une prison magique après avoir tenté de tuer toute sa famille. Elle rencontre Alaric et ils décident de se marier. Elle tombe enceinte, mais elle est malheureusement tuée par son frère jumeau lors du mariage."]
        },
        seasons: {
            6: "assets/images/jos6.webp"
        },
        defaultSeason: 6,
        alt: "Jo Parker",
        relations: {
            family: ["Alaric Saltzman"]
        }
    },
    "Jenna Sommers": {
        title: "Jenna Sommers",
        bios: {
            1: [
                "Jenna est la tante de Jeremy et d’Elena. Après la mort de sa sœur, Miranda, elle obtient la garde de Jeremy et d’Elena. Elle ne connaît rien à l’existence du surnaturel à Mystic Falls."],
            2: [
                "Jenna est en couple avec Alaric, mais elle en a assez qu’il lui cache des choses. Plus tard, elle apprend l’existence des vampires, ce qui est un véritable choc. Elle est ensuite utilisée par Klaus pour un sacrifice, au cours duquel elle est malheureusement tuée."]
        },
        seasons: {
            1: "assets/images/jennas1.webp",
            2: "assets/images/jennas2.webp"
        },
        defaultSeason: 1,
        alt: "Jenna Sommers",
        relations: {
            family: ["Jeremy Gilbert", "Elena Gilbert", "Miranda Gilbert", "Grayson Gilbert"],
            love: ["Alaric Saltzman"]
        }
    },
    "Vicky Donovan": {
        title: "Vicky Donovan",
        bios: {
            1: [
                "Vicky est la sœur de Matt. Elle se réfugie dans la drogue et entretient des relations avec Tyler et Jeremy. Un jour, elle est attaquée par Damon et devient un vampire, mais elle est incontrôlable, et Stefan n’a d’autre choix que de la tuer."],
            8: [
                "Vicky revient des enfers pour se venger de tout le monde. Elle élabore un plan avec sa mère et Katherine, mais celui-ci se retourne contre elles, et elle finit par mourir une dernière fois."]
        },
        seasons: {
            1: "assets/images/vickys1.webp",
            8: "assets/images/vickys8.webp"
        },
        defaultSeason: 1,
        alt: "Vicky Donovan",
        relations: {
            family: ["Matt Donovan", "Kelly Donovan", "Peter Maxwell"],
            love: ["Tyler Lockwood, Jeremy Gilbert"]
        }
    },
    "Klaus Mikaelson": {
        title: "Klaus Mikaelson",
        bios: {
            2: [
                "Klaus est un hybride originel. Il revient à Mystic Falls pour briser la malédiction qui pèse sur lui. Pour cela, il doit accomplir un sacrifice impliquant un vampire, un loup-garou et le double Petrova. Il est donc à la recherche d’Elena, mais il finit par être stoppé par son frère, Elijah."],
            3: [
                "Klaus pensait que son sacrifice avait fonctionné. Il commence alors à créer des hybrides, mais il se rend compte que cela ne fonctionne pas. Il ne comprend pas pourquoi et décide de revenir à Mystic Falls. Il découvre alors qu’en réalité, Elena n’est pas morte, ce qui empêche la création des hybrides."],
            4: [
                "Klaus se rend compte que Tyler essaie de se libérer de l’asservissement qu’il exerce sur lui ainsi que sur les autres hybrides. Cela le met en colère et, pour se venger, il décide de tuer Carole, la mère de Tyler."],
            5: [
                "Klaus est brièvement de retour par la suite. Il entretient une relation avec Caroline, qu’il aime depuis un certain temps, au détriment de Tyler, qui considère cela comme une trahison de la part de Caroline."]
        },
        seasons: {
            2: "assets/images/klauss2.webp",
            3: "assets/images/klauss3.webp",
            4: "assets/images/klauss4.webp",
            5: "assets/images/klauss5.webp"
        },
        defaultSeason: 2,
        alt: "Klaus Mikaelson",
        relations: {
            family: ["Rebekah Mikaelson", "Esther Mikaelson", "Mikael Mikaelson"],
            love: ["Caroline Forbes"]
        }
    },
    "Rebekah Mikaelson": {
        title: "Rebekah Mikaelson",
        bios: {
            3: [
                "Rebekah se réveille à Mystic Falls après avoir été enfermée dans un cercueil pendant très longtemps par son frère, Klaus. Elle retrouve son ancien amour, Stefan, et est assez perturbée par la façon dont le monde a évolué."],
            4: [
                "Rebekah est désespérément à la recherche du remède contre le vampirisme. Elle souhaite retrouver une vie normale, une vie humaine."],
            5: [
                "Rebekah revient brièvement par la suite. Elle entame une relation avec Matt et l’aide dans sa lutte contre les Voyageurs. Elle finit par quitter Mystic Falls et rejoint son frère à New Orleans."]
        },
        seasons: {
            3: "assets/images/rebekahs3.webp",
            4: "assets/images/rebekahs4.webp",
            5: "assets/images/rebekahs5.webp"
        },
        defaultSeason: 3,
        alt: "Rebekah Mikaelson",
        relations: {
            family: ["Klaus Mikaelson", "Esther Mikaelson", "Mikael Mikaelson"],
            love: ["Stefan Salvatore", "Damon Salvatore", "Matt Donovan"]
        }
    },
    "John Gilbert": {
        title: "John Gilbert",
        bios: {
            1: [
                "John Gilbert est l’oncle d’Elena et de Jeremy. Plus tard, on apprend qu’il est le père biologique d’Elena. Il est farouchement opposé aux vampires et se bat souvent pour les exterminer."],
            2: [
                "Il est prêt à tout pour protéger Elena. Bien qu’il reste contre l’existence des vampires, il fait un effort pour elle et finit par se sacrifier afin de sauver la vie de sa fille."]
        },
        seasons: {
            1: "assets/images/johns1.webp",
            2: "assets/images/johns2.webp"
        },
        defaultSeason: 1,
        alt: "John Gilbert",
        relations: {
            family: ["Jeremy Gilbert", "Elena Gilbert", "Grayson Gilbert"],
            love: ["Isobel Flemming"]
        }
    },
    "Kelly Donovan": {
        title: "Kelly Donovan",
        bios: {
            1: [
                "Kelly est la mère de Vicky et de Matt. Elle n’est pas très présente tout au long de la série. Elle revient brièvement rendre visite à son fils après la mort de Vicky, puis repart."],
            8: [
                "Elle revient une toute dernière fois et l’on apprend qu’en réalité elle est morte. Elle revient alors pour se venger, car personne n’avait remarqué qu’elle n’était plus en vie."]
        },
        seasons: {
            1: "assets/images/kellys1.webp",
            8: "assets/images/kellys8.webp"
        },
        defaultSeason: 1,
        alt: "Kelly Donovan",
        relations: {
            family: ["Peter Maxwell", "Matt Donovan", "Vicky Donovan"]
        }
    },
    "Miranda Gilbert": {
        title: "Miranda Gilbert",
        bios: {
            1: [
                "Miranda est la mère d’Elena et de Jeremy. Elle meurt avec son mari dans un accident de voiture. On ne la voit que sous forme de flashbacks."]
        },
        seasons: {
            1: "assets/images/mirandas1.webp"
        },
        defaultSeason: 1,
        alt: "Miranda Gilbert",
        relations: {
            family: ["Jeremy Gilbert", "Elena Gilbert", "Grayson Gilbert", "Jenna Sommers"]
        }
    },
    "Grayson Gilbert": {
        title: "Grayson Gilbert",
        bios: {
            1: [
                "Grayson est le père d’Elena et de Jeremy. Il meurt avec sa femme dans un accident de voiture. On ne le voit que sous forme de flashbacks."]
        },
        seasons: {
            1: "assets/images/graysons1.webp"
        },
        defaultSeason: 1,
        alt: "Grayson Gilbert",
        relations: {
            family: ["Jeremy Gilbert", "Elena Gilbert", "Miranda Gilbert", "John Gilbert"]
        }
    },
    "Carole Lockwood": {
        title: "Carole Lockwood",
        bios: {
            1: [
                "Carole est la mère de Tyler. Elle fait partie du conseil des fondateurs de la ville et n’a pas un rôle très important, elle veille surtout à protéger la ville."],
            2: [
                "Après la mort de son mari, elle devient officiellement la maire de la ville et continue de veiller sur celle-ci."],
            3: [
                "Elle apprend l’existence des êtres surnaturels et tente de les combattre, jusqu’au jour où elle comprend que son fils est un loup-garou."],
            4: [
                "Elle est malheureusement noyée par Klaus, qui cherche à se venger du mauvais coup que lui a fait Tyler."]
        },
        seasons: {
            1: "assets/images/caroles1.webp",
            2: "assets/images/caroles2.webp",
            3: "assets/images/caroles3-2.webp",
            4: "assets/images/caroles4.webp"
        },
        defaultSeason: 1,
        alt: "Carole Lockwood",
        relations: {
            family: ["Richard Lockwood", "Tyler Lockwood"]
        }
    },
    "Bill Forbes": {
        title: "Bill Forbes",
        bios: {
            3: [
                "Bill est le père de Caroline. Il n’apparaît que lorsqu’il apprend que sa fille est devenue un vampire. Il l’emprisonne alors et la torture afin de tenter de la conditionner pour qu’elle n’ait plus envie de se nourrir de sang."]
        },
        seasons: {
            3: "assets/images/bills3.webp"
        },
        defaultSeason: 3,
        alt: "Bill Forbes",
        relations: {
            family: ["Liz Forbes", "Caroline Forbes"]
        }
    },
    "Enzo St John": {
        title: "Enzo St John",
        bios: {
            5: [
                "Enzo était dans une cellule voisine de celle de Damon lorsqu’ils ont été capturés par l’Augustine. Il veut se venger de Damon, qui l’a abandonné seul là-bas."],
            6: [
                "Enzo est également en colère contre Stefan. Il cherche à se venger de lui et tue des personnes proches de celui-ci. Il est aussi amoureux de Lily Salvatore et fait tout pour la retrouver."],
            7: [
                "Lily est enfin de retour mais elle n’en a que pour les hérétiques, Enzo se sent délaissé. Il a finalement une relation avec Bonnie. Plus tard, il finit bloqué dans l’armurerie avec Damon et deviennent des tueurs."],
            8: [
                "Enzo et Damon sont ensuite sous l’emprise des Sirènes. Dépourvus d’humanité, ils tuent sans relâche. Bonnie parvient à sauver Enzo, mais Stefan, qui a entre-temps perdu son humanité, tue Enzo de sang-froid."]
        },
        seasons: {
            5: "assets/images/enzos5.webp",
            6: "assets/images/enzos6.webp",
            7: "assets/images/enzos7.webp",
            8: "assets/images/enzos8.webp"
        },
        defaultSeason: 5,
        alt: "Enzo St John",
        relations: {
            love: ["Bonnie Bennett"]
        }
    },
    "Esther Mikaelson": {
        title: "Esther Mikaelson",
        bios: {
            3: [
                "Esther est la mère de Klaus et de Rebekah. Elle était emprisonnée dans un cercueil, mais lorsqu’elle finit par en sortir, elle souhaite tuer ses enfants, qu’elle considère comme des abominations. Son plan échoue et elle meurt."]
        },
        seasons: {
            3: "assets/images/estherS3.webp"
        },
        defaultSeason: 3,
        alt: "Esther Mikaelson",
        relations: {
            family: ["Mikael Mikaelson", "Klaus Mikaelson", "Rebekah Mikaelson"]
        }
    },
    "Mikael Mikaelson": {
        title: "Mikael Mikaelson",
        bios: {
            3: [
                "Mikael est un vampire qui déteste les vampires. Son but est de retrouver Klaus afin de le tuer, car il veut se venger d’Esther. Klaus n’est pas son fils biologique, il est né de l’union d’Esther et d’un loup-garou."]
        },
        seasons: {
            3: "assets/images/mikaels3.webp"
        },
        defaultSeason: 3,
        alt: "Mikael Mikaelson",
        relations: {
            family: ["Esther Mikaelson", "Klaus Mikaelson", "Rebekah Mikaelson"]
        }
    },
    "Richard Lockwood": {
        title: "Richard Lockwood",
        bios: {
            1: [
                "Richard est le père de Tyler. Il est le maire de la ville et fait partie du conseil des fondateurs. Il possède le gène du loup-garou, mais ne l’a jamais activé. Il est assassiné car, à cause de son gène de loup-garou, il n’est pas sensible à la verveine. Il est donc pris pour un vampire et brûlé."]
        },
        seasons: {
            1: "assets/images/richards1.webp"
        },
        defaultSeason: 1,
        alt: "Richard Lockwood",
        relations: {
            family: ["Carole Lockwood", "Mason Lockwood", "Tyler Lockwood"]
        }
    },
    "Giuseppe Salvatore": {
        title: "Giuseppe Salvatore",
        bios: {
            1: [
                "Giuseppe Salvatore est le père de Damon et de Stefan. Il est autoritaire et violent et il déteste les vampires. Il finit par tuer ses propres fils après avoir découvert leur transformation. Il est ensuite tué par Damon."]
        },
        seasons: {
            1: "assets/images/giuseppes1-2.webp"
        },
        defaultSeason: 1,
        alt: "Giuseppe Salvatore",
        relations: {
            family: ["Stefan Salvatore", "Damon Salvatore", "Lily Salvatore"]
        }
    },
    "Lily Salvatore": {
        title: "Lily Salvatore",
        bios: {
            6: [
                "Lily est la mère de Stefan et de Damon. On la pensait morte, mais en réalité elle était enfermée dans un monde-prison. Elle est libérée par Damon, qui souhaite retrouver sa mère, mais elle se montre distante et froide avec eux. Elle ne veut qu’une chose, retrouver son autre famille, les Hérétiques."],
            7: [
                "Lily finit par retrouver les Hérétiques et souhaite vivre paisiblement avec eux, mais ils sèment le chaos, ce qu’elle a du mal à gérer. Elle finit par mourir, tuée par son grand amour, Julian."]
        },
        seasons: {
            6: "assets/images/lilis6.webp",
            7: "assets/images/lilis7.webp"
        },
        defaultSeason: 6,
        alt: "Lily Salvatore",
        relations: {
            family: ["Giuseppe Salvatore", "Stefan Salvatore", "Damon Salvatore"]
        }
    },
    "Abby Bennett": {
        title: "Abby Bennett",
        bios: {
            3: [
                "Abby est la mère de Bonnie. Elle avait disparu et avait abandonné l’utilisation de la magie. Un jour, elle est transformée en vampire et préfère alors quitter la ville."]
        },
        seasons: {
            3: "assets/images/abbys3.webp"
        },
        defaultSeason: 3,
        alt: "Abby Bennett",
        relations: {
            family: ["Bonnie Bennett"]
        }
    },
    "Isobel Flemming": {
        title: "Isobel Flemming",
        bios: {
            1: [
                "Isobel est l’ex-femme d’Alaric, qu’il pensait morte, alors qu’en réalité elle avait été volontairement transformée en vampire par Damon. Elle revient à la fin de la saison et l’on apprend qu’elle est la mère biologique d’Elena."],
            2: [
                "Isobel est manipulée par Klaus, ce qu’elle ne supporte pas. Elle décide alors de se suicider en retirant sa bague de jour et en se laissant brûler au soleil devant sa fille, Elena."]
        },
        seasons: {
            1: "assets/images/isobels1.webp",
            2: "assets/images/isobels2.webp"
        },
        defaultSeason: 1,
        alt: "Isobel Flemming",
        relations: {
            family: ["Elena Gilbert"],
            love: ["John Gilbert", "Alaric Saltzman"]
        }
    },
    "Mason Lockwood": {
        title: "Mason Lockwood",
        bios: {
            2: [
                "Mason est l’oncle de Tyler. On apprend qu’il est un loup-garou et qu’il est revenu pour aider Katherine, la femme qu’il aime. Il est ensuite tué par Damon dans un esprit de vengeance."]
        },
        seasons: {
            2: "assets/images/masons2.webp"
        },
        defaultSeason: 2,
        alt: "Mason Lockwood",
        relations: {
            family: ["Richard Lockwood", "Tyler Lockwood"],
            love: ["Katherine Pierce"]
        }
    },
    "Peter Maxwell": {
        title: "Peter Maxwell",
        bios: {
            2: [
                "Peter est le père de Vicky et de Matt. Il n’est pas présent durant la majeure partie de la vie de ses enfants, mais revient plus tard, manipulé par les Sirènes."]
        },
        seasons: {
            2: "assets/images/peters8.webp"
        },
        defaultSeason: 8,
        alt: "Peter Maxwell",
        relations: {
            family: ["Kelly Donovan", "Vicky Donovan", "Matt Donovan"]
        }
    }
};

// MODALE

const modal = document.getElementById('characterModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalBack = document.getElementById('modalBack');

const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalImage = document.getElementById('modalImage');
const modalSeasons = document.getElementById('modalSeasons');

const modalRelationsWrap = document.getElementById('modalRelationsWrap');
const modalRelFamily = document.getElementById('modalRelFamily');
const modalRelLove = document.getElementById('modalRelLove');
const modalRelGroupFamily = document.getElementById('modalRelGroupFamily');
const modalRelGroupLove = document.getElementById('modalRelGroupLove');
const modalSeasonsLabel = document.getElementById('modalSeasonsLabel');

let currentModalData = null;
let currentSeason = 1;
let imageLoadToken = 0;
let lastFocus = null;

function updateSeasonsLabel(data) {
    const count = getAvailableSeasons(data).length;
    modalSeasonsLabel.textContent = count > 1 ? 'Saisons' : 'Saison';
}

function buildParagraphs(paragraphs) {
    modalText.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
}

function getSeasonParagraphs(data, seasonNumber) {
    if (data.bios && data.bios[seasonNumber]) return data.bios[seasonNumber];
    if (data.paragraphs) return data.paragraphs;
    return ['Infos à compléter…'];
}

function getAvailableSeasons(data) {
    const seasons = [];
    for (let s = 1; s <= 8; s++) {
        const hasImage = !!data.seasons?.[s];
        const hasBio = !!data.bios?.[s];
        if (hasImage || hasBio) seasons.push(s);
    }
    return seasons;
}

function buildSeasonsButtons(data, activeSeason) {
    modalSeasons.innerHTML = '';

    for (let s = 1; s <= 8; s++) {
        const hasImage = !!data.seasons?.[s];
        const hasBio = !!data.bios?.[s];
        const available = hasImage || hasBio;

        const btn = document.createElement('button');
        btn.type = 'button';

        btn.className =
            'modal__seasonBtn' +
            (s === activeSeason ? ' is-active' : '') +
            (!available ? ' is-disabled' : '');

        btn.textContent = String(s);

        if (!available) {
            btn.disabled = true;
            btn.setAttribute('aria-disabled', 'true');
            btn.tabIndex = -1;
        } else {
            btn.addEventListener('click', () => setSeason(s));
        }

        modalSeasons.appendChild(btn);
    }

    const existsActive = !!data.seasons?.[activeSeason] || !!data.bios?.[activeSeason];
    if (!existsActive) {
        const firstAvailable = getAvailableSeasons(data)[0];
        if (firstAvailable) setSeason(firstAvailable);
    }
}

function setSeason(seasonNumber) {
    const data = currentModalData;
    if (!data) return;

    const src = data.seasons?.[seasonNumber];
    currentSeason = seasonNumber;

    [...modalSeasons.querySelectorAll('.modal__seasonBtn')].forEach((b) => {
        const s = Number(b.textContent);
        b.classList.toggle('is-active', s === seasonNumber);
    });

    gsap.to(modalText, {
        opacity: 0,
        duration: 0.15,
        onComplete: () => {
            buildParagraphs(getSeasonParagraphs(data, seasonNumber));
            gsap.to(modalText, { opacity: 1, duration: 0.2 });
        }
    });

    if (src) {
        const myToken = ++imageLoadToken;

        gsap.killTweensOf(modalImage);

        gsap.to(modalImage, {
            opacity: 0,
            duration: 0.18,
            onComplete: () => {
                const img = new Image();
                img.decoding = "async";
                img.src = src;

                img.onload = () => {

                    if (myToken !== imageLoadToken) return;
                    if (currentModalData !== data || currentSeason !== seasonNumber) return;

                    modalImage.src = src;
                    modalImage.alt = data.alt || data.title || '';

                    gsap.set(modalImage, { opacity: 0 });
                    gsap.to(modalImage, { opacity: 1, duration: 0.22 });
                };

                img.onerror = () => {
                    if (myToken !== imageLoadToken) return;

                    modalImage.src = src;
                    gsap.to(modalImage, { opacity: 1, duration: 0.22 });
                };
            }
        });
    }
}

function scrollModalToTop() {
    if (modal) modal.scrollTo({ top: 0, behavior: 'auto' });
    const panel = document.querySelector('.modal__panel');
    if (panel) panel.scrollTo({ top: 0, behavior: 'auto' });
}

function findCharThumbByName(name) {
    const all = [...allCharacters.love, ...allCharacters.family];
    const found = all.find(c => c.name === name);
    if (!found) return null;
    return { img: `assets/images/${found.img}`, alt: name };
}

function buildRelationThumbButton(name) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'modal__relCard';
    btn.setAttribute('aria-label', `Ouvrir ${name}`);

    const frame = document.createElement('div');
    frame.className = 'modal__relFrame';

    const img = document.createElement('img');
    img.className = 'modal__relImg';
    img.loading = 'lazy';

    const thumb = findCharThumbByName(name);
    if (thumb) {
        img.src = thumb.img;
        img.alt = thumb.alt;
    } else {
        btn.classList.add('modal__relCard--fallback');
        img.src = 'assets/images/elena.webp';
        img.alt = name;
    }

    frame.appendChild(img);
    btn.appendChild(frame);
    btn.addEventListener('click', () => openCharacterModal(name));
    return btn;
}

function renderRelations(relationsData) {
    const family = relationsData?.family || [];
    const love = relationsData?.love || [];

    modalRelFamily.innerHTML = '';
    modalRelLove.innerHTML = '';

    family.forEach(n => modalRelFamily.appendChild(buildRelationThumbButton(n)));
    love.forEach(n => modalRelLove.appendChild(buildRelationThumbButton(n)));

    modalRelGroupFamily.style.display = family.length ? '' : 'none';
    modalRelGroupLove.style.display = love.length ? '' : 'none';
    modalRelationsWrap.style.display = (family.length || love.length) ? '' : 'none';
}

function openCharacterModal(characterName) {
    const data = characterDetails[characterName];

    const safeData = data || {
        title: characterName,
        paragraphs: ['Infos à compléter…'],
        seasons: { 1: 'assets/images/elena.webp' },
        defaultSeason: 1,
        alt: characterName
    };

    currentModalData = safeData;
    currentSeason = safeData.defaultSeason || 1;

    updateSeasonsLabel(safeData);

    modalTitle.textContent = safeData.title;
    buildParagraphs(getSeasonParagraphs(safeData, currentSeason));
    buildSeasonsButtons(safeData, currentSeason);
    renderRelations(safeData.relations);

    gsap.killTweensOf(modalImage);
    modalImage.style.opacity = 0;

    modalImage.src = 'assets/images/elena.webp';
    modalImage.alt = 'Chargement…';

    const wantedSrc = safeData.seasons[currentSeason] || safeData.seasons[1] || '';

    if (wantedSrc) {
        const myToken = ++imageLoadToken;

        const img = new Image();
        img.decoding = "async";
        img.src = wantedSrc;

        img.onload = () => {
            if (myToken !== imageLoadToken) return;
            if (currentModalData !== safeData) return;

            modalImage.src = wantedSrc;
            modalImage.alt = safeData.alt || safeData.title || '';
            gsap.to(modalImage, { opacity: 1, duration: 0.22 });
        };

        img.onerror = () => {
            if (myToken !== imageLoadToken) return;
            if (currentModalData !== safeData) return;

            modalImage.alt = safeData.alt || safeData.title || '';
            gsap.to(modalImage, { opacity: 1, duration: 0.22 });
        };
    } else {
        gsap.to(modalImage, { opacity: 1, duration: 0.22 });
    }

    lastFocus = document.activeElement;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    modalBack.focus();

    scrollModalToTop();

    gsap.fromTo(modalBackdrop, { opacity: 0 }, { opacity: 1, duration: 0.22 });
    gsap.fromTo(
        document.querySelector('.modal__panel'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.26, ease: 'power2.out' }
    );
}

function closeCharacterModal() {
    const panel = document.querySelector('.modal__panel');

    gsap.to(panel, { y: 18, opacity: 0, duration: 0.18, ease: 'power2.in' });
    gsap.to(modalBackdrop, {
        opacity: 0,
        duration: 0.18,
        onComplete: () => {
            
            if (lastFocus && typeof lastFocus.focus === "function") {
                lastFocus.focus();
            } else {
                canvas?.focus?.();
            }

            modal.classList.add('hidden');
            modal.setAttribute('aria-hidden', 'true');
        }
    });
}

modalBackdrop?.addEventListener('click', closeCharacterModal);
modalBack?.addEventListener('click', closeCharacterModal);

document.addEventListener('keydown', (e) => {
    const isOpen = modal && !modal.classList.contains('hidden');
    if (!isOpen) return;

    if (e.key === 'Escape') {
        closeCharacterModal();
        return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();

        const data = currentModalData;
        if (!data) return;

        const available = getAvailableSeasons(data);
        if (!available.length) return;

        const idx = available.indexOf(currentSeason);
        const safeIdx = idx === -1 ? 0 : idx;

        const nextIdx =
            e.key === 'ArrowRight'
                ? (safeIdx + 1) % available.length
                : (safeIdx - 1 + available.length) % available.length;

        const nextSeason = available[nextIdx];
        if (nextSeason !== currentSeason) setSeason(nextSeason);
    }
});

// DONNEES CANVAS

const canvas = document.getElementById('treeCanvas');
const ctx = canvas?.getContext('2d');

let mode = 'love';

let scale = 1;
let targetScale = 1;
let offsetX = 0;
let offsetY = 0;
let targetOffsetX = 0;
let targetOffsetY = 0;

let velocityX = 0;
let velocityY = 0;
const friction = 0.9;
const zoomLerp = 0.15;

let isPanning = false;
let lastClientX = 0;
let lastClientY = 0;
let downClientX = 0;
let downClientY = 0;

let mouseWorldX = 0;
let mouseWorldY = 0;

function setMode(newMode) {
    if (mode === newMode) return;

    velocityX = 0;
    velocityY = 0;

    if (!overlay) {
        mode = newMode;
        updateModeUI();
        return;
    }

    overlay.classList.add('is-visible');

    const onFadeInEnd = (e) => {
        if (e.propertyName !== 'opacity') return;
        overlay.removeEventListener('transitionend', onFadeInEnd);

        mode = newMode;
        updateModeUI();

        requestAnimationFrame(() => overlay.classList.remove('is-visible'));
    };

    overlay.addEventListener('transitionend', onFadeInEnd);
}

function updateModeUI() {
    loveBtns.forEach(btn => btn.classList.toggle('active', mode === 'love'));
    familyBtns.forEach(btn => btn.classList.toggle('active', mode === 'family'));
}

loveBtns.forEach(btn => btn.addEventListener('click', () => setMode('love')));
familyBtns.forEach(btn => btn.addEventListener('click', () => setMode('family')));

function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function getCharactersBounds(characters) {
    // bounds en prenant en compte la taille des vignettes (w/h) centrées sur x/y
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    characters.forEach(c => {
        const w = c.w || 100;
        const h = c.h || 120;

        const left = c.x - w / 2;
        const right = c.x + w / 2;
        const top = c.y - h / 2;
        const bottom = c.y + h / 2;

        minX = Math.min(minX, left);
        minY = Math.min(minY, top);
        maxX = Math.max(maxX, right);
        maxY = Math.max(maxY, bottom);
    });

    if (!isFinite(minX)) return null;
    return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

function fitTreeToViewport(modeToFit = mode, opts = {}) {
    if (!canvas) return;

    const {
        padding = 60,
        minScale = 0.4,
        maxScale = 2,
        instant = false
    } = opts;

    const characters = allCharacters[modeToFit];
    const bounds = getCharactersBounds(characters);
    if (!bounds) return;

    const vw = canvas.clientWidth;
    const vh = canvas.clientHeight;

    const safeW = Math.max(1, bounds.width);
    const safeH = Math.max(1, bounds.height);

    const scaleX = (vw - padding * 2) / safeW;
    const scaleY = (vh - padding * 2) / safeH;
    const nextScale = Math.min(Math.max(Math.min(scaleX, scaleY), minScale), maxScale);

    const worldCenterX = bounds.minX + bounds.width / 2;
    const worldCenterY = bounds.minY + bounds.height / 2;

    const nextOffsetX = (vw / 2) - worldCenterX * nextScale;
    const nextOffsetY = (vh / 2) - worldCenterY * nextScale;

    if (instant) {
        scale = targetScale = nextScale;
        offsetX = targetOffsetX = nextOffsetX;
        offsetY = targetOffsetY = nextOffsetY;
        velocityX = velocityY = 0;
    } else {
        targetScale = nextScale;
        targetOffsetX = nextOffsetX;
        targetOffsetY = nextOffsetY;
        velocityX = velocityY = 0;
    }
}

function screenToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left - offsetX) / scale;
    const y = (clientY - rect.top - offsetY) / scale;
    return { x, y };
}

function isCharacterClickable(c) {
    return !(c.clickable === false || c.name === 'Inconnu');
}

function hitTestCharacter(worldX, worldY) {
    const characters = allCharacters[mode];
    for (let i = characters.length - 1; i >= 0; i--) {
        const c = characters[i];
        if (!isCharacterClickable(c)) continue;

        const w = c.w || 100;
        const h = c.h || 120;

        if (
            worldX >= c.x - w / 2 &&
            worldX <= c.x + w / 2 &&
            worldY >= c.y - h / 2 &&
            worldY <= c.y + h / 2
        ) return c;
    }
    return null;
}

// DRAG DROP, ETC

const pointers = new Map();

let isPinching = false;
let pinchStartDist = 0;
let pinchStartScale = 1;

let pinchStartOffsetX = 0;
let pinchStartOffsetY = 0;

let lastPinchEnd = 0;
const TAP_BLOCK_MS = 180;

function getDistance(a, b) {
    return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
}

function getCenter(a, b) {
    return {
        x: (a.clientX + b.clientX) / 2,
        y: (a.clientY + b.clientY) / 2
    };
}

if (canvas) {

    canvas.style.touchAction = 'none';

    canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId, e);

        if (pointers.size === 1) {
            isPanning = true;
            isPinching = false;

            lastClientX = e.clientX;
            lastClientY = e.clientY;

            downClientX = e.clientX;
            downClientY = e.clientY;

            targetOffsetX = offsetX;
            targetOffsetY = offsetY;
            targetScale = scale;
        }

        if (pointers.size === 2) {
            isPanning = false;
            isPinching = true;

            velocityX = 0;
            velocityY = 0;

            pinchStartScale = scale;
            pinchStartOffsetX = offsetX;
            pinchStartOffsetY = offsetY;

            const [p1, p2] = [...pointers.values()];
            pinchStartDist = getDistance(p1, p2);
        }
    });

    canvas.addEventListener('pointermove', (e) => {

        const { x, y } = screenToWorld(e.clientX, e.clientY);
        mouseWorldX = x;
        mouseWorldY = y;

        const hovered = hitTestCharacter(mouseWorldX, mouseWorldY);
        canvas.style.cursor = hovered ? 'pointer' : 'default';

        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, e);

        if (isPinching && pointers.size === 2) {
            velocityX = 0;
            velocityY = 0;

            const [p1, p2] = [...pointers.values()];
            const dist = getDistance(p1, p2);
            const ratio = dist / (pinchStartDist || 1);

            let nextScale = pinchStartScale * ratio;
            nextScale = Math.min(Math.max(nextScale, 0.4), 2);
            targetScale = nextScale;

            const center = getCenter(p1, p2);
            const rect = canvas.getBoundingClientRect();
            const centerSX = center.x - rect.left;
            const centerSY = center.y - rect.top;

            const worldX = (centerSX - pinchStartOffsetX) / pinchStartScale;
            const worldY = (centerSY - pinchStartOffsetY) / pinchStartScale;

            targetOffsetX = centerSX - worldX * targetScale;
            targetOffsetY = centerSY - worldY * targetScale;

            return;
        }

        if (!isPanning) return;

        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;

        offsetX += dx;
        offsetY += dy;

        velocityX = dx;
        velocityY = dy;

        lastClientX = e.clientX;
        lastClientY = e.clientY;

        targetOffsetX = offsetX;
        targetOffsetY = offsetY;
    });

    canvas.addEventListener('pointerup', (e) => {

        canvas.releasePointerCapture?.(e.pointerId);
        pointers.delete(e.pointerId);

        if (isPinching) {
            if (pointers.size === 1) {
                const only = [...pointers.values()][0];
                lastClientX = only.clientX;
                lastClientY = only.clientY;
                downClientX = only.clientX;
                downClientY = only.clientY;

                targetOffsetX = offsetX;
                targetOffsetY = offsetY;
                targetScale = scale;
            }

            lastPinchEnd = performance.now();

            isPinching = false;
            isPanning = pointers.size === 1;
            return;
        }

        isPanning = false;

        if (performance.now() - lastPinchEnd < TAP_BLOCK_MS) return;

        const moved = Math.hypot(e.clientX - downClientX, e.clientY - downClientY);
        if (moved <= 6) {
            const { x, y } = screenToWorld(e.clientX, e.clientY);
            const hit = hitTestCharacter(x, y);
            if (hit) openCharacterModal(hit.name);
        }
    });

    canvas.addEventListener('pointercancel', (e) => {
        canvas.releasePointerCapture?.(e.pointerId);
        pointers.delete(e.pointerId);
        isPanning = false;
        isPinching = false;
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();

        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;

        const worldX = (sx - offsetX) / scale;
        const worldY = (sy - offsetY) / scale;

        const zoomFactor = 1.1;
        const next = e.deltaY < 0 ? targetScale * zoomFactor : targetScale / zoomFactor;
        const clamped = Math.min(Math.max(next, 0.4), 2);

        targetScale = clamped;
        targetOffsetX = sx - worldX * targetScale;
        targetOffsetY = sy - worldY * targetScale;
    }, { passive: false });
}

// IMAGES PRELOAD

function preloadImages(characters, callback) {
    let loaded = 0;
    const total = characters.length;

    characters.forEach(c => { c.hoverAmount = 0; });

    characters.forEach(char => {
        const img = new Image();
        img.src = `assets/images/${char.img}`;

        const done = () => {
            loaded++;
            if (loaded === total) callback();
        };

        img.onload = () => { char.imageObject = img; done(); };
        img.onerror = () => { console.warn(`Erreur de chargement pour ${char.img}`); done(); };
    });
}

// DESSIN

function drawArrow(ctx, x, y, dirX, dirY) {
    const baseLen = 40 / scale;
    const baseWid = 36 / scale;

    const len = Math.max(4, Math.min(10, baseLen));
    const wid = Math.max(3, Math.min(8, baseWid));

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - dirX * len - dirY * wid / 2, y - dirY * len + dirX * wid / 2);
    ctx.lineTo(x - dirX * len + dirY * wid / 2, y - dirY * len - dirX * wid / 2);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
}

function draw() {

    if (!ctx || !canvas) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    const characters = allCharacters[mode];
    const rels = relations[mode];

    if (mode === 'love') {
        rels.forEach(rel => {
            const from = characters.find(c => c.id === rel.from);
            const to = characters.find(c => c.id === rel.to);
            if (!from || !to) return;

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const dist = Math.hypot(dx, dy) || 1;
            const ux = dx / dist;
            const uy = dy / dist;

            const imgOffset = 80;
            const startX = from.x + ux * imgOffset;
            const startY = from.y + uy * imgOffset;
            const endX = to.x - ux * imgOffset;
            const endY = to.y - uy * imgOffset;

            ctx.strokeStyle = '#84070dff';
            ctx.lineWidth = 2 / scale;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();

            const arrowSize = 6 / scale;
            const arrowWidth = 4 / scale;

            ctx.beginPath();
            ctx.moveTo(endX, endY);
            ctx.lineTo(endX - ux * arrowSize - uy * arrowWidth, endY - uy * arrowSize + ux * arrowWidth);
            ctx.lineTo(endX - ux * arrowSize + uy * arrowWidth, endY - uy * arrowSize - ux * arrowWidth);
            ctx.closePath();
            ctx.fillStyle = '#84070dff';
            ctx.fill();

            ctx.fillStyle = '#D4A34C';
            ctx.font = '18px MedievalSharp';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(`${rel.order}.`, to.x - 50, to.y - 50);
        });
    } else {
        rels.forEach(rel => {
            if (rel.type === 'parentsToChildren') {
                const p1 = characters.find(c => c.id === rel.parents[0]);
                const p2 = characters.find(c => c.id === rel.parents[1]);
                if (!p1 || !p2) return;

                const midX = (p1.x + p2.x) / 2;
                const verticalEndY = p1.y + 100;

                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2 / scale;

                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(midX, p1.y);
                ctx.lineTo(midX, verticalEndY);
                ctx.stroke();

                const children = rel.children
                    .map(id => characters.find(c => c.id === id))
                    .filter(Boolean);

                if (!children.length) return;

                const minX = Math.min(...children.map(c => c.x));
                const maxX = Math.max(...children.map(c => c.x));

                ctx.beginPath();
                ctx.moveTo(minX, verticalEndY);
                ctx.lineTo(maxX, verticalEndY);
                ctx.stroke();

                children.forEach(child => {
                    const w = child.w || 100;
                    const h = child.h || 120;
                    const margin = 10 / scale;
                    const targetY = child.y - h / 2 - margin;

                    ctx.beginPath();
                    ctx.moveTo(child.x, verticalEndY);
                    ctx.lineTo(child.x, targetY);
                    ctx.stroke();

                    drawArrow(ctx, child.x, targetY, 0, 1);
                });
            }

            if (rel.type === 'siblings') {
                const siblings = rel.siblings
                    .map(id => characters.find(c => c.id === id))
                    .filter(Boolean)
                    .sort((a, b) => a.x - b.x);

                if (siblings.length < 2) return;

                const y = siblings[0].y;
                const minX = siblings[0].x;
                const maxX = siblings[siblings.length - 1].x;

                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2 / scale;

                ctx.beginPath();
                ctx.moveTo(minX, y);
                ctx.lineTo(maxX, y);
                ctx.stroke();

                let label = 'Frères & Soeurs';
                if (siblings.length === 2) {
                    const [a, b] = siblings.map(s => s.gender);
                    if (a === 'male' && b === 'male') label = 'Frères';
                    else if (a === 'female' && b === 'female') label = 'Soeurs';
                    else label = 'Frère & Soeur';
                }

                ctx.fillStyle = '#ffffff';
                ctx.font = '14px Overpass';
                ctx.textAlign = 'center';
                ctx.fillText(label, (minX + maxX) / 2, y - 10);
            }
        });
    }

    const hoverTarget = hitTestCharacter(mouseWorldX, mouseWorldY);

    characters.forEach(c => {
        const w = c.w || 100;
        const h = c.h || 120;

        const isHovered = c === hoverTarget;
        c.hoverAmount += isHovered ? 0.1 : -0.1;
        c.hoverAmount = Math.max(0, Math.min(1, c.hoverAmount));

        if (c.imageObject) {
            if (c.hoverAmount > 0.01) {
                ctx.save();
                ctx.shadowColor = 'rgba(212, 163, 76, 0.6)';
                ctx.shadowBlur = 30 * c.hoverAmount;
                ctx.drawImage(c.imageObject, c.x - w / 2, c.y - h / 2, w, h);
                ctx.restore();
            }
            ctx.drawImage(c.imageObject, c.x - w / 2, c.y - h / 2, w, h);
        } else {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(c.x, c.y, 30, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#fff';
        ctx.font = '10px Overpass';
        ctx.textAlign = 'center';
        ctx.fillText(c.name, c.x, c.y + h / 2 + 15);
    });

    ctx.restore();
}

function loop() {

    if (!isPanning && !isPinching) {
        offsetX += velocityX;
        offsetY += velocityY;
        velocityX *= friction;
        velocityY *= friction;

        if (Math.abs(velocityX) < 0.01) velocityX = 0;
        if (Math.abs(velocityY) < 0.01) velocityY = 0;
    }

    const camLerp = 0.15;

    scale += (targetScale - scale) * camLerp;
    offsetX += (targetOffsetX - offsetX) * camLerp;
    offsetY += (targetOffsetY - offsetY) * camLerp;

    draw();
    requestAnimationFrame(loop);
}

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", async () => {
        try {
            if (bgMusic.paused) {
                await bgMusic.play();
                musicBtn.classList.add("playing");
                musicBtn.setAttribute("aria-pressed", "true");
                musicBtn.setAttribute("aria-label", "Couper la musique");
            } else {
                bgMusic.pause();
                musicBtn.classList.remove("playing");
                musicBtn.setAttribute("aria-pressed", "false");
                musicBtn.setAttribute("aria-label", "Activer la musique");
            }
        } catch (e) {
            console.warn("Lecture audio bloquée par le navigateur :", e);
        }
    });
}

updateModeUI();
fitTreeToViewport(mode, { instant: true, padding: 60 });
loop();

preloadImages(allCharacters[mode], () => { });

(requestIdleCallback ?? ((fn) => setTimeout(fn, 600)))(() => {
    const other = mode === 'love' ? 'family' : 'love';
    preloadImages(allCharacters[other], () => { });
});
