import { useState } from 'react';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function NoteCard({ note, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const { structured, rawTranscript, createdAt } = note;

  return (
    <div className="rounded-2xl overflow-hidden" style={{background: '#13132b', border: '1px solid #2a2a4a'}}>
      {/* Header */}
      <button
        className="w-full text-left px-4 pt-4 pb-3"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base leading-snug truncate" style={{color: '#e2dff5'}}>
              {structured.title}
            </h3>
            <p className="text-xs mt-0.5" style={{color: '#3d3a5c'}}>{formatDate(createdAt)}</p>
          </div>
          <svg
            className={`w-5 h-5 shrink-0 mt-0.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{color: '#3d3a5c'}}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Tags */}
        {structured.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {structured.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{background: '#1e1b4b', color: '#a5b4fc'}}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 pt-3 space-y-3" style={{borderTop: '1px solid #1e1e3a'}}>
          {/* Summary */}
          <p className="text-sm leading-relaxed" style={{color: '#9d9ac0'}}>
            {structured.summary}
          </p>

          {/* Sections */}
          {structured.sections?.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h4 className="text-sm font-semibold mb-1" style={{color: '#c4bfea'}}>
                  {section.heading}
                </h4>
              )}
              <ul className="space-y-1">
                {section.points?.map((point, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm" style={{color: '#9d9ac0'}}>
                    <span className="mt-0.5 shrink-0" style={{color: '#6366f1'}}>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Action items (repurposed as reflections) */}
          {structured.action_items?.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-1" style={{color: '#c4bfea'}}>
                Reflections
              </h4>
              <ul className="space-y-1">
                {structured.action_items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm" style={{color: '#9d9ac0'}}>
                    <span className="mt-0.5 shrink-0" style={{color: '#818cf8'}}>✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Raw transcript toggle */}
          <button
            onClick={() => setShowRaw((v) => !v)}
            className="text-xs underline"
            style={{color: '#3d3a5c'}}
          >
            {showRaw ? 'Hide' : 'Show'} raw transcript
          </button>
          {showRaw && (
            <p className="text-xs italic rounded-lg p-3 leading-relaxed" style={{color: '#3d3a5c', background: '#0d0d1a'}}>
              {rawTranscript}
            </p>
          )}

          {/* Delete */}
          <button
            onClick={() => onDelete(note.id)}
            className="flex items-center gap-1 text-xs transition-colors"
            style={{color: '#4a2a3a'}}
            onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a2a3a'}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete dream
          </button>
        </div>
      )}
    </div>
  );
}
