(function (root) {
  'use strict';

  // MSIM's single art direction: restrained editorial vector portraits.
  // All colors are curated from the same warm-neutral / forest / clay palette.
  const SKIN = ['#F4D8C2','#E9C2A3','#DCA17F','#C98565','#A9684E','#80513F','#F0CDB3','#B9785E'];
  const HAIR = ['#282522','#47362D','#654936','#8C5B3D','#B88755','#D0B477','#6E7774','#4E5D63'];
  const EYES = ['#2D3C3A','#4D5C4E','#6B4A38','#4C5968','#392E2A'];
  const OUTFITS = [
    ['#355B4A','#F4EFE5'],['#3E5365','#F3E7D7'],['#8B5546','#F4E9DE'],
    ['#5B536A','#F0E9E1'],['#8B754C','#F5EEDC'],['#4D7372','#EAF0E9'],
    ['#444B4A','#F2EEE6'],['#6B554A','#F2E7D9']
  ];
  const BACKGROUNDS = [
    ['#E9EEE7','#D5E0D3'],['#F1E8DC','#E4D3BF'],['#E5EBEF','#CEDAE0'],
    ['#EEE7E8','#DFD0D1'],['#E9E7DD','#D9D7C8'],['#E8EDEB','#D1DEDA']
  ];
  const HAIR_STYLES = ['crop','bob','long','curls','bun','locs','sidepart','shaved'];
  const ACCESSORIES = ['none','glasses','round-glasses','earrings','headphones'];
  const FRAMES = {
    none: {stroke:'none',width:0,mark:''},
    leaf: {stroke:'#5B806B',width:4,mark:'leaf'},
    scholar: {stroke:'#B18A4F',width:4,mark:'star'},
    research: {stroke:'#627D91',width:4,mark:'atom'},
    explorer: {stroke:'#9A705B',width:4,mark:'compass'},
    platinum: {stroke:'#7D8985',width:6,mark:'diamond'}
  };

  function rng(seed) {
    let x = (Number(seed) >>> 0) || 1;
    return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  }
  function hash(value) {
    let h = 2166136261;
    for (const ch of String(value)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function choose(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function generate(seed) {
    const r = rng(seed);
    const outfit = choose(r, OUTFITS);
    const bg = choose(r, BACKGROUNDS);
    return {
      seed: Number(seed) >>> 0,
      skin: choose(r, SKIN), hair: choose(r, HAIR), eyes: choose(r, EYES),
      hairStyle: choose(r, HAIR_STYLES), accessory: choose(r, ACCESSORIES),
      outfit: outfit[0], collar: outfit[1], bg1: bg[0], bg2: bg[1],
      face: Math.floor(r() * 4), frame: 'none', version: 2
    };
  }
  function randomSeed() { return Math.floor(Math.random() * 0xffffffff) >>> 0; }
  function reroll(current, part) {
    const next = generate(randomSeed());
    if (!current) return next;
    const copy = {...ensure(current,current.seed)};
    const groups = {
      all: Object.keys(next).filter(k => !['seed','version','frame'].includes(k)),
      hair: ['hair','hairStyle'],
      face: ['skin','eyes','face'],
      outfit: ['outfit','collar'],
      accessory: ['accessory'],
      background: ['bg1','bg2']
    };
    (groups[part] || groups.all).forEach(k => { copy[k] = next[k]; });
    copy.seed = next.seed;
    copy.version = 2;
    return copy;
  }
  function ensure(avatar, fallbackSeed) {
    if (!avatar || typeof avatar !== 'object') return generate(fallbackSeed || randomSeed());
    if (avatar.version === 2) {
      const fresh = generate(avatar.seed || fallbackSeed || 1);
      const allowed = ['skin','hair','eyes','hairStyle','accessory','outfit','collar','bg1','bg2','face','frame'];
      for (const k of allowed) if (avatar[k] !== undefined) fresh[k] = avatar[k];
      if (!FRAMES[fresh.frame]) fresh.frame = 'none';
      if (!HAIR_STYLES.includes(fresh.hairStyle)) fresh.hairStyle = 'crop';
      if (!ACCESSORIES.includes(fresh.accessory)) fresh.accessory = 'none';
      return fresh;
    }
    // Legacy avatars are regenerated from their original seed in the new unified style.
    const migrated = generate(avatar.seed || fallbackSeed || 1);
    if (FRAMES[avatar.frame]) migrated.frame = avatar.frame;
    return migrated;
  }

  function hairBack(a) {
    const h = a.hair;
    switch (a.hairStyle) {
      case 'long': return `<path d="M42 78 Q35 27 80 24 Q126 27 118 79 L119 130 Q110 143 103 121 L100 75 L60 75 L56 122 Q47 142 39 129Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'bob': return `<path d="M41 76 Q36 26 80 25 Q124 26 119 76 L113 111 Q104 122 99 94 L61 94 Q56 122 46 111Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'locs': return `<path d="M41 74 Q36 26 80 25 Q124 26 119 74 L116 124 Q111 132 105 119 L101 69 L59 69 L55 119 Q48 134 43 123Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/><g fill="${h}" stroke="#302D29" stroke-width="1.6"><rect x="39" y="66" width="8" height="52" rx="4"/><rect x="51" y="58" width="7" height="64" rx="3.5"/><rect x="102" y="58" width="7" height="64" rx="3.5"/><rect x="113" y="66" width="8" height="52" rx="4"/></g>`;
      case 'bun': return `<circle cx="80" cy="23" r="15" fill="${h}" stroke="#302D29" stroke-width="2.5"/><path d="M42 77 Q36 30 80 29 Q124 30 118 77 L109 94 L101 66 L59 66 L51 94Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'curls': return `<path d="M40 79 Q31 37 52 31 Q59 14 76 27 Q91 13 105 30 Q129 30 120 79 L111 96 L102 67 L58 67 L49 96Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/><g fill="${h}" stroke="#302D29" stroke-width="1.5"><circle cx="47" cy="44" r="10"/><circle cx="62" cy="30" r="11"/><circle cx="80" cy="26" r="12"/><circle cx="98" cy="31" r="11"/><circle cx="113" cy="45" r="10"/></g>`;
      case 'shaved': return `<path d="M43 72 Q45 35 80 32 Q115 35 117 72 L108 59 Q80 48 52 59Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
      case 'sidepart': return `<path d="M41 76 Q34 27 82 25 Q128 24 119 78 L111 94 Q105 65 93 55 Q73 45 54 62 L49 94Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
      default: return `<path d="M42 76 Q36 29 80 27 Q124 29 118 76 L109 91 Q102 64 80 60 Q58 64 51 91Z" fill="${h}" stroke="#302D29" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
  }
  function hairFront(a) {
    const h = a.hair;
    if (a.hairStyle === 'shaved') return '';
    if (a.hairStyle === 'curls') return `<g fill="${h}" stroke="#302D29" stroke-width="1.4"><circle cx="49" cy="57" r="8"/><circle cx="63" cy="43" r="9"/><circle cx="80" cy="39" r="9"/><circle cx="97" cy="43" r="9"/><circle cx="111" cy="57" r="8"/></g>`;
    if (a.hairStyle === 'sidepart') return `<path d="M43 66 Q49 35 83 32 Q98 31 108 43 Q91 40 78 51 Q63 61 43 66Z" fill="${h}" stroke="#302D29" stroke-width="1.8" stroke-linejoin="round"/>`;
    if (a.hairStyle === 'bun') return `<path d="M46 63 Q55 37 81 38 Q103 37 114 63 L102 55 Q80 47 58 58Z" fill="${h}" stroke="#302D29" stroke-width="1.7"/>`;
    return `<path d="M44 65 Q49 37 80 35 Q107 35 116 64 Q97 50 80 53 Q61 50 44 65Z" fill="${h}" stroke="#302D29" stroke-width="1.7" stroke-linejoin="round"/>`;
  }
  function accessorySvg(a) {
    if (a.accessory === 'glasses') return `<g fill="none" stroke="#34413D" stroke-width="2.7"><rect x="49" y="69" width="23" height="16" rx="5"/><rect x="88" y="69" width="23" height="16" rx="5"/><path d="M72 76 Q80 72 88 76 M49 75 L42 73 M111 75 L118 73"/></g>`;
    if (a.accessory === 'round-glasses') return `<g fill="none" stroke="#34413D" stroke-width="2.7"><circle cx="61" cy="77" r="10"/><circle cx="99" cy="77" r="10"/><path d="M71 76 Q80 72 89 76 M51 76 L43 73 M109 76 L117 73"/></g>`;
    if (a.accessory === 'earrings') return `<g fill="none" stroke="#B18A4F" stroke-width="2.6"><path d="M39 92 L39 98 M121 92 L121 98"/><circle cx="39" cy="101" r="2.5" fill="#B18A4F"/><circle cx="121" cy="101" r="2.5" fill="#B18A4F"/></g>`;
    if (a.accessory === 'headphones') return `<g fill="none" stroke="#34413D" stroke-width="5"><path d="M40 78 Q40 27 80 27 Q120 27 120 78"/><rect x="35" y="70" width="10" height="25" rx="4" fill="#34413D"/><rect x="115" y="70" width="10" height="25" rx="4" fill="#34413D"/></g>`;
    return '';
  }
  function frameSvg(a, frame) {
    if (!frame.width) return '';
    const marks = {
      leaf: '<path d="M119 28 Q131 18 137 30 Q128 39 119 28Z" fill="#5B806B"/><path d="M121 29 L133 22" stroke="#FFFDF8" stroke-width="1.5"/>',
      star: '<path d="M130 18 L133 25 L140 27 L133 30 L130 37 L127 30 L120 27 L127 25Z" fill="#B18A4F"/>',
      atom: '<g fill="none" stroke="#627D91" stroke-width="1.5"><ellipse cx="130" cy="27" rx="10" ry="4"/><ellipse cx="130" cy="27" rx="10" ry="4" transform="rotate(60 130 27)"/><circle cx="130" cy="27" r="2" fill="#627D91"/></g>',
      compass: '<g fill="none" stroke="#9A705B" stroke-width="1.7"><circle cx="130" cy="27" r="9"/><path d="M130 19 L133 28 L130 35 L127 27Z" fill="#9A705B"/></g>',
      diamond: '<path d="M130 17 L139 27 L130 37 L121 27Z" fill="none" stroke="#7D8985" stroke-width="2"/>'
    };
    return `<rect x="3" y="3" width="154" height="154" rx="31" fill="none" stroke="${frame.stroke}" stroke-width="${frame.width}"/>${marks[frame.mark]||''}`;
  }
  function svg(avatar, options) {
    const a = ensure(avatar, avatar?.seed || 1);
    const o = options || {};
    const size = Number(o.size) || 128;
    const id = `msimav${(a.seed || 1).toString(36)}${String(o.id || 'x').replace(/[^a-z0-9]/gi,'')}`;
    const frame = FRAMES[a.frame] || FRAMES.none;
    const facePaths = [
      'M80 43 C58 43 49 59 50 83 C51 108 63 123 80 124 C97 123 109 108 110 83 C111 59 102 43 80 43Z',
      'M80 43 C60 43 49 59 51 85 C53 109 65 123 80 123 C95 123 107 109 109 85 C111 59 100 43 80 43Z',
      'M80 42 C56 42 48 61 50 86 C52 112 65 126 80 126 C95 126 108 112 110 86 C112 61 104 42 80 42Z',
      'M80 44 C59 44 50 60 51 82 C52 106 65 122 80 124 C95 122 108 106 109 82 C110 60 101 44 80 44Z'
    ];
    const face = facePaths[a.face % facePaths.length];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="${size}" height="${size}" role="img" aria-label="Generated MSIM portrait"><rect x="3" y="3" width="154" height="154" rx="31" fill="${a.bg1}"/><path d="M18 118 Q29 83 53 85 Q80 100 107 84 Q137 89 145 125 L145 157 L18 157Z" fill="${a.bg2}"/><path d="M29 158 Q31 123 55 116 Q80 108 105 116 Q129 123 131 158Z" fill="${a.outfit}" stroke="#302D29" stroke-width="2.8" stroke-linejoin="round"/><path d="M65 117 L80 136 L95 117 L103 158 L57 158Z" fill="${a.collar}" stroke="#302D29" stroke-width="1.8" stroke-linejoin="round"/><path d="M70 104 L70 122 Q80 133 90 122 L90 104Z" fill="${a.skin}" stroke="#302D29" stroke-width="2"/><path d="M48 77 Q39 75 41 91 Q43 102 53 101 M112 77 Q121 75 119 91 Q117 102 107 101" fill="${a.skin}" stroke="#302D29" stroke-width="2.2"/><path d="M47 75 Q41 41 80 29 Q119 41 113 75" fill="none" stroke="#302D29" stroke-width="2.4"/>${hairBack(a)}<path d="${face}" fill="${a.skin}" stroke="#302D29" stroke-width="2.8" stroke-linejoin="round"/><path d="M57 72 Q65 67 73 71 M87 71 Q95 67 103 72" fill="none" stroke="${a.hair}" stroke-width="2.8" stroke-linecap="round"/><ellipse cx="67" cy="81" rx="3.2" ry="3.8" fill="${a.eyes}"/><ellipse cx="93" cy="81" rx="3.2" ry="3.8" fill="${a.eyes}"/><path d="M80 82 Q77 91 81 94" fill="none" stroke="#9A6856" stroke-width="2" stroke-linecap="round"/><path d="M72 103 Q80 108 88 103" fill="none" stroke="#8E554C" stroke-width="2.4" stroke-linecap="round"/><path d="M57 94 Q62 97 66 94 M94 94 Q98 97 103 94" fill="none" stroke="#C17E6B" stroke-width="1.8" opacity=".45"/>${hairFront(a)}${accessorySvg(a)}${frameSvg(a,frame)}</svg>`;
  }
  function forId(id) { return generate(hash(id)); }
  root.MSIMAvatar = Object.freeze({generate,randomSeed,reroll,ensure,svg,forId,hash,frames:Object.keys(FRAMES)});
})(window);
