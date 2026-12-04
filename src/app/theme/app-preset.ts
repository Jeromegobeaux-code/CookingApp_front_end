/**
 * Thème PrimeNG personnalisé — basé sur la palette
 *   #D00000 (rouge) · #FFBA08 (jaune/ambre) · #3F88C5 (bleu) · #032B43 (bleu nuit) · #136F63 (vert canard)
 *
 * Compatible PrimeNG 20+ (@primeuix/themes).
 * Si tu es en PrimeNG 19, remplace les imports par :
 *   import { definePreset } from '@primeng/themes';
 *   import Aura from '@primeng/themes/aura';
 *
 * Règles de contraste appliquées (WCAG 2.1 AA) :
 *   - texte normal            >= 4.5 : 1
 *   - bordures / icônes UI    >= 3   : 1
 */
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/* ------------------------------------------------------------------ */
/* 1. Échelles de couleurs (la couleur d'origine est repérée en commentaire) */
/* ------------------------------------------------------------------ */

const blue = {
  50: '#f2f7fb', 100: '#c9ddef', 200: '#9fc3e2', 300: '#72a8d4',
  400: '#3f88c5', // ← #3F88C5 d'origine
  500: '#3674a8', 600: '#2d628e', 700: '#255073', 800: '#1d3e5a', 900: '#152d40', 950: '#0d1b27',
};

const red = {
  50: '#fceded', 100: '#f4c2c2', 200: '#ec9696', 300: '#e36868', 400: '#da3838',
  500: '#d00000', // ← #D00000 d'origine
  600: '#ac0000', 700: '#8a0000', 800: '#6a0000', 900: '#490000', 950: '#2a0000',
};

const teal = {
  50: '#eef5f4', 100: '#c7ddda', 200: '#9ec4bf', 300: '#73aaa3', 400: '#478e85',
  500: '#136f63', // ← #136F63 d'origine
  600: '#105c52', 700: '#0d4a42', 800: '#0a3832', 900: '#072723', 950: '#041614',
};

const amber = {
  50: '#fffaee', 100: '#ffecb9', 200: '#ffdc83', 300: '#ffcc4a',
  400: '#ffba08', // ← #FFBA08 d'origine
  500: '#da9f07', 600: '#b78606', 700: '#956d05', 800: '#745504', 900: '#533d03', 950: '#332502',
};

const navy = {
  50: '#f0f2f4', 100: '#dce1e5', 200: '#b8c4ca', 300: '#90a2ac', 400: '#68808e',
  500: '#456274', 600: '#2e4f63', 700: '#1c4056', 800: '#0d334b',
  900: '#032b43', // ← #032B43 d'origine
  950: '#021a2a',
};

/** Neutres teintés bleu nuit : fonds, bordures, textes */
const surface = {
  0: '#ffffff', 50: '#f7f9f9', 100: '#f0f2f3', 200: '#dfe3e6', 300: '#bec8ce', 400: '#93a3ac',
  500: '#708692', 600: '#576f7e', 700: '#435f6f', 800: '#365466',
  900: '#032b43', 950: '#021a2a',
};

/* ------------------------------------------------------------------ */
/* 2. Helpers pour générer les couleurs des sévérités                  */
/* ------------------------------------------------------------------ */

const ref = (c: string, n: number) => `{${c}.${n}}`;
/** Teinte opaque (évite les transparences qui font chuter le contraste en mode sombre) */
const tint = (c: string, pct: number) => `color-mix(in srgb, ${ref(c, 400)} ${pct}%, {surface.900})`;
const alpha = (c: string, pct: number) => `color-mix(in srgb, ${ref(c, 300)}, transparent ${pct}%)`;

interface BtnOpts { bg: number; hover: number; active: number; fg: string; lightText: number; darkText: number }

const btn = (c: string, o: BtnOpts) => {
  const solid = {
    background: ref(c, o.bg), hoverBackground: ref(c, o.hover), activeBackground: ref(c, o.active),
    borderColor: ref(c, o.bg), hoverBorderColor: ref(c, o.hover), activeBorderColor: ref(c, o.active),
    color: o.fg, hoverColor: o.fg, activeColor: o.fg,
    focusRing: { color: ref(c, o.bg), shadow: 'none' },
  };
  return {
    light: {
      root: solid,
      outlined: { hoverBackground: ref(c, 50), activeBackground: ref(c, 100), borderColor: ref(c, o.lightText), color: ref(c, o.lightText) },
      text: { hoverBackground: ref(c, 50), activeBackground: ref(c, 100), color: ref(c, o.lightText) },
    },
    dark: {
      root: solid,
      outlined: { hoverBackground: alpha(c, 90), activeBackground: alpha(c, 84), borderColor: ref(c, o.darkText), color: ref(c, o.darkText) },
      text: { hoverBackground: alpha(c, 90), activeBackground: alpha(c, 84), color: ref(c, o.darkText) },
    },
  };
};

const white = '#ffffff';
const buttons = {
  success: btn('teal',  { bg: 500, hover: 600, active: 700, fg: white,         lightText: 600, darkText: 300 }),
  info:    btn('blue',  { bg: 500, hover: 600, active: 700, fg: white,         lightText: 600, darkText: 300 }),
  help:    btn('navy',  { bg: 500, hover: 600, active: 700, fg: white,         lightText: 600, darkText: 300 }),
  danger:  btn('red',   { bg: 500, hover: 600, active: 700, fg: white,         lightText: 600, darkText: 200 }),
  // Le jaune exige un texte foncé : #FFBA08 + blanc = 1.6:1 ✗  /  #FFBA08 + bleu nuit = 8.6:1 ✓
  warn:    btn('amber', { bg: 400, hover: 300, active: 200, fg: '{surface.900}', lightText: 800, darkText: 300 }),
};
type Mode = 'light' | 'dark';
type Part = 'root' | 'outlined' | 'text';
const pickBtn = (mode: Mode, part: Part) =>
  Object.fromEntries(Object.entries(buttons).map(([k, v]) => [k, v[mode][part]]));

/* Tag */
const tagSev = (c: string, lightText = 700) => ({
  light: { background: ref(c, 100), color: ref(c, lightText) },
  dark: { background: tint(c, 16), color: ref(c, 200) },
});
const tags = {
  primary: tagSev('primary'),
  success: tagSev('teal'),
  info: tagSev('blue'),
  warn: tagSev('amber', 800),
  danger: tagSev('red'),
};

/* Message & Toast */
const msgSev = (c: string, lightText = 600) => ({
  light: {
    background: ref(c, 50), borderColor: ref(c, 200), color: ref(c, lightText),
    closeButton: { hoverBackground: ref(c, 100), focusRing: { color: ref(c, lightText), shadow: 'none' } },
    outlined: { color: ref(c, lightText), borderColor: ref(c, lightText) },
    simple: { color: ref(c, lightText) },
  },
  dark: {
    background: tint(c, 16), borderColor: tint(c, 36), color: ref(c, 200),
    closeButton: { hoverBackground: tint(c, 26), focusRing: { color: ref(c, 200), shadow: 'none' } },
    outlined: { color: ref(c, 200), borderColor: ref(c, 300) },
    simple: { color: ref(c, 200) },
  },
});
const messages = {
  info: msgSev('blue'),
  success: msgSev('teal'),
  warn: msgSev('amber', 800),
  error: msgSev('red'),
};
const pickMsg = (mode: Mode, detail?: string) =>
  Object.fromEntries(
    Object.entries(messages).map(([k, v]) => [k, detail ? { ...v[mode], detailColor: detail } : v[mode]]),
  );

/* ------------------------------------------------------------------ */
/* 3. Le preset                                                        */
/* ------------------------------------------------------------------ */

export const AppPreset = definePreset(Aura, {
  /**
   * Les composants Aura référencent des noms de palettes (green, sky, orange, purple…).
   * On les redirige vers nos couleurs pour que TOUS les composants suivent la palette.
   */
  primitive: {
    blue, sky: blue, red,
    green: teal, teal,
    amber, orange: amber, yellow: amber,
    purple: navy,
  },

  semantic: {
    primary: {
      50: '{blue.50}', 100: '{blue.100}', 200: '{blue.200}', 300: '{blue.300}', 400: '{blue.400}',
      500: '{blue.500}', 600: '{blue.600}', 700: '{blue.700}', 800: '{blue.800}', 900: '{blue.900}', 950: '{blue.950}',
    },

    // Anneau de focus bien visible au clavier (WCAG 2.4.7 / 1.4.11)
    focusRing: { width: '2px', style: 'solid', color: '{primary.color}', offset: '2px', shadow: 'none' },

    colorScheme: {
      /* ------------------------- MODE CLAIR ------------------------- */
      light: {
        surface,
        primary: {
          color: '{primary.500}',      // #3674A8 : blanc dessus = 4.98:1 ✓
          contrastColor: '#ffffff',
          hoverColor: '{primary.600}', // 6.46:1
          activeColor: '{primary.700}', // 8.49:1
        },
        highlight: {
          background: '{primary.50}',
          focusBackground: '{primary.100}',
          color: '{primary.700}',
          focusColor: '{primary.800}',
        },
        text: {
          color: '{surface.900}',       // bleu nuit sur blanc : 14.7:1
          hoverColor: '{surface.950}',
          mutedColor: '{surface.700}',  // 6.8:1 sur blanc
          hoverMutedColor: '{surface.800}',
        },
        content: {
          background: '{surface.0}',
          hoverBackground: '{surface.100}',
          borderColor: '{surface.200}',
          color: '{text.color}',
          hoverColor: '{text.hover.color}',
        },
        formField: {
          background: '{surface.0}',
          disabledBackground: '{surface.200}',
          filledBackground: '{surface.50}',
          filledHoverBackground: '{surface.50}',
          filledFocusBackground: '{surface.50}',
          borderColor: '{surface.500}',       // 3.8:1 (>= 3:1 pour les bordures de champs)
          hoverBorderColor: '{surface.600}',
          focusBorderColor: '{primary.color}',
          invalidBorderColor: '{red.500}',
          color: '{surface.900}',
          disabledColor: '{surface.500}',
          placeholderColor: '{surface.600}',  // 5.3:1
          invalidPlaceholderColor: '{red.600}',
          floatLabelColor: '{surface.600}',
          floatLabelFocusColor: '{primary.600}',
          floatLabelActiveColor: '{surface.600}',
          floatLabelInvalidColor: '{red.600}',
          iconColor: '{surface.600}',
        },
        list: {
          option: { icon: { color: '{surface.600}', focusColor: '{surface.700}' } },
        },
        navigation: {
          item: { icon: { color: '{surface.600}', focusColor: '{surface.700}', activeColor: '{primary.color}' } },
          submenuIcon: { color: '{surface.600}', focusColor: '{surface.700}', activeColor: '{surface.800}' },
        },
      },

      /* ------------------------- MODE SOMBRE ------------------------ */
      dark: {
        surface,
        primary: {
          color: '{primary.300}',          // #72A8D4 sur bleu nuit : 5.8:1 ✓
          contrastColor: '{surface.900}',  // texte bleu nuit sur bouton bleu clair : 5.8:1 ✓
          hoverColor: '{primary.200}',
          activeColor: '{primary.100}',
        },
        highlight: {
          background: 'color-mix(in srgb, {primary.400}, transparent 84%)',
          focusBackground: 'color-mix(in srgb, {primary.400}, transparent 76%)',
          color: 'rgba(255,255,255,.87)',
          focusColor: 'rgba(255,255,255,.87)',
        },
        text: {
          color: '{surface.0}',
          hoverColor: '{surface.0}',
          mutedColor: '{surface.400}',      // 5.7:1 sur #032B43
          hoverMutedColor: '{surface.300}',
        },
        content: {
          background: '{surface.900}',
          hoverBackground: '{surface.800}',
          borderColor: '{surface.700}',
          color: '{text.color}',
          hoverColor: '{text.hover.color}',
        },
        overlay: {
          select: { background: '{surface.900}', borderColor: '{surface.700}', color: '{text.color}' },
          popover: { background: '{surface.900}', borderColor: '{surface.700}', color: '{text.color}' },
          modal: { background: '{surface.900}', borderColor: '{surface.700}', color: '{text.color}' },
        },
        formField: {
          background: '{surface.950}',
          disabledBackground: '{surface.800}',
          filledBackground: '{surface.800}',
          filledHoverBackground: '{surface.800}',
          filledFocusBackground: '{surface.800}',
          borderColor: '{surface.500}',       // 4.7:1 sur #021A2A
          hoverBorderColor: '{surface.400}',
          focusBorderColor: '{primary.color}',
          invalidBorderColor: '{red.300}',
          color: '{surface.0}',
          disabledColor: '{surface.500}',
          placeholderColor: '{surface.400}',  // 6.8:1
          invalidPlaceholderColor: '{red.300}',
          floatLabelColor: '{surface.400}',
          floatLabelFocusColor: '{primary.color}',
          floatLabelActiveColor: '{surface.400}',
          floatLabelInvalidColor: '{red.300}',
          iconColor: '{surface.400}',
        },
      },
    },
  },

  /* Composants dont les couleurs de sévérité sont recalculées pour respecter le contraste */
  components: {
    button: {
      colorScheme: {
        light: { root: pickBtn('light', 'root'), outlined: pickBtn('light', 'outlined'), text: pickBtn('light', 'text') },
        dark: { root: pickBtn('dark', 'root'), outlined: pickBtn('dark', 'outlined'), text: pickBtn('dark', 'text') },
      },
    },
    tag: {
      colorScheme: {
        light: Object.fromEntries(Object.entries(tags).map(([k, v]) => [k, v.light])),
        dark: Object.fromEntries(Object.entries(tags).map(([k, v]) => [k, v.dark])),
      },
    },
    badge: {
      colorScheme: {
        light: {
          success: { background: '{teal.500}', color: '#ffffff' },
          info: { background: '{blue.500}', color: '#ffffff' },
          warn: { background: '{amber.400}', color: '{surface.900}' },
          danger: { background: '{red.500}', color: '#ffffff' },
        },
        dark: {
          success: { background: '{teal.500}', color: '#ffffff' },
          info: { background: '{blue.500}', color: '#ffffff' },
          warn: { background: '{amber.400}', color: '{surface.900}' },
          danger: { background: '{red.500}', color: '#ffffff' },
        },
      },
    },
    message: {
      colorScheme: { light: pickMsg('light'), dark: pickMsg('dark') },
    },
    toast: {
      colorScheme: { light: pickMsg('light', '{surface.800}'), dark: pickMsg('dark', '{surface.0}') },
    },
  },
});

export default AppPreset;
