/**
 * MoodSelector Component
 * 
 * Allows users to select interaction modes:
 * 1. Text → Text (default)
 * 2. Text → Voice
 * 3. Voice → Text
 * 4. Voice → Voice
 */

import React, { useState, useRef, useEffect } from 'react';
import './MoodSelector.css';

const MODES = [
  {
    id: 'text-text',
    label: 'Text → Text',
    description: 'Type and read responses',
    icon: '💬',
    input: 'text',
    output: 'text',
  },
  {
    id: 'text-voice',
    label: 'Text → Voice',
    description: 'Type and hear responses',
    icon: '📝🔊',
    input: 'text',
    output: 'voice',
  },
  {
    id: 'voice-text',
    label: 'Voice → Text',
    description: 'Speak and read responses',
    icon: '🎤💬',
    input: 'voice',
    output: 'text',
  },
  {
    id: 'voice-voice',
    label: 'Voice → Voice',
    description: 'Speak and hear responses',
    icon: '🎤🔊',
    input: 'voice',
    output: 'voice',
  },
];

function MoodSelector({ selectedMode, onModeChange, disabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Get current mode details
  const currentMode = MODES.find(mode => mode.id === selectedMode) || MODES[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelectMode = (modeId) => {
    onModeChange(modeId);
    setIsOpen(false);
  };

  return (
    <div className="mood-selector" ref={dropdownRef}>
      <button
        type="button"
        className={`mood-button ${disabled ? 'disabled' : ''}`}
        onClick={handleToggle}
        disabled={disabled}
        title="Select interaction mode"
      >
        <span className="mood-icon">{currentMode.icon}</span>
        <span className="mood-label">{currentMode.label}</span>
        <span className={`mood-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="mood-dropdown">
          <div className="mood-dropdown-header">
            Interaction Mode
          </div>
          {MODES.map((mode) => (
            <div
              key={mode.id}
              className={`mood-option ${mode.id === selectedMode ? 'active' : ''}`}
              onClick={() => handleSelectMode(mode.id)}
            >
              <span className="mood-option-icon">{mode.icon}</span>
              <div className="mood-option-content">
                <div className="mood-option-label">{mode.label}</div>
                <div className="mood-option-description">{mode.description}</div>
              </div>
              {mode.id === selectedMode && (
                <span className="mood-option-check">✓</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MoodSelector;
