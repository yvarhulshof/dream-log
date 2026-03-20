import { useState } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { structureMemo } from '../lib/gemini';

export function VoiceRecorder({ onNoteSaved }) {
  const { transcript, interimTranscript, isListening, error, isSupported, start, stop, reset } =
    useSpeechRecognition();
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingError, setProcessingError] = useState(null);

  const displayText = transcript + (interimTranscript ? ' ' + interimTranscript : '');

  async function handleStop() {
    stop();
    const finalTranscript = transcript;
    if (!finalTranscript.trim()) return;

    setIsProcessing(true);
    setProcessingError(null);
    try {
      const structured = await structureMemo(finalTranscript);
      onNoteSaved(finalTranscript, structured);
      reset();
    } catch (err) {
      setProcessingError('Failed to structure note. Check your API key and try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  }

  if (!isSupported) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Browser Not Supported
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Speech recognition requires Chrome on Android, or Safari on iOS. Please open this app in
          a supported browser.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-between flex-1 px-6 py-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Voice Memo</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {isListening ? 'Listening...' : isProcessing ? 'Structuring your note...' : 'Tap to start recording'}
        </p>
      </div>

      {/* Transcript display */}
      <div className="w-full flex-1 my-6 overflow-y-auto">
        {displayText ? (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 min-h-24">
            <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
              {transcript}
              {interimTranscript && (
                <span className="text-gray-400 dark:text-gray-500"> {interimTranscript}</span>
              )}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full min-h-24">
            <p className="text-gray-400 dark:text-gray-500 text-sm italic">
              {isListening ? 'Start speaking...' : 'Your transcript will appear here'}
            </p>
          </div>
        )}
      </div>

      {/* Errors */}
      {(error || processingError) && (
        <div className="w-full mb-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-xl p-3">
          <p className="text-red-600 dark:text-red-400 text-sm text-center">{error || processingError}</p>
        </div>
      )}

      {/* Mic button */}
      <div className="flex flex-col items-center gap-4">
        {isProcessing ? (
          <div className="w-24 h-24 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : isListening ? (
          <button
            onClick={handleStop}
            className="w-24 h-24 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 transition-all shadow-lg flex items-center justify-center"
            aria-label="Stop recording"
          >
            <div className="w-8 h-8 rounded bg-white" />
          </button>
        ) : (
          <button
            onClick={start}
            className="w-24 h-24 rounded-full bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all shadow-lg flex items-center justify-center"
            aria-label="Start recording"
          >
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1a4 4 0 0 1 4 4v7a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 18.93V21h2v-1.07A8.001 8.001 0 0 0 20 12h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
            </svg>
          </button>
        )}

        <p className="text-xs text-gray-400 dark:text-gray-500">
          {isListening ? 'Tap the square to stop' : isProcessing ? 'Please wait...' : 'Tap the mic to record'}
        </p>
      </div>
    </div>
  );
}
