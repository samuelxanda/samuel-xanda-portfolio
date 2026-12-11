'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const styles = {
  wrapper: {
    display: 'inline-block',
    whiteSpace: 'pre-wrap'
  },
  srOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0,0,0,0)',
    whiteSpace: 'nowrap',
    border: 0
  },
  word: {
    whiteSpace: 'nowrap'
  },
  cell: {
    position: 'relative',
    display: 'inline-block'
  },
  ghost: {
    visibility: 'hidden'
  },
  glyph: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: 'translateX(-50%)'
  }
};

const SETTLE = 'color 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const isSpace = char => /\s/.test(char);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

const glyphWidths = new Map();
let measureContext = null;

const readFont = node => {
  const style = window.getComputedStyle(node);
  return {
    font: `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
    spacing: parseFloat(style.letterSpacing) || 0
  };
};

const advance = (font, glyph) => {
  let widths = glyphWidths.get(font);
  if (!widths) {
    widths = new Map();
    glyphWidths.set(font, widths);
  }
  let width = widths.get(glyph);
  if (width === undefined) {
    measureContext = measureContext || document.createElement('canvas').getContext('2d');
    if (!measureContext) return 0;
    measureContext.font = font;
    width = measureContext.measureText(glyph).width;
    widths.set(glyph, width);
  }
  return width;
};

/** Scrambles `text`, then reveals it one letter at a time, left to right, the first time it scrolls into view. */
export default function DecryptedText({
  text,
  speed = 50,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  className = '',
  parentClassName = '',
  encryptedClassName = '',
  scrambleColor = '',
  ...props
}) {
  const chars = useMemo(() => Array.from(String(text ?? '')), [text]);

  const pool = useMemo(() => {
    const source = Array.from(characters);
    return source.length ? source : chars.filter(char => !isSpace(char));
  }, [chars, characters]);

  const step = Math.max(16, speed);

  const [frame, setFrame] = useState(() => {
    const revealed = chars.map(isSpace);
    return {
      shown: chars.map((char, index) =>
        revealed[index] ? char : pool[(char.codePointAt(0) + index * 7) % pool.length]
      ),
      revealed,
      squeeze: revealed.map(() => 1)
    };
  });

  const containerRef = useRef(null);
  const maskRef = useRef(frame.revealed);
  const queueRef = useRef(null);
  const timerRef = useRef(null);
  const playedRef = useRef(false);
  const engineRef = useRef(null);
  const fontRef = useRef(null);

  const fit = (index, glyph) => {
    const node = containerRef.current;
    if (!fontRef.current && node) fontRef.current = readFont(node);
    const metrics = fontRef.current;
    if (!metrics) return 1;
    const room = advance(metrics.font, chars[index] ?? glyph) + metrics.spacing;
    const need = advance(metrics.font, glyph) + metrics.spacing;
    return need > room + 0.01 ? Math.round(Math.max(0.05, room / need) * 1000) / 1000 : 1;
  };

  const paint = () => {
    const mask = maskRef.current;
    const next = { shown: [], revealed: [], squeeze: [] };

    chars.forEach((char, index) => {
      const hidden = !isSpace(char) && !mask[index];
      const glyph = hidden ? pool[Math.floor(Math.random() * pool.length)] : char;
      next.revealed.push(!hidden);
      next.shown.push(glyph);
      next.squeeze.push(hidden ? fit(index, glyph) : 1);
    });

    setFrame(next);
  };

  const refit = () => {
    setFrame(previous => ({
      ...previous,
      squeeze: previous.shown.map((glyph, index) => (previous.revealed[index] ? 1 : fit(index, glyph)))
    }));
  };

  const stopTicker = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const tick = () => {
    const queue = queueRef.current;
    if (queue) {
      const index = queue.shift();
      if (index !== undefined) {
        maskRef.current = maskRef.current.slice();
        maskRef.current[index] = true;
      }
      if (queue.length === 0) queueRef.current = null;
    }
    paint();
    if (!queueRef.current) stopTicker();
  };

  const reveal = () => {
    if (prefersReducedMotion()) {
      maskRef.current = chars.map(() => true);
      paint();
      return;
    }
    const mask = maskRef.current;
    queueRef.current = chars.flatMap((char, index) => (isSpace(char) || mask[index] ? [] : [index]));
    paint();
    if (!timerRef.current) timerRef.current = setInterval(() => engineRef.current?.tick(), step);
  };

  useIsomorphicLayoutEffect(() => {
    engineRef.current = { tick, paint, reveal, refit };
  });

  useIsomorphicLayoutEffect(() => {
    queueRef.current = null;
    playedRef.current = false;
    const hidden = !prefersReducedMotion();
    maskRef.current = chars.map(char => !hidden || isSpace(char));
    engineRef.current.paint();
  }, [chars]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      const metrics = readFont(node);
      glyphWidths.delete(metrics.font);
      fontRef.current = metrics;
      engineRef.current?.refit();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting) || playedRef.current) return;
        playedRef.current = true;
        engineRef.current?.reveal();
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [chars]);

  const groups = useMemo(() => {
    const result = [];
    let word = null;
    chars.forEach((char, index) => {
      if (isSpace(char)) {
        result.push(char);
        word = null;
        return;
      }
      if (!word) {
        word = { key: index, letters: [] };
        result.push(word);
      }
      word.letters.push(index);
    });
    return result;
  }, [chars]);

  const glyphStyle = index => {
    const squeeze = frame.squeeze[index] ?? 1;
    return squeeze < 1 ? { ...styles.glyph, transform: `translateX(-50%) scaleX(${squeeze})` } : styles.glyph;
  };

  const cellStyle = revealed => {
    const style = revealed ? {} : { ...styles.cell };
    if (scrambleColor) {
      style.transition = revealed ? SETTLE : `color 0.12s linear, opacity ${step}ms linear`;
      if (!revealed) style.color = scrambleColor;
    }
    return style;
  };

  return (
    <span className={parentClassName} ref={containerRef} style={styles.wrapper} {...props}>
      <span style={styles.srOnly}>{chars.join('')}</span>

      <span aria-hidden="true">
        {groups.map(group =>
          typeof group === 'string' ? (
            group
          ) : (
            <span key={group.key} style={styles.word}>
              {group.letters.map(index => {
                const char = chars[index];
                const revealed = frame.revealed[index] ?? true;
                return (
                  <span
                    key={index}
                    className={revealed ? className : encryptedClassName}
                    style={cellStyle(revealed)}
                  >
                    {revealed ? (
                      char
                    ) : (
                      <>
                        <span style={styles.ghost}>{char}</span>
                        <span style={glyphStyle(index)}>{frame.shown[index] ?? char}</span>
                      </>
                    )}
                  </span>
                );
              })}
            </span>
          )
        )}
      </span>
    </span>
  );
}
