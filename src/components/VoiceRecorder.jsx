import { useState } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { structureMemo } from '../lib/gemini';
import { transcribeAudio } from '../lib/groq';

export function VoiceRecorder({ onNoteSaved }) {
  const { isListening, error, isSupported, start, stop, reset } = useSpeechRecognition();
  const [transcript, setTranscript] = useState('');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingError, setProcessingError] = useState(null);

  async function handleStop() {
    const blob = await stop();
    if (!blob) return;

    setIsTranscribing(true);
    setProcessingError(null);
    let text;
    try {
      text = await transcribeAudio(blob);
    } catch (err) {
      setProcessingError('Transcription failed. Check your Groq API key and try again.');
      setIsTranscribing(false);
      console.error(err);
      return;
    }
    setIsTranscribing(false);
    setTranscript(text);

    if (!text.trim()) return;

    setIsProcessing(true);
    try {
      const structured = await structureMemo(text);
      onNoteSaved(text, structured);
      reset();
      setTranscript('');
    } catch (err) {
      setProcessingError('Failed to analyse dream. Check your Gemini API key and try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  }

  const isBusy = isTranscribing || isProcessing;

  const statusText = isListening
    ? 'Listening...'
    : isTranscribing
    ? 'Transcribing your dream...'
    : isProcessing
    ? 'Analysing your dream...'
    : 'Tap to narrate your dream';

  if (!isSupported) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-semibold mb-2" style={{color: '#c4bfea'}}>
          Browser Not Supported
        </h2>
        <p style={{color: '#6b6890'}}>
          Audio recording requires a modern browser. Please try Chrome, Firefox, or Safari.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-between flex-1 px-6 py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{color: '#e2dff5', letterSpacing: '0.02em'}}>Dream Log</h1>
        <p className="text-sm mt-1" style={{color: '#6b6890'}}>{statusText}</p>
      </div>

      {/* Transcript / recording indicator */}
      <div className="w-full flex-1 my-6 overflow-y-auto">
        {transcript ? (
          <div className="rounded-2xl p-4 min-h-24" style={{background: '#16162e', border: '1px solid #2a2a4a'}}>
            <p className="leading-relaxed" style={{color: '#c4bfea'}}>{transcript}</p>
          </div>
        ) : isListening ? (
          <div className="flex items-center justify-center h-full min-h-24 gap-2">
            <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:-0.3s]" style={{background: '#818cf8'}} />
            <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:-0.15s]" style={{background: '#818cf8'}} />
            <span className="w-2 h-2 rounded-full animate-bounce" style={{background: '#818cf8'}} />
          </div>
        ) : (
          <div className="flex items-center justify-center h-full min-h-24">
            <p className="text-sm italic" style={{color: '#3d3a5c'}}>
              Speak your dream while it's still fresh...
            </p>
          </div>
        )}
      </div>

      {/* Errors */}
      {(error || processingError) && (
        <div className="w-full mb-4 rounded-xl p-3" style={{background: '#2a1a2e', border: '1px solid #4a2a4a'}}>
          <p className="text-sm text-center" style={{color: '#f87171'}}>
            {error || processingError}
          </p>
        </div>
      )}

      {/* Mic button */}
      <div className="flex flex-col items-center gap-4">
        {isBusy ? (
          <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{background: '#1a1a3a'}}>
            <div className="w-8 h-8 rounded-full animate-spin" style={{border: '4px solid #312e81', borderTopColor: '#818cf8'}} />
          </div>
        ) : isListening ? (
          <button
            onClick={handleStop}
            className="w-24 h-24 rounded-full active:scale-95 transition-all shadow-lg flex items-center justify-center"
            style={{background: '#4f1d6b', boxShadow: '0 0 24px #7c3aed55'}}
            aria-label="Stop recording"
          >
            <div className="w-8 h-8 rounded" style={{background: '#e2dff5'}} />
          </button>
        ) : (
          <button
            onClick={start}
            className="w-24 h-24 rounded-full active:scale-95 transition-all shadow-lg flex items-center justify-center"
            style={{background: 'linear-gradient(135deg, #3730a3, #6d28d9)', boxShadow: '0 0 32px #4f46e540'}}
            aria-label="Start recording"
          >
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" style={{color: '#e2dff5'}}>
              <path d="M12 1a4 4 0 0 1 4 4v7a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 18.93V21h2v-1.07A8.001 8.001 0 0 0 20 12h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
            </svg>
          </button>
        )}

        <p className="text-xs" style={{color: '#3d3a5c'}}>
          {isListening
            ? 'Tap the square to stop'
            : isBusy
            ? 'Please wait...'
            : 'Tap the moon to begin'}
        </p>
      </div>
    </div>
  );
}
