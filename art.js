/* LinguaTrail artwork: hand-drawn SVG scenes, the trail guide and icons. */
window.ART = (() => {
  /* Tomillo, the trail guide: a small brown burro with a striped blanket. */
  const burro = (x = 0, y = 0, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
    <ellipse cx="104" cy="196" rx="86" ry="7" fill="#062f31" opacity=".28"/>
    <path d="M30 98c-13 6-17 22-14 40" fill="none" stroke="#6b4a3a" stroke-width="6" stroke-linecap="round"/><path d="M11 132c-3 10 0 18 5 22 5-5 8-13 5-22z" fill="#3c2620"/>
    <path d="M44 128h18l-2 66H46zM124 128h18l-2 66h-14z" fill="#6b4a3a"/>
    <path d="M26 104c0-24 20-32 48-32h50c20 0 32 14 32 34 0 26-18 38-44 38H66c-26 0-40-14-40-40z" fill="#9a6d54"/>
    <path d="M28 118c6 17 20 26 38 26h46c24 0 41-10 44-32-14 12-32 15-54 15-30 0-54 0-74-9z" fill="#7d5644"/>
    <path d="M58 130h19l-2 64H61zM108 130h19l-2 64h-14z" fill="#9a6d54"/>
    <path d="M45 186h15v9H45zM61 186h15v9H61zM111 186h15v9h-15zM126 186h14v9h-14z" fill="#3c2620"/>
    <path d="M118 96c6-26 14-42 26-54l28 22c-8 14-12 30-16 50z" fill="#9a6d54"/>
    <path d="M116 88c6-22 14-38 24-50l8 5c-10 14-16 30-20 48z" fill="#3c2620"/>
    <path d="M142 42C130 26 126 6 131-6c14 4 25 20 27 40z" fill="#7d5644"/><path d="M144 36c-7-11-10-22-9-32 8 5 14 16 16 28z" fill="#e8a59a"/>
    <path d="M140 52c2-16 16-24 32-20 16 3 24 14 32 27 6 10 7 24-6 28-10 3-18-2-28-6-18-4-32-10-30-29z" fill="#9a6d54"/>
    <path d="M160 34C156 14 162-4 173-14c10 11 13 32 5 50z" fill="#9a6d54"/><path d="M165 28c-2-13 1-24 7-32 5 9 6 21 2 32z" fill="#f3b8ab"/>
    <path d="M184 58c12-3 20 3 23 12 3 10-3 17-12 18-9 0-17-5-19-13-1-8 2-15 8-17z" fill="#ecd9c6"/>
    <path d="M202 68c2 0 3 1 3 3" fill="none" stroke="#3c2620" stroke-width="3" stroke-linecap="round"/><path d="M184 78c5 4 11 4 15 1" fill="none" stroke="#3c2620" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="169" cy="51" r="5" fill="#2a1814"/><circle cx="171" cy="49" r="1.7" fill="#fff"/>
    <path d="M62 71h50l6 46c-20 6-42 6-62 0z" fill="#c2185b"/><path d="M61 82h52l1.300 9H60zM59 98h56l1.300 8H58z" fill="#ffb81c"/><path d="M60 92h55v4H60z" fill="#fff"/>
    <path d="M56 117l2 8 5-6 4 8 5-7 5 8 5-7 5 7 5-7 5 8 5-8 5 7 5-8 5 5 1-8c-20 6-42 6-62 0z" fill="#ffb81c"/>
  </g>`;

  const post = (x, y, k, words) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 0h12v150H-6z" fill="#7d5644"/><path d="M0 0h6v150H0z" fill="#5c3d30"/>${words.map(([t, dir], i) => `<g transform="translate(0 ${10 + i * 34})"><path d="${dir > 0 ? 'M-46-12h88l16 14-16 14h-88z' : 'M46-12h-88l-16 14 16 14h88z'}" fill="${i % 2 ? '#ffb81c' : '#fff'}"/><text x="${dir > 0 ? 0 : -2}" y="8" text-anchor="middle" font-family="Sansita,Georgia,serif" font-weight="700" font-size="18" fill="#0b3b3e">${t}</text></g>`).join('')}</g>`;

  const defs = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const agave = (x, y, k, c = '#2f8f7a') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-26-8-44-26-50-48-26-40-10-24 0 0zM0 0C26-8 44-26 50-48 26-40 10-24 0 0z" fill="${c}"/><path d="M0 0C-18-18-26-42-22-66-6-48 2-24 0 0zM0 0C18-18 26-42 22-66 6-48-2-24 0 0z" fill="#46ab90"/><path d="M0 0C-8-26-8-52 0-76 8-52 8-26 0 0z" fill="#6cc7a8"/></g>`;

  const S = {
    /* Opening scene: a trail over the hills at first light */
    trail: () => `<svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs('sk', '#ffd267', '#ff9f7a')}
      <path fill="url(#sk)" d="M0 0h800v620H0z"/><circle cx="560" cy="210" r="74" fill="#fff3cf"/>
      <path d="M0 330l90-70 70 40 110-120 90 90 70-50 120 110 90-70 160 110v250H0z" fill="#d9698a"/><path d="M270 180l90 90-40 8-34-26-34 34-44-26z" fill="#ffe3d6"/>
      <path d="M0 400c120-70 210-40 320-20s200-80 480-40v280H0z" fill="#8e3a6b"/>
      <path d="M0 470c160-60 300-50 430-20s250-30 370-20v190H0z" fill="#13666a"/>
      <path d="M0 540c200-60 420-60 800-10v90H0z" fill="#0b4f52"/>
      <path d="M470 368c60 22 20 40-30 56s-70 30 10 52 60 50-60 80-130 40-140 64h250c10-26 40-40 90-66s30-68-50-88-60-34 0-52 40-38-70-46z" fill="#ffe9b8"/>
      <path d="M470 368c60 22 20 40-30 56s-70 30 10 52 60 50-60 80-130 40-140 64h40c14-24 70-36 150-66s70-58-20-80-70-32-10-50 60-36 60-56z" fill="#f2c77b"/>
      ${agave(80, 560, 1.1)}${agave(700, 590, 1.3)}${agave(178, 602, .8)}
      ${post(588, 336, 1.05, [['Hola', 1], ['Café', -1], ['Ciudad', 1]])}${burro(150, 352, 1.12)}</svg>`,
    /* Hola: a painted plaza */
    plaza: () => `<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs('pz', '#8fd6e8', '#e4f6f2')}
      <path fill="url(#pz)" d="M0 0h800v340H0z"/><circle cx="690" cy="66" r="34" fill="#ffd267"/>
      <path d="M0 120h190v180H0z" fill="#ffb81c"/><path d="M190 90h170v210H190z" fill="#e0457f"/><path d="M360 126h150v174H360z" fill="#fff"/><path d="M510 100h160v200H510z" fill="#1f8a8c"/><path d="M670 134h130v166H670z" fill="#ff8e6e"/>
      <path d="M0 108h196v16H0zM184 78h182v16H184zM356 114h158v16H356zM504 88h172v16H504zM666 122h134v16H666z" fill="#0b3b3e" opacity=".85"/>
      ${[[40, 170, '#0b4f52'], [118, 170, '#0b4f52'], [216, 142, '#fff'], [296, 142, '#fff'], [386, 172, '#c2185b'], [452, 172, '#c2185b'], [540, 150, '#ffd267'], [612, 150, '#ffd267'], [704, 182, '#fff']].map(([x, y, c]) => `<path d="M${x} ${y + 14}a16 16 0 0132 0v36h-32z" fill="${c}"/><path d="M${x + 16} ${y - 2}v52" stroke="#0b3b3e" stroke-width="2.500" opacity=".45"/><path d="M${x - 4} ${y + 50}h40v5h-40z" fill="#0b3b3e" opacity=".6"/>`).join('')}
      <path d="M76 300v-46a20 20 0 0140 0v46zM258 300v-54a22 22 0 0144 0v54zM568 300v-52a22 22 0 0144 0v52z" fill="#0b3b3e"/>
      <path d="M0 292h800v48H0z" fill="#f4dcae"/><path d="M0 292h800v8H0z" fill="#d9b67c"/>
      <path d="M0 46Q200 96 400 46T800 46" fill="none" stroke="#0b3b3e" stroke-width="2"/>
      ${Array.from({ length: 15 }, (_, i) => { const x = 14 + i * 54, y = 48 + (i < 7.5 ? Math.sin(i / 7.4 * Math.PI) * 24 : -Math.sin((i - 7.4) / 7.400 * Math.PI) * 24); return `<path d="M${x} ${y}h32v26l-8 7-8-7-8 7-8-7z" fill="${['#c2185b', '#ffb81c', '#0b7a7d', '#fff'][i % 4]}"/><circle cx="${x + 16}" cy="${y + 13}" r="4.500" fill="#e4f6f2"/>`; }).join('')}
      <g transform="translate(418 312)"><path d="M-62 0h124l-10-26H-52z" fill="#13666a"/><path d="M-66-30h132v8H-66z" fill="#8fd6e8"/><path d="M-7-72H7v44H-7z" fill="#13666a"/><path d="M-26-76h52l-8 12h-36z" fill="#0b4f52"/><path d="M-22-74c-12 10-14 26-14 42M22-74c12 10 14 26 14 42M0-78v-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
      ${burro(492, 198, .6)}</svg>`,
    /* En el café: counter, cups and pastries */
    cafe: () => `<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs('cf', '#a3174e', '#c2185b')}
      <path fill="url(#cf)" d="M0 0h800v340H0z"/>
      <path d="M60 60h280v12H60zM60 140h280v12H60z" fill="#7d2145"/>
      ${[[84, '#ffb81c'], [132, '#8fd6e8'], [180, '#fff'], [228, '#46ab90'], [276, '#ffb81c']].map(([x, c]) => `<path d="M${x} 28h34v32h-34z" fill="${c}"/><path d="M${x - 2} 22h38v8h-38z" fill="#0b3b3e"/>`).join('')}
      ${[88, 146, 204, 262].map((x, i) => `<path d="M${x} 108h42v18a14 14 0 01-14 14h-14a14 14 0 01-14-14z" fill="${i % 2 ? '#fff' : '#ffd267'}"/><path d="M${x + 42} 114h6a8 8 0 010 16h-6" fill="none" stroke="${i % 2 ? '#fff' : '#ffd267'}" stroke-width="5"/>`).join('')}
      <path d="M420 34h300v136H420z" fill="#0b3b3e"/><path d="M420 34h300v136H420z" fill="none" stroke="#ffb81c" stroke-width="7"/>
      <g font-family="Sansita,Georgia,serif" font-size="23" fill="#fff"><text x="446" y="76">café</text><text x="446" y="110">té</text><text x="446" y="144">jugo</text><g fill="#ffd267" text-anchor="end"><text x="694" y="76">3 pesos</text><text x="694" y="110">2 pesos</text><text x="694" y="144">5 pesos</text></g></g>
      <path d="M0 262h800v78H0z" fill="#0b4f52"/><path d="M0 250h800v18H0z" fill="#ffe9b8"/><path d="M0 264h800v6H0z" fill="#d9b67c"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 60 - 10} 340l30-54 30 54z" fill="${i % 2 ? '#ffb81c' : '#8fd6e8'}"/>`).join('')}
      <g transform="translate(400 250)"><ellipse cx="0" cy="-3" rx="86" ry="9" fill="#fff"/><path d="M-54-74H54v22c0 28-20 46-42 46h-24c-22 0-42-18-42-46z" fill="#fff"/><path d="M14-74h40v22c0 28-20 46-42 46H-2C16-18 22-44 14-74z" fill="#d6e9e6"/><path d="M54-64h12a16 16 0 010 34H50" fill="none" stroke="#fff" stroke-width="9"/><ellipse cx="0" cy="-74" rx="54" ry="9" fill="#5c3d30"/><path d="M-20-96c-10-12 10-18 0-32M4-96c-10-12 10-18 0-32M26-96c-10-12 10-18 0-32" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/></g>
      <g transform="translate(590 250)"><path d="M-74-6H74l-12 8H-62z" fill="#8fd6e8"/><path d="M-60-8c0-34 24-46 50-46S40-42 40-8z" fill="#e6a04a"/><path d="M-36-44l10 34M-10-52v44M14-46L6-10" stroke="#b8732a" stroke-width="5" stroke-linecap="round"/><path d="M20-8c0-20 12-28 26-28s24 8 24 28z" fill="#f2c77b"/></g>
      <g transform="translate(196 250)"><path d="M-30-4l-8-78h76l-8 78z" fill="#ffd267"/><path d="M-37-70h74l-7 66h-60z" fill="#ff8e3c"/><path d="M12-112L4-10" stroke="#fff" stroke-width="6"/><circle cx="34" cy="-82" r="17" fill="#ffb81c"/><circle cx="34" cy="-82" r="11" fill="#fff3cf"/></g></svg>`,
    /* Por la ciudad: a street with a bus and a station */
    ciudad: () => `<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs('cd', '#5b7fd6', '#ffc4a3')}
      <path fill="url(#cd)" d="M0 0h800v340H0z"/>
      <path d="M0 150h70V90h60v40h70V70h80v90h60v-50h90v60h60V80h70v70h80v-46h70v60h90v120H0z" fill="#7a6bb5" opacity=".6"/>
      <path d="M40 130h170v150H40z" fill="#ffb81c"/><path d="M40 130h170v14H40z" fill="#d98f00"/>
      <path d="M560 110h210v170H560z" fill="#fff"/><path d="M545 112L665 56l120 56z" fill="#c2185b"/><circle cx="665" cy="90" r="15" fill="#fff"/><path d="M665 81v9l7 4" stroke="#0b3b3e" stroke-width="3" fill="none"/><path d="M590 126h150v24H590z" fill="#0b4f52"/><text x="665" y="144" text-anchor="middle" font-family="Sansita,Georgia,serif" font-size="17" font-weight="700" fill="#fff">Estación</text>
      ${[584, 640, 696].map(x => `<path d="M${x} 280v-86a22 22 0 0144 0v86z" fill="#0b4f52"/><path d="M${x + 22} 172v108" stroke="#8fd6e8" stroke-width="3"/>`).join('')}
      ${[60, 100, 140, 176].map(x => `<path d="M${x} 158h22v28h-22zM${x} 200h22v28h-22z" fill="#0b4f52"/>`).join('')}<path d="M96 280v-38h52v38z" fill="#7d5644"/>
      <path d="M0 274h800v66H0z" fill="#23484a"/><path d="M0 266h800v12H0z" fill="#e9dcc4"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 110 + 20} 318h56v6H${i * 110 + 20}z" fill="#ffd267"/>`).join('')}
      <g transform="translate(238 164)"><path d="M0 18A18 18 0 0118 0h236a20 20 0 0120 16l10 60v52H0z" fill="#0f8a8c"/><path d="M0 84h284v14H0z" fill="#ffb81c"/><path d="M0 98h284v30H0z" fill="#0b6466"/>
      ${[16, 66, 116, 166].map(x => `<path d="M${x} 20h42v46h-42z" fill="#d3f0f2"/><path d="M${x + 26} 20h16l-18 46h-14z" fill="#fff" opacity=".6"/>`).join('')}<path d="M216 20h38l10 46h-48z" fill="#d3f0f2"/><path d="M270 96h14v14h-14z" fill="#ffd267"/>
      <g fill="#0b2f31"><circle cx="58" cy="128" r="23"/><circle cx="222" cy="128" r="23"/></g><g fill="#c9d8d6"><circle cx="58" cy="128" r="10"/><circle cx="222" cy="128" r="10"/></g></g>
      ${post(538, 148, .84, [['Centro', -1], ['Museo', 1]])}</svg>`
  };

  /* Icons. The bar marks echo painted trail waymarks: two bars = right way, crossed bars = wrong way. */
  const I = (d, extra = '') => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const icons = {
    learn: I('<path d="M12 21V3M12 4h6l3 3-3 3h-6M12 12H6l-3 2.500L6 17h6"/>'),
    practice: I('<path d="M4 12a8 8 0 0113.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 01-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>'),
    progress: I('<path d="M2.500 20L9 8l4 6 2.500-3.500L21.500 20zM9 8V3l4 1.700L9 6.500"/>'),
    profile: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.500 4-7 8-7s7.400 2.500 8 7"/>'),
    play: I('<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.200 4.200 0 010 6M18 6.500a7.800 7.800 0 010 11"/>'),
    mic: I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/>'),
    close: I('<path d="M5 5l14 14M19 5L5 19"/>'),
    back: I('<path d="M15 5l-7 7 7 7"/>'),
    lock: I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
    read: I('<path d="M3 5h11v8H8l-3 3v-3H3zM17 9h4v8h-2v3l-3-3h-5"/>'),
    ok: '<svg class="ic mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v6H3z" fill="currentColor"/><path d="M3 13h18v6H3z" fill="var(--sun)"/></svg>',
    no: '<svg class="ic mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 2.500l17 17-2.800 2.800-17-17z" fill="var(--sun)"/><path d="M19.500 2.500l2.800 2.800-17 17-2.800-2.800z" fill="currentColor"/></svg>',
    here: '<svg class="ic mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h9l7 9-7 9H4l7-9z" fill="currentColor"/></svg>',
    open: I('<path d="M4 6h16v4H4zM4 14h16v4H4z"/>')
  };
  const logo = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 5C15 1 28 2 34 8s5 20-1 26-20 5-27 0S1 9 7 5z" fill="#0b4f52"/><path d="M10 11.500h20v7H10z" fill="#fff"/><path d="M10 21.500h20v7H10z" fill="#ffb81c"/></svg>';
  const guide = () => `<svg viewBox="-10 -20 230 226" aria-hidden="true">${burro()}</svg>`;
  return { scene: n => S[n](), guide, icons, logo };
})();
