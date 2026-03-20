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
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <button
        className="w-full text-left px-4 pt-4 pb-3"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug truncate">
              {structured.title}
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{formatDate(createdAt)}</p>
          </div>
          <svg
            className={`w-5 h-5 text-gray-400 shrink-0 mt-0.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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
                className="text-xs bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-50 dark:border-gray-700 pt-3 space-y-3">
          {/* Summary */}
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {structured.summary}
          </p>

          {/* Sections */}
          {structured.sections?.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
                  {section.heading}
                </h4>
              )}
              <ul className="space-y-1">
                {section.points?.map((point, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span className="text-purple-500 mt-0.5 shrink-0">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Action items */}
          {structured.action_items?.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
                Action Items
              </h4>
              <ul className="space-y-1">
                {structured.action_items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span className="text-green-500 mt-0.5 shrink-0">☐</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Raw transcript toggle */}
          <button
            onClick={() => setShowRaw((v) => !v)}
            className="text-xs text-gray-400 dark:text-gray-500 underline"
          >
            {showRaw ? 'Hide' : 'Show'} raw transcript
          </button>
          {showRaw && (
            <p className="text-xs text-gray-400 dark:text-gray-500 italic bg-gray-50 dark:bg-gray-900 rounded-lg p-3 leading-relaxed">
              {rawTranscript}
            </p>
          )}

          {/* Delete */}
          <button
            onClick={() => onDelete(note.id)}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete note
          </button>
        </div>
      )}
    </div>
  );
}
