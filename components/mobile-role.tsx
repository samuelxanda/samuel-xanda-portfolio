"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import DecryptedText from "@/components/DecryptedText";
import { useIntroReady } from "@/components/intro-gate";

const SPEED = 42;
const HOLD = 1600;
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+";

type RoleProps = {
  texts: string[];
};

const lettersIn = (value: string) => value.replace(/\s/g, "").length;

const fitSize = (sample: string, target: number, fontFamily: string) => {
  const probe = document.createElement("span");
  probe.textContent = sample;
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.style.whiteSpace = "nowrap";
  probe.style.fontFamily = fontFamily;
  probe.style.fontSize = "100px";
  probe.style.letterSpacing = "0";
  document.body.appendChild(probe);
  const width = probe.getBoundingClientRect().width;
  probe.remove();
  if (width < 1) return 0;
  return (100 * target) / width;
};

const shared = {
  speed: SPEED,
  scrambleColor: "#ffd0c4",
  characters: CHARACTERS,
  className: "palm-revealed",
  encryptedClassName: "palm-encrypted",
};

function TwoLineRole({ texts, className }: RoleProps & { className: string }) {
  const ready = useIntroReady();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [secondSize, setSecondSize] = useState(0);
  const phrase = texts[index] ?? texts[0] ?? "";
  const [lead, title = ""] = phrase.split("\n");

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const target = root.clientWidth;
      if (target < 8 || !title) return;
      const next = fitSize(title, target, getComputedStyle(root).fontFamily);
      setSecondSize((current) => (Math.abs(current - next) < 0.5 ? current : next));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [title]);

  useEffect(() => {
    if (!ready) return;
    const steps = Math.max(lettersIn(lead), lettersIn(title));
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % texts.length),
      steps * SPEED + HOLD,
    );
    return () => window.clearTimeout(timer);
  }, [ready, index, lead, texts.length, title]);

  return (
    <span className={className} ref={rootRef} data-role={index}>
      {ready ? (
        <>
          <DecryptedText key={`${index}-lead`} text={lead} parentClassName="palm-line" {...shared} />
          <span
            className="palm-line palm-line-fit"
            style={secondSize > 0 ? { fontSize: `${secondSize}px` } : undefined}
          >
            <DecryptedText key={`${index}-title`} text={title} parentClassName="palm-line" {...shared} />
          </span>
        </>
      ) : (
        <>
          <span className="palm-line palm-revealed">{lead}</span>
          <span
            className="palm-line palm-line-fit palm-revealed"
            style={secondSize > 0 ? { fontSize: `${secondSize}px` } : undefined}
          >
            {title}
          </span>
        </>
      )}
    </span>
  );
}

export function DeskRole({ texts }: RoleProps) {
  return <TwoLineRole texts={texts} className="word-desk-role" />;
}

export default function MobileRole({ texts }: RoleProps) {
  return <TwoLineRole texts={texts} className="word-palm" />;
}
