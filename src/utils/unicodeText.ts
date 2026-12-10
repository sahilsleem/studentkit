/**
 * Unicode styled text transformers & reverse normalizer.
 */

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function mapChars(
  text: string,
  upperMap: string[],
  lowerMap: string[],
  digitMap?: string[]
): string {
  return Array.from(text)
    .map((ch) => {
      const ui = UPPER.indexOf(ch);
      if (ui >= 0 && upperMap[ui]) return upperMap[ui];
      const li = LOWER.indexOf(ch);
      if (li >= 0 && lowerMap[li]) return lowerMap[li];
      if (digitMap) {
        const di = DIGITS.indexOf(ch);
        if (di >= 0 && digitMap[di]) return digitMap[di];
      }
      return ch;
    })
    .join('');
}

function rangeChars(startCp: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(startCp + i));
}

export const UNICODE_STYLES: {
  id: string;
  label: string;
  transform: (text: string) => string;
}[] = [
  {
    id: 'bold',
    label: 'Bold (Serif)',
    transform: (t) => mapChars(t, rangeChars(0x1d400, 26), rangeChars(0x1d41a, 26), rangeChars(0x1d7ce, 10))
  },
  {
    id: 'bold-sans',
    label: 'Bold (Sans)',
    transform: (t) => mapChars(t, rangeChars(0x1d5d4, 26), rangeChars(0x1d5ee, 26), rangeChars(0x1d7ec, 10))
  },
  {
    id: 'italic',
    label: 'Italic (Sans)',
    transform: (t) => mapChars(t, rangeChars(0x1d608, 26), rangeChars(0x1d622, 26))
  },
  {
    id: 'bold-italic',
    label: 'Bold Italic',
    transform: (t) => mapChars(t, rangeChars(0x1d63c, 26), rangeChars(0x1d656, 26))
  },
  {
    id: 'cursive',
    label: 'Cursive / Script',
    transform: (t) => {
      const u = rangeChars(0x1d49c, 26);
      // Unicode Mathematical Script exceptions live in Letterlike Symbols
      u[1] = 'ℬ'; u[4] = 'ℰ'; u[5] = 'ℱ'; u[7] = 'ℋ'; u[8] = 'ℐ';
      u[11] = 'ℒ'; u[12] = 'ℳ'; u[17] = 'ℛ';
      const l = rangeChars(0x1d4b6, 26);
      l[4] = 'ℯ'; l[6] = 'ℊ'; l[14] = 'ℴ';
      return mapChars(t, u, l);
    }
  },
  {
    id: 'bold-cursive',
    label: 'Bold Cursive',
    transform: (t) => mapChars(t, rangeChars(0x1d4d0, 26), rangeChars(0x1d4ea, 26))
  },
  {
    id: 'monospace',
    label: 'Monospace',
    transform: (t) => mapChars(t, rangeChars(0x1d670, 26), rangeChars(0x1d68a, 26), rangeChars(0x1d7f6, 10))
  },
  {
    id: 'double-struck',
    label: 'Double-Struck',
    transform: (t) => {
      const u = rangeChars(0x1d538, 26);
      u[2] = 'ℂ'; u[7] = 'ℍ'; u[13] = 'ℕ'; u[15] = 'ℙ'; u[16] = 'ℚ'; u[17] = 'ℝ'; u[25] = 'ℤ';
      return mapChars(t, u, rangeChars(0x1d552, 26), rangeChars(0x1d7d8, 10));
    }
  },
  {
    id: 'fraktur',
    label: 'Gothic / Fraktur',
    transform: (t) => {
      const u = rangeChars(0x1d504, 26);
      u[2] = 'ℭ'; u[7] = 'ℌ'; u[8] = 'ℑ'; u[17] = 'ℜ'; u[25] = 'ℨ';
      return mapChars(t, u, rangeChars(0x1d51e, 26));
    }
  },
  {
    id: 'small-caps',
    label: 'Small Caps',
    transform: (t) => {
      const sc = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'.split('');
      return mapChars(t, sc, sc);
    }
  },
  {
    id: 'bubble',
    label: 'Bubble / Circled',
    transform: (t) => {
      const d = ['⓪', ...rangeChars(0x2460, 9)];
      return mapChars(t, rangeChars(0x24b6, 26), rangeChars(0x24d0, 26), d);
    }
  },
  {
    id: 'bubble-filled',
    label: 'Dark Bubble',
    transform: (t) => {
      const u = rangeChars(0x1f150, 26);
      return mapChars(t, u, u);
    }
  },
  {
    id: 'square',
    label: 'Squared',
    transform: (t) => {
      const u = rangeChars(0x1f130, 26);
      return mapChars(t, u, u);
    }
  },
  {
    id: 'fullwidth',
    label: 'Wide / Vaporwave',
    transform: (t) =>
      Array.from(t)
        .map((ch) => {
          const code = ch.charCodeAt(0);
          if (ch === ' ') return '\u3000';
          if (code >= 33 && code <= 126) return String.fromCharCode(code + 0xfee0);
          return ch;
        })
        .join('')
  },
  {
    id: 'strikethrough',
    label: 'Strikethrough',
    transform: (t) => Array.from(t).map((ch) => (ch === '\n' ? ch : `${ch}\u0336`)).join('')
  },
  {
    id: 'underline',
    label: 'Underline',
    transform: (t) => Array.from(t).map((ch) => (ch === '\n' ? ch : `${ch}\u0332`)).join('')
  },
  {
    id: 'upside-down',
    label: 'Upside Down',
    transform: (t) => {
      const flipMap: Record<string, string> = {
        a:'ɐ',b:'q',c:'ɔ',d:'p',e:'ǝ',f:'ɟ',g:'ƃ',h:'ɥ',i:'ᴉ',j:'ɾ',k:'ʞ',l:'l',m:'ɯ',n:'u',o:'o',p:'d',q:'b',r:'ɹ',s:'s',t:'ʇ',u:'n',v:'ʌ',w:'ʍ',x:'x',y:'ʎ',z:'z',
        A:'∀',B:'𐐒',C:'Ɔ',D:'ᗡ',E:'Ǝ',F:'Ⅎ',G:'פ',H:'H',I:'I',J:'ſ',K:'ʞ',L:'˥',M:'W',N:'N',O:'O',P:'Ԁ',Q:'Ό',R:'ᴚ',S:'S',T:'⊥',U:'∩',V:'Λ',W:'M',X:'X',Y:'⅄',Z:'Z',
        '1':'Ɩ','2':'ᄅ','3':'Ɛ','4':'ㄣ','5':'ϛ','6':'9','7':'ㄥ','8':'8','9':'6','0':'0',
        '.':'˙',',':'\'','?':'¿','!':'¡','"':',,','\'':',','(':')',')':'(','[':']',']':'[','{':'}','}':'{','<':'>','>':'<','&':'⅋','_':'‾'
      };
      return Array.from(t).reverse().map((c) => flipMap[c] || c).join('');
    }
  }
];

export function fancyToPlainText(text: string): string {
  // Build reverse lookup map from all styled characters
  const rev = new Map<string, string>();
  const plainSample = UPPER + LOWER + DIGITS;

  for (const style of UNICODE_STYLES) {
    if (style.id === 'strikethrough' || style.id === 'underline' || style.id === 'upside-down') continue;
    const mapped = Array.from(style.transform(plainSample));
    const orig = Array.from(plainSample);
    mapped.forEach((ch, idx) => {
      if (ch !== orig[idx] && !rev.has(ch)) rev.set(ch, orig[idx]);
    });
  }

  // Also strip combining diacritical marks (strikethrough/underline) & fullwidth spaces
  return Array.from(text.normalize('NFKD'))
    .filter((ch) => !/[\u0300-\u036f]/.test(ch))
    .map((ch) => (ch === '\u3000' ? ' ' : rev.get(ch) || ch))
    .join('');
}
