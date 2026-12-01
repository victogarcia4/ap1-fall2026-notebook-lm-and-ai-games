import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Accessibility, RotateCcw, X } from 'lucide-react';

const STORAGE_KEY = 'biol2401_assignment_accessibility_v1';
const TEXT_SIZES = [100, 115, 130, 150, 200] as const;
type Preferences = {
  fontScale: typeof TEXT_SIZES[number];
  letterSpacing: 'normal' | 'wide' | 'extra';
  lineSpacing: 'normal' | 'relaxed';
  highContrast: boolean;
  underlineLinks: boolean;
  reduceMotion: boolean;
};
const DEFAULTS: Preferences = {
  fontScale: 100, letterSpacing: 'normal', lineSpacing: 'normal',
  highContrast: false, underlineLinks: false, reduceMotion: false,
};

function loadPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return DEFAULTS;
    return {
      fontScale: TEXT_SIZES.includes(saved.fontScale) ? saved.fontScale : 100,
      letterSpacing: ['normal', 'wide', 'extra'].includes(saved.letterSpacing) ? saved.letterSpacing : 'normal',
      lineSpacing: saved.lineSpacing === 'relaxed' ? 'relaxed' : 'normal',
      highContrast: saved.highContrast === true,
      underlineLinks: saved.underlineLinks === true,
      reduceMotion: saved.reduceMotion === true,
    };
  } catch {
    return DEFAULTS;
  }
}

export function AccessibilityControls({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(loadPreferences);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const systemReducedMotion = useReducedMotion();
  const reduceMotion = prefs.reduceMotion || Boolean(systemReducedMotion);
  const activeCount = Object.keys(DEFAULTS).filter(key =>
    prefs[key as keyof Preferences] !== DEFAULTS[key as keyof Preferences],
  ).length;

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${prefs.fontScale}%`;
    root.dataset.fontScale = String(prefs.fontScale);
    root.dataset.letterSpacing = prefs.letterSpacing;
    root.dataset.lineSpacing = prefs.lineSpacing;
    root.dataset.highContrast = String(prefs.highContrast);
    root.dataset.underlineLinks = String(prefs.underlineLinks);
    root.dataset.reducedMotion = String(reduceMotion);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch { /* Controls work without storage. */ }
  }, [prefs, reduceMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        setOpen(value => !value);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>
      <a className="accessibility-skip" href="#main-content">Skip to main content</a>
      {children}
      <button
        className="accessibility-trigger" type="button" onClick={() => setOpen(true)}
        aria-expanded={open} aria-haspopup="dialog" aria-controls="ada-accessibility-drawer"
        aria-keyshortcuts="Alt+A"
      >
        <Accessibility size={20} aria-hidden="true" />
        <span>ADA Accessibility{activeCount > 0 ? ` (${activeCount})` : ''}</span>
      </button>

      {/* Native modal supplies focus containment, background inertness, Escape, and focus return. */}
      <dialog
        ref={dialogRef} id="ada-accessibility-drawer" className="accessibility-drawer"
        aria-labelledby="ada-drawer-title" aria-describedby="ada-drawer-description"
        onClose={() => setOpen(false)} onCancel={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) setOpen(false); }}
      >
        <div className="accessibility-header">
          <div>
            <h2 id="ada-drawer-title">ADA Accessibility &amp; Statement</h2>
            <p id="ada-drawer-description">Customize reading comfort · Alt + A</p>
          </div>
          <button ref={closeRef} type="button" className="accessibility-close" aria-label="Close ADA Accessibility panel" onClick={() => setOpen(false)}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="accessibility-body">
          <label className="accessibility-field" htmlFor="ada-text-size">
            <span>Text Size</span>
            <select id="ada-text-size" value={prefs.fontScale} onChange={event => setPrefs(previous => ({ ...previous, fontScale: Number(event.target.value) as Preferences['fontScale'] }))}>
              {TEXT_SIZES.map(size => <option key={size} value={size}>{size === 100 ? 'Default' : size === 115 ? 'Large' : size === 130 ? 'XL' : size === 150 ? 'XXL' : 'Maximum'} ({size}%)</option>)}
            </select>
          </label>

          <fieldset>
            <legend>Letter &amp; Word Separation</legend>
            <div className="accessibility-options">
              {(['normal', 'wide', 'extra'] as const).map(value => (
                <button key={value} type="button" aria-pressed={prefs.letterSpacing === value} onClick={() => setPrefs(previous => ({ ...previous, letterSpacing: value }))}>
                  {value === 'extra' ? 'Extra Wide' : value === 'wide' ? 'Wide' : 'Normal'}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Line Spacing</legend>
            <div className="accessibility-options">
              {(['normal', 'relaxed'] as const).map(value => (
                <button key={value} type="button" aria-pressed={prefs.lineSpacing === value} onClick={() => setPrefs(previous => ({ ...previous, lineSpacing: value }))}>
                  {value === 'normal' ? 'Standard' : 'Relaxed (1.85×)'}
                </button>
              ))}
            </div>
          </fieldset>

          {([
            ['highContrast', 'High Contrast Mode', 'Black text, white surfaces, and bold focus rings.'],
            ['underlineLinks', 'Highlight Links & Focus', 'Underline links and buttons; strengthen keyboard focus.'],
            ['reduceMotion', 'Reduce Motion', 'Pause the scrolling banner and disable interface animations.'],
          ] as const).map(([key, label, description]) => (
            <button key={key} type="button" role="switch" aria-checked={prefs[key]} aria-labelledby={`ada-${key}-label`} aria-describedby={`ada-${key}-description`}
              className="accessibility-switch" onClick={() => setPrefs(previous => ({ ...previous, [key]: !previous[key] }))}>
              <span><strong id={`ada-${key}-label`}>{label}</strong><span id={`ada-${key}-description`}>{description}</span></span>
              <b aria-hidden="true">{prefs[key] ? 'ON' : 'OFF'}</b>
            </button>
          ))}
          {systemReducedMotion && <p className="accessibility-note">Your device’s reduced motion preference is also active.</p>}

          <button className="accessibility-reset" type="button" disabled={activeCount === 0} onClick={() => setPrefs({ ...DEFAULTS })}>
            <RotateCcw size={18} aria-hidden="true" /> Reset Accessibility Defaults
          </button>
          <p className="accessibility-note">Settings apply throughout this app and are saved in this browser when storage is available.</p>

          <section className="accessibility-statement" aria-labelledby="ada-statement-title">
            <h3 id="ada-statement-title">ADA Accessibility Statement</h3>
            <p>This BIOL 2401 course portal aims to support equitable access in keeping with the Americans with Disabilities Act (ADA), Section 504, and WCAG accessibility guidelines. Use these controls to adjust reading and navigation preferences.</p>
            <p>For an accessibility barrier, an alternative format, or academic accommodations, contact Dr. G and <a href="https://www.lonestar.edu/disability-services.htm" target="_blank" rel="noopener noreferrer">Lone Star College Disability Services (opens in a new tab)</a>. Include the page or task and the assistance you need.</p>
            <p>These controls support access; they do not certify full ADA or WCAG compliance. External NotebookLM, Google AI Studio, and linked materials have their own accessibility features.</p>
          </section>
        </div>
      </dialog>
    </MotionConfig>
  );
}
