// Inline "?" that reveals a plain-English definition on hover/focus.
// Definitions come from the glossary so terminology stays consistent.

import { define } from '../data/glossary';

export default function InfoTip({ term, text }) {
  const tip = text || define(term);
  if (!tip) return null;
  return (
    <span className="infotip" tabIndex={0} aria-label={`${term}: ${tip}`}>
      ?
      <span className="infotip-box" role="tooltip">
        <strong>{term}</strong>
        {tip}
      </span>
    </span>
  );
}
