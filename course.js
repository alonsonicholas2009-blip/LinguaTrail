/* LinguaTrail Spanish: course content.
 *
 * This file holds every Spanish word, sentence, tip and exercise. The interface
 * never hard-codes lesson content, so new units and lessons can be added here
 * without touching app.js.
 *
 * WORDS   id: { es, en, say, alt?, note? }
 *         say  = rough English-friendly pronunciation (capitals = stressed)
 *         alt  = other Spanish answers to accept when typing
 *         note = short explanation shown in feedback
 *
 * UNITS   { id, title, theme, goal, scene, why: {goalId: text}, lessons: [...] }
 * LESSON  { id, title, goal, tip: { title, body, pairs? }, words: [ids], tasks: [...] }
 *
 * TASKS (i = word id the learner gets credit for; why = optional explanation)
 *   { t:'match',  i:[ids] }                       pair Spanish with English
 *   { t:'choose', i, wrong:[English...] }         pick the English meaning
 *   { t:'listen', i, wrong:[Spanish...] }         hear it, pick what was said
 *   { t:'fill',   i, text:'Me ___ Ana.', en, options:[first is correct...] }
 *   { t:'build',  i, extra:[words], es?, en? }    arrange words into a sentence
 *   { t:'read',   i, lines:[[who, es, en]...], q, options:[first is correct...] }
 *   { t:'type',   i }                             type the Spanish
 *   { t:'speak',  i }                             say it aloud
 * `wrong` and `extra` can be left out; the app then picks them from the unit.
 */
window.COURSE = {
  id: 'es-en',
  name: 'Spanish for English speakers',
  variety: 'This course uses Latin American Spanish as its base. Where Spain or another region commonly says something different, a short note tells you.',

  words: {
    // Hola 1: greetings
    hola: { es: 'Hola', en: 'Hi', say: 'OH-lah', note: 'The letter h is always silent in Spanish.' },
    buenosdias: { es: 'Buenos días', en: 'Good morning', say: 'BWEH-nohs DEE-ahs', note: 'Use it until around midday.' },
    buenastardes: { es: 'Buenas tardes', en: 'Good afternoon', say: 'BWEH-nahs TAR-dehs', note: 'Tarde is feminine, so it takes buenas, not buenos.' },
    buenasnoches: { es: 'Buenas noches', en: 'Good evening / Good night', say: 'BWEH-nahs NOH-chehs', note: 'Works both when you arrive in the evening and when you leave.' },
    adios: { es: 'Adiós', en: 'Goodbye', say: 'ah-DYOHS' },
    hastaluego: { es: 'Hasta luego', en: 'See you later', say: 'AHS-tah LWEH-goh', note: 'Friendly, and common even with people you may not see again.' },
    // Hola 2: names
    mellamo: { es: 'Me llamo Ana.', en: 'My name is Ana.', say: 'meh YAH-moh AH-nah', alt: ['Yo me llamo Ana', 'Mi nombre es Ana'], note: 'Word for word: “I call myself Ana.”' },
    comotellamas: { es: '¿Cómo te llamas?', en: 'What’s your name?', say: 'KOH-moh teh YAH-mahs', alt: ['Cuál es tu nombre'], note: 'Questions open with ¿ and close with ?.' },
    muchogusto: { es: 'Mucho gusto', en: 'Nice to meet you', say: 'MOO-choh GOOS-toh' },
    ytu: { es: '¿Y tú?', en: 'And you?', say: 'ee TOO', note: 'Tú is the friendly word for “you”. With strangers or older people, usted is more polite.' },
    soy: { es: 'Soy Marcos.', en: 'I’m Marcos.', say: 'soy MAR-kohs', alt: ['Yo soy Marcos'], note: 'Soy comes from ser and says who you are.' },
    // Hola 3: how are you
    comoestas: { es: 'Hola, ¿cómo estás?', en: 'Hi, how are you?', say: 'OH-lah, KOH-moh ehs-TAHS', note: 'Estás comes from estar, used for how someone is right now.' },
    bien: { es: 'Estoy bien', en: 'I’m well', say: 'ehs-TOY byen', alt: ['Yo estoy bien'], note: 'Estar for how you feel: estoy bien.' },
    muybien: { es: 'Muy bien', en: 'Very well', say: 'mwee BYEN' },
    masomenos: { es: 'Más o menos', en: 'So-so', say: 'mahs oh MEH-nohs', note: 'Word for word: “more or less.”' },
    cansado: { es: 'Estoy cansado', en: 'I’m tired', say: 'ehs-TOY kahn-SAH-doh', alt: ['Estoy cansada', 'Yo estoy cansado', 'Yo estoy cansada'], note: 'A man says cansado and a woman says cansada.' },
    gracias: { es: 'Gracias', en: 'Thank you', say: 'GRAH-syahs', note: 'In most of Spain the c sounds like “th”: GRAH-thyahs.' },
    // Hola 4: where from
    soyde: { es: 'Soy de Canadá.', en: 'I’m from Canada.', say: 'soy deh kah-nah-DAH', alt: ['Yo soy de Canadá'], note: 'Ser for where you are from: soy de…' },
    dedonde: { es: '¿De dónde eres?', en: 'Where are you from?', say: 'deh DOHN-deh EH-rehs' },
    vivoen: { es: 'Vivo en Chicago.', en: 'I live in Chicago.', say: 'BEE-boh en chee-KAH-goh', alt: ['Yo vivo en Chicago'], note: 'The -o ending already says “I”, so yo is optional.' },
    hablopoco: { es: 'Hablo un poco de español.', en: 'I speak a little Spanish.', say: 'AH-bloh oon POH-koh deh ehs-pah-NYOHL', alt: ['Yo hablo un poco de español', 'Hablo un poco español'] },
    noentiendo: { es: 'No entiendo', en: 'I don’t understand', say: 'noh en-TYEN-doh', alt: ['Yo no entiendo'], note: 'Put no in front of the verb to make it negative.' },
    // Hola 5: polite words and people
    porfavor: { es: 'Por favor', en: 'Please', say: 'por fah-BOR' },
    denada: { es: 'De nada', en: 'You’re welcome', say: 'deh NAH-dah', note: 'Word for word: “of nothing.”' },
    perdon: { es: 'Perdón', en: 'Sorry / Excuse me', say: 'pehr-DOHN', note: 'Use it to apologize or to get someone’s attention.' },
    conpermiso: { es: 'Con permiso', en: 'Excuse me (passing by)', say: 'kohn pehr-MEE-soh', note: 'Say it when you need to get past someone.' },
    amigo: { es: 'Es mi amigo.', en: 'He’s my friend.', say: 'ehs mee ah-MEE-goh', alt: ['Él es mi amigo'], note: 'Amigo for a man, amiga for a woman.' },
    hermana: { es: 'Es mi hermana.', en: 'She’s my sister.', say: 'ehs mee ehr-MAH-nah', alt: ['Ella es mi hermana'], note: 'Hermana is sister. Hermano is brother.' },

    // Café 1: drinks
    uncafe: { es: 'un café', en: 'a coffee', say: 'oon kah-FEH', note: 'Café is masculine: un café, el café.' },
    unte: { es: 'un té', en: 'a tea', say: 'oon TEH' },
    elagua: { es: 'el agua', en: 'the water', say: 'el AH-gwah', note: 'Agua is feminine but uses el because it starts with a stressed a: el agua fría.' },
    eljugo: { es: 'el jugo', en: 'the juice', say: 'el HOO-goh', alt: ['el zumo'], note: 'In Spain, juice is usually el zumo.' },
    laleche: { es: 'la leche', en: 'the milk', say: 'lah LEH-cheh', note: 'Leche ends in -e and is feminine: la leche.' },
    sinazucar: { es: 'sin azúcar', en: 'without sugar', say: 'seen ah-SOO-kar', note: 'Sin means without. Con means with.' },
    // Café 2: ordering
    quisiera: { es: 'Quisiera un café, por favor.', en: 'I’d like a coffee, please.', say: 'kee-SYEH-rah oon kah-FEH, por fah-BOR', alt: ['Yo quisiera un café, por favor'], note: 'Quisiera is a polite way to say “I would like”.' },
    parami: { es: 'Para mí, un té.', en: 'For me, a tea.', say: 'PAH-rah MEE, oon TEH' },
    algomas: { es: '¿Algo más?', en: 'Anything else?', say: 'AHL-goh MAHS', note: 'You will hear this from the person taking your order.' },
    nadamas: { es: 'Nada más, gracias.', en: 'Nothing else, thank you.', say: 'NAH-dah MAHS, GRAH-syahs' },
    parallevar: { es: 'para llevar', en: 'to go', say: 'PAH-rah yeh-BAR', note: 'The opposite is para comer aquí, “to eat here”.' },
    // Café 3: food
    elpan: { es: 'el pan', en: 'the bread', say: 'el PAHN' },
    elqueso: { es: 'el queso', en: 'the cheese', say: 'el KEH-soh', note: 'Que sounds like “keh”. The u is silent.' },
    lasopa: { es: 'la sopa', en: 'the soup', say: 'lah SOH-pah' },
    laensalada: { es: 'la ensalada', en: 'the salad', say: 'lah en-sah-LAH-dah' },
    sopacaliente: { es: 'La sopa está caliente.', en: 'The soup is hot.', say: 'lah SOH-pah ehs-TAH kah-LYEN-teh', note: 'Está, from estar, because hot is how the soup is right now.' },
    cafefrio: { es: 'El café está frío.', en: 'The coffee is cold.', say: 'el kah-FEH ehs-TAH FREE-oh', note: 'Frío matches el café. For la sopa it becomes fría.' },
    // Café 4: numbers and prices
    uno: { es: 'uno', en: 'one', say: 'OO-noh', note: 'Before a noun, uno shortens to un: un café.' },
    dos: { es: 'dos', en: 'two', say: 'dohs' },
    tres: { es: 'tres', en: 'three', say: 'trehs' },
    cuatro: { es: 'cuatro', en: 'four', say: 'KWAH-troh' },
    cinco: { es: 'cinco', en: 'five', say: 'SEEN-koh' },
    diez: { es: 'diez', en: 'ten', say: 'dyehs' },
    cuantocuesta: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', say: 'KWAHN-toh KWEHS-tah', alt: ['Cuánto es', 'Cuánto vale'] },
    // Café 5: paying and asking
    lacuenta: { es: 'La cuenta, por favor.', en: 'The bill, please.', say: 'lah KWEN-tah, por fah-BOR' },
    tarjeta: { es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', say: 'PWEH-doh pah-GAR kohn tar-HEH-tah', note: 'Puedo plus a verb asks “Can I…?”' },
    tienen: { es: '¿Tienen wifi?', en: 'Do you have wifi?', say: 'TYEH-nen WEE-fee', note: 'Spanish needs no word for “do”. The question tone is enough.' },
    elbano: { es: '¿Dónde está el baño?', en: 'Where is the bathroom?', say: 'DOHN-deh ehs-TAH el BAH-nyoh', note: 'In Spain you may also see los servicios or los aseos on signs.' },
    alergico: { es: 'Soy alérgico a las nueces.', en: 'I’m allergic to nuts.', say: 'soy ah-LEHR-hee-koh ah lahs NWEH-sehs', alt: ['Soy alérgica a las nueces', 'Yo soy alérgico a las nueces', 'Yo soy alérgica a las nueces'], note: 'A woman says alérgica. Nueces can mean walnuts in particular, so name the exact food if you have an allergy: el maní is peanut.' },

    // Ciudad 1: places
    laestacion: { es: '¿Dónde está la estación?', en: 'Where is the station?', say: 'DOHN-deh ehs-TAH lah ehs-tah-SYOHN', note: 'Estar for where a place is: ¿dónde está…?' },
    elbanco: { es: 'el banco', en: 'the bank', say: 'el BAHN-koh', note: 'Banco can also mean a bench.' },
    lafarmacia: { es: 'la farmacia', en: 'the pharmacy', say: 'lah far-MAH-syah' },
    elmercado: { es: 'el mercado', en: 'the market', say: 'el mehr-KAH-doh' },
    elmuseo: { es: 'el museo', en: 'the museum', say: 'el moo-SEH-oh' },
    busco: { es: 'Busco un hotel.', en: 'I’m looking for a hotel.', say: 'BOOS-koh oon oh-TEL', alt: ['Yo busco un hotel', 'Estoy buscando un hotel'], note: 'Buscar already includes “for”, so nothing extra is needed.' },
    // Ciudad 2: directions
    derecha: { es: 'a la derecha', en: 'to the right', say: 'ah lah deh-REH-chah', note: 'Derecha is right. Derecho is straight ahead. The last letter matters.' },
    izquierda: { es: 'a la izquierda', en: 'to the left', say: 'ah lah ees-KYEHR-dah' },
    derecho: { es: 'Siga derecho.', en: 'Go straight.', say: 'SEE-gah deh-REH-choh', alt: ['Siga recto', 'Siga todo recto', 'Sigue derecho', 'Sigue recto'], note: 'In Spain you will hear siga recto or todo recto.' },
    cerca: { es: 'Está cerca.', en: 'It’s nearby.', say: 'ehs-TAH SEHR-kah' },
    lejos: { es: 'No está lejos.', en: 'It’s not far.', say: 'noh ehs-TAH LEH-hohs' },
    esquina: { es: 'en la esquina', en: 'on the corner', say: 'en lah ehs-KEE-nah' },
    // Ciudad 3: transport
    elautobus: { es: 'el autobús', en: 'the bus', say: 'el ow-toh-BOOS', note: 'Names vary: camión in Mexico, guagua in the Caribbean and the Canary Islands, colectivo in Argentina. Autobús is widely understood.' },
    eltren: { es: 'el tren', en: 'the train', say: 'el TREHN' },
    unboleto: { es: 'un boleto', en: 'a ticket', say: 'oon boh-LEH-toh', alt: ['un billete', 'un pasaje'], note: 'In Spain, a travel ticket is un billete.' },
    laparada: { es: 'la parada', en: 'the stop', say: 'lah pah-RAH-dah' },
    tomo: { es: 'Tomo el tren.', en: 'I take the train.', say: 'TOH-moh el TREHN', alt: ['Yo tomo el tren', 'Cojo el tren'], note: 'Spain often says cojo el tren, but coger is vulgar in much of Latin America. Tomar is safe everywhere.' },
    vaal: { es: '¿Va al centro?', en: 'Does it go downtown?', say: 'bah ahl SEN-troh', note: 'A + el joins into al: va al centro.' },
    // Ciudad 4: time
    quehora: { es: '¿Qué hora es?', en: 'What time is it?', say: 'keh OH-rah ehs' },
    eslauna: { es: 'Es la una.', en: 'It’s one o’clock.', say: 'ehs lah OO-nah', note: 'One o’clock is singular: es la una. Every other hour is plural: son las dos.' },
    sonlastres: { es: 'Son las tres.', en: 'It’s three o’clock.', say: 'sohn lahs TREHS' },
    alasocho: { es: 'a las ocho', en: 'at eight o’clock', say: 'ah lahs OH-choh' },
    hoy: { es: 'hoy', en: 'today', say: 'oy' },
    manana: { es: 'mañana', en: 'tomorrow', say: 'mah-NYAH-nah', note: 'Mañana means tomorrow. La mañana means the morning.' },
    // Ciudad 5: getting help
    ayudar: { es: '¿Me puede ayudar?', en: 'Can you help me?', say: 'meh PWEH-deh ah-yoo-DAR', alt: ['Puede ayudarme', 'Me puedes ayudar'], note: 'Puede is the polite usted form, right for strangers.' },
    perdido: { es: 'Estoy perdido.', en: 'I’m lost.', say: 'ehs-TOY pehr-DEE-doh', alt: ['Estoy perdida', 'Yo estoy perdido', 'Yo estoy perdida'], note: 'A woman says perdida.' },
    hablaingles: { es: '¿Habla inglés?', en: 'Do you speak English?', say: 'AH-blah een-GLEHS', alt: ['Hablas inglés', 'Usted habla inglés'] },
    medico: { es: 'Necesito un médico.', en: 'I need a doctor.', say: 'neh-seh-SEE-toh oon MEH-dee-koh', alt: ['Yo necesito un médico', 'Necesito un doctor', 'Necesito una médica'] },
    policia: { es: 'Llame a la policía.', en: 'Call the police.', say: 'YAH-meh ah lah poh-lee-SEE-ah', alt: ['Llama a la policía'], note: 'The emergency number is 112 in Spain and 911 in Mexico. Check the number for the country you visit.' }
  },

  units: [
    {
      id: 'hola', title: 'Hola', theme: 'Greetings and introductions', scene: 'plaza',
      goal: 'Greet people, introduce yourself and be polite.',
      why: {
        travel: 'A greeting before a question goes a long way in shops, hotels and taxis.',
        conversation: 'These are the first two minutes of almost every conversation.',
        school: 'You will be able to introduce yourself in class.',
        work: 'You will be able to greet colleagues and customers politely.',
        general: 'Everything later in the course builds on these phrases.'
      },
      lessons: [
        {
          id: 'hola-1', title: 'Say hello and goodbye', goal: 'Greet someone at any time of day',
          tip: { title: 'Buenos or buenas?', body: 'Every Spanish noun is masculine or feminine, and describing words change to match. Día is masculine, so it takes buenos. Tarde and noche are feminine, so they take buenas.', pairs: [['Buenos días', 'Good morning'], ['Buenas tardes', 'Good afternoon']] },
          words: ['hola', 'buenosdias', 'buenastardes', 'buenasnoches', 'adios', 'hastaluego'],
          tasks: [
            { t: 'choose', i: 'hola', wrong: ['Goodbye', 'Thank you', 'Please'] },
            { t: 'listen', i: 'buenosdias', wrong: ['Buenas noches', 'Buenas tardes'] },
            { t: 'match', i: ['hola', 'buenosdias', 'adios', 'hastaluego'] },
            { t: 'fill', i: 'buenastardes', text: '___ tardes, señora.', en: 'Good afternoon, ma’am.', options: ['Buenas', 'Buenos', 'Bueno'], why: 'Tarde is feminine, so it takes buenas.' },
            { t: 'choose', i: 'hastaluego', wrong: ['Good morning', 'Nice to meet you', 'I’m well'] },
            { t: 'read', i: 'buenasnoches', lines: [['Rosa', 'Buenas noches, Leo.', 'Good night, Leo.'], ['Leo', 'Adiós, Rosa. Hasta luego.', 'Goodbye, Rosa. See you later.']], q: 'What are Rosa and Leo doing?', options: ['Saying goodbye', 'Meeting for the first time', 'Ordering food'], why: 'Adiós and hasta luego are both used when leaving.' },
            { t: 'type', i: 'adios' },
            { t: 'speak', i: 'buenosdias' }
          ]
        },
        {
          id: 'hola-2', title: 'Share your name', goal: 'Say your name and ask someone else’s',
          tip: { title: 'Two ways to say who you are', body: 'Me llamo and soy both work. Me llamo is “my name is”. Soy is simply “I am”. The double l in llamo sounds like the y in “yes”.', pairs: [['Me llamo Ana.', 'My name is Ana.'], ['Soy Marcos.', 'I’m Marcos.']] },
          words: ['mellamo', 'comotellamas', 'soy', 'muchogusto', 'ytu'],
          tasks: [
            { t: 'choose', i: 'mellamo', wrong: ['She is Ana.', 'Where is Ana?', 'Goodbye, Ana.'] },
            { t: 'fill', i: 'mellamo', text: 'Me ___ Ana.', en: 'My name is Ana.', options: ['llamo', 'llamas', 'soy'], why: 'Me goes with llamo. Te goes with llamas.' },
            { t: 'listen', i: 'comotellamas', wrong: ['¿Cómo estás?', '¿De dónde eres?'] },
            { t: 'build', i: 'comotellamas', extra: ['me', 'soy'] },
            { t: 'choose', i: 'muchogusto', wrong: ['Thank you very much', 'See you later', 'Good evening'] },
            { t: 'read', i: 'ytu', lines: [['Marcos', 'Hola, soy Marcos. ¿Y tú?', 'Hi, I’m Marcos. And you?'], ['Elena', 'Me llamo Elena. Mucho gusto.', 'My name is Elena. Nice to meet you.']], q: 'What does Marcos want to know?', options: ['Elena’s name', 'Elena’s age', 'Where Elena lives'], why: '¿Y tú? turns the topic back to the other person. Here the topic is names.' },
            { t: 'match', i: ['soy', 'comotellamas', 'muchogusto', 'ytu'] },
            { t: 'type', i: 'muchogusto' },
            { t: 'speak', i: 'comotellamas' }
          ]
        },
        {
          id: 'hola-3', title: 'Ask how someone is', goal: 'Ask “how are you?” and give an honest answer',
          tip: { title: 'Meet estar', body: 'Spanish has two verbs for “to be”. Estar is for how someone feels or where something is. You say estoy for “I am” and estás for “you are”.', pairs: [['Estoy bien.', 'I’m well.'], ['¿Cómo estás?', 'How are you?']] },
          words: ['comoestas', 'bien', 'muybien', 'masomenos', 'cansado', 'gracias'],
          tasks: [
            { t: 'choose', i: 'comoestas', wrong: ['Hi, what’s your name?', 'Hi, where are you?', 'Hi, nice to meet you.'] },
            { t: 'match', i: ['bien', 'muybien', 'masomenos', 'gracias'] },
            { t: 'fill', i: 'bien', text: '___ bien, gracias.', en: 'I’m well, thank you.', options: ['Estoy', 'Estás', 'Soy'], why: 'Estar tells how you feel, and estoy is the “I” form.' },
            { t: 'listen', i: 'masomenos', wrong: ['Muy bien', 'Mucho gusto'] },
            { t: 'build', i: 'comoestas', extra: ['soy', 'llamas'] },
            { t: 'fill', i: 'cansado', text: 'Laura está ___.', en: 'Laura is tired.', options: ['cansada', 'cansado', 'cansar'], why: 'Laura is a woman, so the adjective ends in -a.' },
            { t: 'read', i: 'cansado', lines: [['Inés', 'Hola, Tomás. ¿Cómo estás?', 'Hi, Tomás. How are you?'], ['Tomás', 'Más o menos. Estoy cansado.', 'So-so. I’m tired.']], q: 'How is Tomás?', options: ['A bit tired', 'Very well', 'Lost'] },
            { t: 'type', i: 'gracias' },
            { t: 'speak', i: 'comoestas' }
          ]
        },
        {
          id: 'hola-4', title: 'Say where you’re from', goal: 'Talk about home and the languages you speak',
          tip: { title: 'Ser or estar?', body: 'Use ser for who you are and where you come from: soy de Canadá. Use estar for how you feel and where you are now: estoy bien, estoy en casa.', pairs: [['Soy de Canadá.', 'I’m from Canada.'], ['Estoy en Canadá.', 'I’m in Canada right now.']] },
          words: ['soyde', 'dedonde', 'vivoen', 'hablopoco', 'noentiendo'],
          tasks: [
            { t: 'choose', i: 'dedonde', wrong: ['Where do you live?', 'How are you?', 'Where is the hotel?'] },
            { t: 'fill', i: 'soyde', text: '___ de Canadá.', en: 'I’m from Canada.', options: ['Soy', 'Estoy', 'Eres'], why: 'Ser is for origin. Estoy en Canadá would mean you are there now.' },
            { t: 'listen', i: 'vivoen', wrong: ['Soy de Chicago.', 'Estoy en Chicago.'] },
            { t: 'build', i: 'hablopoco', extra: ['soy', 'es'] },
            { t: 'choose', i: 'noentiendo', wrong: ['I don’t live here', 'I’m not tired', 'I don’t speak'] },
            { t: 'fill', i: 'hablopoco', text: 'Yo ___ español.', en: 'I speak Spanish.', options: ['hablo', 'hablas', 'habla'], why: 'For regular verbs like hablar: yo hablo, tú hablas, ella habla.' },
            { t: 'read', i: 'soyde', lines: [['Pilar', '¿De dónde eres?', 'Where are you from?'], ['Sam', 'Soy de Canadá, pero vivo en Chicago.', 'I’m from Canada, but I live in Chicago.']], q: 'Where does Sam live now?', options: ['In Chicago', 'In Canada', 'In Spain'], why: 'Vivo en tells you where he lives. Soy de tells you where he is from.' },
            { t: 'type', i: 'noentiendo' },
            { t: 'speak', i: 'hablopoco' }
          ]
        },
        {
          id: 'hola-5', title: 'Be polite, meet the family', goal: 'Use polite words and introduce people',
          tip: { title: 'Mi works for everyone', body: 'Mi means “my” for one person or thing, and it doesn’t change for gender. The noun does: mi hermano, mi hermana.', pairs: [['mi amigo', 'my friend (a man)'], ['mi amiga', 'my friend (a woman)']] },
          words: ['porfavor', 'denada', 'perdon', 'conpermiso', 'amigo', 'hermana'],
          tasks: [
            { t: 'match', i: ['porfavor', 'denada', 'perdon', 'conpermiso'] },
            { t: 'choose', i: 'denada', wrong: ['Thank you', 'Nothing else', 'Excuse me'] },
            { t: 'listen', i: 'perdon', wrong: ['Por favor', 'Con permiso'] },
            { t: 'fill', i: 'hermana', text: 'Es mi ___.', en: 'She’s my sister.', options: ['hermana', 'hermano', 'amigo'], why: 'Sister is hermana, with -a. Brother is hermano.' },
            { t: 'build', i: 'amigo', extra: ['una', 'soy'] },
            { t: 'read', i: 'conpermiso', lines: [['Nora', 'Con permiso, por favor.', 'Excuse me, please.'], ['Hugo', '¡Perdón! Sí, claro.', 'Sorry! Yes, of course.']], q: 'What does Nora want?', options: ['To get past Hugo', 'To thank Hugo', 'To meet Hugo'], why: 'Con permiso is what you say when you need to pass.' },
            { t: 'type', i: 'porfavor' },
            { t: 'speak', i: 'hermana' }
          ]
        }
      ]
    },
    {
      id: 'cafe', title: 'En el café', theme: 'Food, drinks and ordering', scene: 'cafe',
      goal: 'Order food and drinks, ask prices and pay.',
      why: {
        travel: 'You will be able to order, pay and find the bathroom without English.',
        conversation: 'Meeting for coffee is an easy first chance to use your Spanish.',
        school: 'Food words are a simple way to practice gender and articles.',
        work: 'You will be able to handle a coffee with a client or colleague.',
        general: 'Food words come up every day, so they stick quickly.'
      },
      lessons: [
        {
          id: 'cafe-1', title: 'Name some drinks', goal: 'Recognize common drinks and say how you take them',
          tip: { title: 'El, la, un, una', body: 'El and la both mean “the”. Un and una both mean “a”. Use el and un with masculine nouns, la and una with feminine ones. It helps to learn each noun together with its article.', pairs: [['el café, un café', 'the coffee, a coffee'], ['la leche', 'the milk']] },
          words: ['uncafe', 'unte', 'elagua', 'eljugo', 'laleche', 'sinazucar'],
          tasks: [
            { t: 'match', i: ['uncafe', 'unte', 'elagua', 'eljugo'] },
            { t: 'choose', i: 'laleche', wrong: ['the juice', 'the sugar', 'the bread'] },
            { t: 'fill', i: 'uncafe', text: '___ café con leche', en: 'a coffee with milk', options: ['un', 'una', 'la'], why: 'Café is masculine, so “a coffee” is un café.' },
            { t: 'listen', i: 'eljugo', wrong: ['el agua', 'el queso'] },
            { t: 'choose', i: 'sinazucar', wrong: ['with sugar', 'without milk', 'with ice'] },
            { t: 'build', i: 'sinazucar', es: 'Un té sin azúcar', en: 'A tea without sugar', extra: ['con', 'una'] },
            { t: 'type', i: 'elagua' },
            { t: 'speak', i: 'uncafe' }
          ]
        },
        {
          id: 'cafe-2', title: 'Place an order', goal: 'Order politely and answer the server',
          tip: { title: 'Order with quisiera', body: 'Quisiera means “I would like” and is polite anywhere. You can also start with para mí, “for me”. Quiero, “I want”, is correct too, just more direct.', pairs: [['Quisiera un café, por favor.', 'I’d like a coffee, please.'], ['Para mí, un té.', 'For me, a tea.']] },
          words: ['quisiera', 'parami', 'algomas', 'nadamas', 'parallevar'],
          tasks: [
            { t: 'choose', i: 'quisiera', wrong: ['I have a coffee, thank you.', 'Where is the café, please?', 'The coffee is cold.'] },
            { t: 'build', i: 'quisiera', extra: ['una', 'gracias'] },
            { t: 'listen', i: 'algomas', wrong: ['Nada más', 'Más o menos'] },
            { t: 'fill', i: 'parami', text: 'Para ___, un té.', en: 'For me, a tea.', options: ['mí', 'yo', 'tú'], why: 'After para, “me” is mí, with an accent.' },
            { t: 'match', i: ['algomas', 'nadamas', 'parallevar', 'parami'] },
            { t: 'read', i: 'parallevar', lines: [['Mesera', 'Buenos días. ¿Qué desea?', 'Good morning. What would you like?'], ['Omar', 'Quisiera un café para llevar.', 'I’d like a coffee to go.'], ['Mesera', '¿Algo más?', 'Anything else?'], ['Omar', 'Nada más, gracias.', 'Nothing else, thank you.']], q: 'Where will Omar drink his coffee?', options: ['Somewhere else', 'At a table in the café', 'He isn’t having coffee'], why: 'Para llevar means “to go”.' },
            { t: 'type', i: 'parallevar' },
            { t: 'speak', i: 'quisiera' }
          ]
        },
        {
          id: 'cafe-3', title: 'Talk about food', goal: 'Name foods and say if they are hot or cold',
          tip: { title: 'Adjectives match the noun', body: 'Frío becomes fría with a feminine noun. Adjectives ending in -e, like caliente, stay the same for both.', pairs: [['El café está frío.', 'The coffee is cold.'], ['La sopa está fría.', 'The soup is cold.']] },
          words: ['elpan', 'elqueso', 'lasopa', 'laensalada', 'sopacaliente', 'cafefrio'],
          tasks: [
            { t: 'match', i: ['elpan', 'elqueso', 'lasopa', 'laensalada'] },
            { t: 'listen', i: 'elqueso', wrong: ['el pan', 'el jugo'] },
            { t: 'choose', i: 'sopacaliente', wrong: ['The soup is cold.', 'The coffee is hot.', 'The soup is for me.'] },
            { t: 'fill', i: 'cafefrio', text: 'La sopa está ___.', en: 'The soup is cold.', options: ['fría', 'frío', 'fríos'], why: 'Sopa is feminine, so frío becomes fría.' },
            { t: 'build', i: 'cafefrio', extra: ['la', 'fría'] },
            { t: 'fill', i: 'sopacaliente', text: 'La sopa ___ caliente.', en: 'The soup is hot.', options: ['está', 'es', 'soy'], why: 'Use estar for how something is right now.' },
            { t: 'type', i: 'elpan' },
            { t: 'speak', i: 'sopacaliente' }
          ]
        },
        {
          id: 'cafe-4', title: 'Count and ask prices', goal: 'Use small numbers and understand a price',
          tip: { title: 'Count to ten', body: 'Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. This lesson practices six of them.', pairs: [['¿Cuánto cuesta?', 'How much does it cost?'], ['Cuesta cinco pesos.', 'It costs five pesos.']] },
          words: ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'diez', 'cuantocuesta'],
          tasks: [
            { t: 'match', i: ['uno', 'dos', 'tres', 'cuatro', 'cinco'] },
            { t: 'choose', i: 'cuantocuesta', wrong: ['How many are there?', 'What time is it?', 'Can I pay by card?'] },
            { t: 'listen', i: 'diez', wrong: ['dos', 'tres'] },
            { t: 'fill', i: 'dos', text: '___ cafés, por favor.', en: 'Two coffees, please.', options: ['Dos', 'Diez', 'Un'], why: 'Dos is two. Café adds -s for more than one.' },
            { t: 'build', i: 'cuantocuesta', es: '¿Cuánto cuesta el jugo?', en: 'How much does the juice cost?', extra: ['la', 'cuenta'] },
            { t: 'read', i: 'cinco', lines: [['Lucía', '¿Cuánto cuesta la sopa?', 'How much does the soup cost?'], ['Mesero', 'La sopa cuesta diez pesos y el pan, cinco.', 'The soup costs ten pesos and the bread, five.']], q: 'How much is the bread?', options: ['Five pesos', 'Ten pesos', 'Fifteen pesos'] },
            { t: 'type', i: 'cuatro' },
            { t: 'type', i: 'cinco' },
            { t: 'speak', i: 'cuantocuesta' }
          ]
        },
        {
          id: 'cafe-5', title: 'Pay and ask questions', goal: 'Ask for the bill and other useful things',
          tip: { title: 'Asking a question', body: 'Many yes-or-no questions use the same words as a statement. Your voice rises at the end, and in writing you add ¿ and ?.', pairs: [['Tienen wifi.', 'They have wifi.'], ['¿Tienen wifi?', 'Do you have wifi?']] },
          words: ['lacuenta', 'tarjeta', 'tienen', 'elbano', 'alergico'],
          tasks: [
            { t: 'choose', i: 'lacuenta', wrong: ['The menu, please.', 'A table, please.', 'The coffee, please.'] },
            { t: 'build', i: 'tarjeta', extra: ['sin', 'puede'] },
            { t: 'listen', i: 'elbano', wrong: ['¿Dónde está el banco?', '¿Dónde está el pan?'], why: 'Baño has ñ, which sounds like the “ny” in canyon. Banco has a plain n and a hard c.' },
            { t: 'match', i: ['lacuenta', 'tarjeta', 'tienen', 'elbano'] },
            { t: 'fill', i: 'tienen', text: '¿___ leche sin lactosa?', en: 'Do you have lactose-free milk?', options: ['Tienen', 'Tengo', 'Están'], why: 'Tienen asks the staff what they have. Tengo means “I have”.' },
            { t: 'choose', i: 'alergico', wrong: ['I’d like some nuts.', 'I don’t like nuts.', 'I’m tired of nuts.'] },
            { t: 'fill', i: 'alergico', text: '___ alérgico a las nueces.', en: 'I’m allergic to nuts.', options: ['Soy', 'Estoy', 'Tengo'], why: 'An allergy describes you in general, so use ser: soy.' },
            { t: 'type', i: 'lacuenta' },
            { t: 'speak', i: 'elbano' }
          ]
        }
      ]
    },
    {
      id: 'ciudad', title: 'Por la ciudad', theme: 'Directions, places and transportation', scene: 'ciudad',
      goal: 'Find places, take transport and ask for help.',
      why: {
        travel: 'You will be able to find the station, buy a ticket and ask for help.',
        conversation: 'You will be able to describe where things are and arrange to meet.',
        school: 'Places and time are useful for talking about your day.',
        work: 'You will be able to get to a meeting and arrive on time.',
        general: 'Asking the way is good practice in listening as well as speaking.'
      },
      lessons: [
        {
          id: 'ciudad-1', title: 'Find places in town', goal: 'Ask where something is',
          tip: { title: '¿Dónde está…?', body: 'Add any place to ¿dónde está…? and you can find your way. Places use estar because you are asking about location.', pairs: [['¿Dónde está la estación?', 'Where is the station?'], ['¿Dónde está el museo?', 'Where is the museum?']] },
          words: ['laestacion', 'elbanco', 'lafarmacia', 'elmercado', 'elmuseo', 'busco'],
          tasks: [
            { t: 'match', i: ['elbanco', 'lafarmacia', 'elmercado', 'elmuseo'] },
            { t: 'choose', i: 'laestacion', wrong: ['When is the train?', 'Is this the station?', 'Where is the street?'] },
            { t: 'fill', i: 'laestacion', text: '¿Dónde ___ la estación?', en: 'Where is the station?', options: ['está', 'es', 'son'], why: 'Location takes estar: ¿dónde está…?' },
            { t: 'listen', i: 'elmercado', wrong: ['el museo', 'el banco'] },
            { t: 'build', i: 'busco', extra: ['una', 'para'] },
            { t: 'read', i: 'lafarmacia', lines: [['Vera', 'Perdón, busco una farmacia.', 'Excuse me, I’m looking for a pharmacy.'], ['Señor', 'Hay una farmacia en el mercado.', 'There is a pharmacy in the market.']], q: 'Where should Vera go?', options: ['To the market', 'To the station', 'To the museum'], why: 'Hay means “there is” or “there are”.' },
            { t: 'type', i: 'elmuseo' },
            { t: 'speak', i: 'laestacion' }
          ]
        },
        {
          id: 'ciudad-2', title: 'Follow directions', goal: 'Understand left, right, straight and near',
          tip: { title: 'Derecha and derecho', body: 'These two look almost the same but send you different ways. A la derecha is “to the right”. Derecho is “straight ahead”. Listen for the last vowel.', pairs: [['a la derecha', 'to the right'], ['Siga derecho.', 'Go straight.']] },
          words: ['derecha', 'izquierda', 'derecho', 'cerca', 'lejos', 'esquina'],
          tasks: [
            { t: 'match', i: ['derecha', 'izquierda', 'derecho', 'esquina'] },
            { t: 'listen', i: 'izquierda', wrong: ['a la derecha', 'en la esquina'] },
            { t: 'fill', i: 'derecho', text: 'Siga ___.', en: 'Go straight.', options: ['derecho', 'derecha', 'izquierda'], why: 'With -o it means straight ahead. With -a it means right.' },
            { t: 'choose', i: 'lejos', wrong: ['It’s far away.', 'It’s not here.', 'It’s not open.'] },
            { t: 'build', i: 'esquina', es: 'El banco está en la esquina.', en: 'The bank is on the corner.', extra: ['es', 'el'] },
            { t: 'read', i: 'derecha', lines: [['Iván', '¿Dónde está el museo?', 'Where is the museum?'], ['Señora', 'Siga derecho. Está a la derecha, cerca del banco.', 'Go straight. It’s on the right, near the bank.']], q: 'Where is the museum?', options: ['On the right, near the bank', 'On the left, near the bank', 'Far from the bank'], why: 'A la derecha is “on the right”, and cerca de is “near”.' },
            { t: 'type', i: 'cerca' },
            { t: 'type', i: 'izquierda' },
            { t: 'speak', i: 'derecho' }
          ]
        },
        {
          id: 'ciudad-3', title: 'Take the bus or train', goal: 'Buy a ticket and check where it goes',
          tip: { title: 'Verbs ending in -ar', body: 'Tomar means “to take”. Drop -ar and add the ending: yo tomo, tú tomas, él or ella toma. Hablar works the same way.', pairs: [['Tomo el tren.', 'I take the train.'], ['¿Tomas el autobús?', 'Do you take the bus?']] },
          words: ['elautobus', 'eltren', 'unboleto', 'laparada', 'tomo', 'vaal'],
          tasks: [
            { t: 'match', i: ['elautobus', 'eltren', 'unboleto', 'laparada'] },
            { t: 'choose', i: 'vaal', wrong: ['Is it in the center?', 'Where is downtown?', 'Do you live downtown?'] },
            { t: 'fill', i: 'tomo', text: 'Yo ___ el tren.', en: 'I take the train.', options: ['tomo', 'tomas', 'toma'], why: 'The “I” form of an -ar verb ends in -o.' },
            { t: 'listen', i: 'unboleto', wrong: ['un baño', 'un banco'] },
            { t: 'build', i: 'unboleto', es: 'Quisiera un boleto para el tren.', en: 'I’d like a ticket for the train.', extra: ['una', 'la'] },
            { t: 'fill', i: 'vaal', text: '¿El autobús va ___ centro?', en: 'Does the bus go downtown?', options: ['al', 'a la', 'el'], why: 'A + el always joins into al.' },
            { t: 'read', i: 'laparada', lines: [['Dani', 'Perdón, ¿dónde está la parada?', 'Excuse me, where is the stop?'], ['Rita', '¿Del autobús? Está en la esquina.', 'The bus stop? It’s on the corner.']], q: 'What is Dani looking for?', options: ['The bus stop', 'The train station', 'A ticket'], why: 'Del joins de + el: la parada del autobús.' },
            { t: 'type', i: 'eltren' },
            { t: 'speak', i: 'vaal' }
          ]
        },
        {
          id: 'ciudad-4', title: 'Tell the time', goal: 'Ask the time and say when something happens',
          tip: { title: 'Es la, son las', body: 'One o’clock is singular: es la una. All other hours are plural: son las dos, son las tres. To say when something happens, use a las.', pairs: [['Son las tres.', 'It’s three o’clock.'], ['a las tres', 'at three o’clock']] },
          words: ['quehora', 'eslauna', 'sonlastres', 'alasocho', 'hoy', 'manana'],
          tasks: [
            { t: 'choose', i: 'quehora', wrong: ['What day is it?', 'When does it open?', 'How much is it?'] },
            { t: 'fill', i: 'eslauna', text: '___ la una.', en: 'It’s one o’clock.', options: ['Es', 'Son', 'Está'], why: 'Only one o’clock is singular, so it takes es.' },
            { t: 'listen', i: 'sonlastres', wrong: ['Son las diez.', 'Son las dos.'] },
            { t: 'match', i: ['hoy', 'manana', 'alasocho', 'quehora'] },
            { t: 'build', i: 'alasocho', es: 'El tren sale a las ocho.', en: 'The train leaves at eight o’clock.', extra: ['son', 'la'] },
            { t: 'read', i: 'manana', lines: [['Gael', '¿Tomas el tren hoy?', 'Are you taking the train today?'], ['Mía', 'No, mañana a las ocho.', 'No, tomorrow at eight.']], q: 'When is Mía’s train?', options: ['Tomorrow at eight', 'Today at eight', 'Tomorrow at three'] },
            { t: 'type', i: 'hoy' },
            { t: 'speak', i: 'quehora' }
          ]
        },
        {
          id: 'ciudad-5', title: 'Ask for help', goal: 'Get help if you are lost or something goes wrong',
          tip: { title: 'Polite with strangers', body: 'With people you don’t know, use the usted form: ¿me puede ayudar?, ¿habla inglés? With friends, use tú: ¿me puedes ayudar? In Argentina and some other places you will hear vos in place of tú.', pairs: [['¿Habla inglés?', 'Do you speak English? (polite)'], ['¿Hablas inglés?', 'Do you speak English? (friendly)']] },
          words: ['ayudar', 'perdido', 'hablaingles', 'medico', 'policia'],
          tasks: [
            { t: 'choose', i: 'ayudar', wrong: ['Can I help you?', 'Where are you going?', 'Do you speak English?'] },
            { t: 'match', i: ['ayudar', 'perdido', 'hablaingles', 'medico'] },
            { t: 'fill', i: 'perdido', text: '___ perdido.', en: 'I’m lost.', options: ['Estoy', 'Soy', 'Tengo'], why: 'Being lost is a temporary state, so use estar.' },
            { t: 'listen', i: 'medico', wrong: ['Necesito un boleto.', 'Necesito un taxi.'] },
            { t: 'build', i: 'policia', extra: ['el', 'llamo'] },
            { t: 'read', i: 'hablaingles', lines: [['Kate', 'Perdón, ¿habla inglés?', 'Excuse me, do you speak English?'], ['Agente', 'No, pero hablo despacio. ¿Está perdida?', 'No, but I’ll speak slowly. Are you lost?'], ['Kate', 'Sí. Busco la estación.', 'Yes. I’m looking for the station.']], q: 'What does Kate need?', options: ['The way to the station', 'A doctor', 'A police report'] },
            { t: 'type', i: 'medico' },
            { t: 'speak', i: 'ayudar' }
          ]
        }
      ]
    }
  ],

  // Named on the Learn screen as future units. Give one lessons and move it into
  // `units` to make it playable.
  planned: ['Family and everyday routines', 'Shopping and useful questions', 'School, work and hobbies'],

  // Optional check during onboarding: two questions per unit, easiest first.
  placement: [
    { unit: 0, task: { t: 'choose', i: 'comotellamas', wrong: ['How are you?', 'Where are you from?', 'What time is it?'] } },
    { unit: 0, task: { t: 'fill', i: 'soyde', text: '___ de Canadá.', en: 'I’m from Canada.', options: ['Soy', 'Estoy', 'Eres'] } },
    { unit: 1, task: { t: 'choose', i: 'nadamas', wrong: ['Anything else?', 'You’re welcome.', 'The bill, please.'] } },
    { unit: 1, task: { t: 'fill', i: 'cafefrio', text: 'La sopa está ___.', en: 'The soup is cold.', options: ['fría', 'frío', 'fríos'] } },
    { unit: 2, task: { t: 'choose', i: 'derecho', wrong: ['Turn right.', 'Turn left.', 'It’s on the right.'] } },
    { unit: 2, task: { t: 'fill', i: 'eslauna', text: '___ la una.', en: 'It’s one o’clock.', options: ['Es', 'Son', 'Está'] } }
  ],

  // Words that keep their capital letter in word tiles.
  proper: ['Ana', 'Marcos', 'Canadá', 'Chicago']
};
