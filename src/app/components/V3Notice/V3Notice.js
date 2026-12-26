'use client';
import { useEffect, useState } from 'react';
import styles from './V3Notice.module.scss';

const STORAGE_KEY = 'v3-notice-dismissed';
const V3_URL = 'https://wneve.dev';
const SHOW_DELAY_MS = 1500;

function isDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // storage unavailable: the notice will just show again next visit
  }
}

export default function V3Notice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isDismissed()) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    const timer = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      rememberDismissal();
      setVisible(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  function dismiss() {
    rememberDismissal();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className={styles.notice}
      role="dialog"
      aria-labelledby="v3-notice-title"
      aria-live="polite"
    >
      <button type="button" className={styles.close} aria-label="Dismiss" onClick={dismiss}>
        ×
      </button>
      <p id="v3-notice-title" className={styles.title}>~/willneve/v3</p>
      <p className={styles.body}>There&apos;s a new version of this site.</p>
      <a href={V3_URL} className={styles.link} onClick={rememberDismissal}>
        <span aria-hidden="true">▶</span> Visit v3
      </a>
      <p className={styles.muted}>You&apos;re on ~/willneve/v2</p>
    </div>
  );
}
