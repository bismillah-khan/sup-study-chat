/**
 * VoiceButton Component
 * 
 * Microphone button for voice input
 * Shows visual feedback during recording
 */

import React from 'react';
import './VoiceButton.css';

function VoiceButton({ isRecording, onStartRecording, onStopRecording, disabled }) {
  const handleClick = () => {
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };

  return (
    <button
      type="button"
      className={`voice-button ${isRecording ? 'recording' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      disabled={disabled}
      title={isRecording ? 'Stop recording' : 'Start voice input'}
    >
      {isRecording ? (
        <>
          <span className="mic-icon recording-pulse">🎤</span>
          <span className="recording-indicator"></span>
        </>
      ) : (
        <span className="mic-icon">🎤</span>
      )}
    </button>
  );
}

export default VoiceButton;
