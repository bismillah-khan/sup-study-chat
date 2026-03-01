/**
 * Voice Utilities for Sup Study Chat
 * 
 * Provides Speech-to-Text (STT) and Text-to-Speech (TTS) functionality
 * using browser APIs for fully offline operation.
 */

// ============================================
// TEXT-TO-SPEECH (TTS) UTILITIES
// ============================================

let currentSpeechUtterance = null;

/**
 * Speak text using browser's SpeechSynthesis API
 * @param {string} text - Text to speak
 * @param {object} options - TTS options
 * @returns {Promise} - Resolves when speech completes
 */
export const speakText = (text, options = {}) => {
  return new Promise((resolve, reject) => {
    // Check if Speech Synthesis is supported
    if (!('speechSynthesis' in window)) {
      reject(new Error('Text-to-Speech not supported in this browser'));
      return;
    }

    // Stop any ongoing speech
    stopSpeaking();

    // Create speech utterance
    const utterance = new SpeechSynthesisUtterance(text);
    currentSpeechUtterance = utterance;

    // Configure voice settings
    utterance.rate = options.rate || 1.0;    // Speed (0.1 to 10)
    utterance.pitch = options.pitch || 1.0;  // Pitch (0 to 2)
    utterance.volume = options.volume || 1.0; // Volume (0 to 1)
    utterance.lang = options.lang || 'en-US';

    // Select voice if specified
    if (options.voiceName) {
      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = voices.find(voice => voice.name === options.voiceName);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    }

    // Event handlers
    utterance.onend = () => {
      currentSpeechUtterance = null;
      resolve();
    };

    utterance.onerror = (event) => {
      currentSpeechUtterance = null;
      reject(new Error(`Speech error: ${event.error}`));
    };

    // Start speaking
    window.speechSynthesis.speak(utterance);
  });
};

/**
 * Stop currently playing speech
 */
export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    currentSpeechUtterance = null;
  }
};

/**
 * Check if speech is currently playing
 * @returns {boolean}
 */
export const isSpeaking = () => {
  return window.speechSynthesis?.speaking || false;
};

/**
 * Get available voices
 * @returns {Array} - List of available voices
 */
export const getAvailableVoices = () => {
  if (!('speechSynthesis' in window)) {
    return [];
  }
  return window.speechSynthesis.getVoices();
};

// ============================================
// SPEECH-TO-TEXT (STT) UTILITIES
// ============================================

let recognitionInstance = null;

/**
 * Start voice recognition
 * @param {object} options - Recognition options
 * @returns {Promise<string>} - Recognized text
 */
export const startVoiceRecognition = (options = {}) => {
  return new Promise((resolve, reject) => {
    // Check for browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      reject(new Error('Speech Recognition not supported in this browser'));
      return;
    }

    // Create recognition instance
    const recognition = new SpeechRecognition();
    recognitionInstance = recognition;

    // Configure recognition
    recognition.continuous = options.continuous || false; // Single result
    recognition.interimResults = options.interimResults || false;
    recognition.lang = options.lang || 'en-US';
    recognition.maxAlternatives = options.maxAlternatives || 1;

    let finalTranscript = '';

    // Handle results
    recognition.onresult = (event) => {
      let interimTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      // Call interim callback if provided
      if (options.onInterim && interimTranscript) {
        options.onInterim(interimTranscript);
      }

      // If in continuous mode, call ongoing callback
      if (options.onResult && finalTranscript) {
        options.onResult(finalTranscript.trim());
      }
    };

    // Handle end of recognition
    recognition.onend = () => {
      recognitionInstance = null;
      resolve(finalTranscript.trim());
    };

    // Handle errors
    recognition.onerror = (event) => {
      recognitionInstance = null;
      
      // Handle specific errors
      let errorMsg = 'Speech recognition error';
      if (event.error === 'no-speech') {
        errorMsg = 'No speech detected. Please try again.';
      } else if (event.error === 'audio-capture') {
        errorMsg = 'Microphone not available.';
      } else if (event.error === 'not-allowed') {
        errorMsg = 'Microphone permission denied.';
      } else if (event.error === 'network') {
        errorMsg = 'Network error during recognition.';
      } else {
        errorMsg = `Recognition error: ${event.error}`;
      }
      
      reject(new Error(errorMsg));
    };

    // Start recognition
    try {
      recognition.start();
    } catch (error) {
      recognitionInstance = null;
      reject(error);
    }
  });
};

/**
 * Stop voice recognition
 */
export const stopVoiceRecognition = () => {
  if (recognitionInstance) {
    recognitionInstance.stop();
    recognitionInstance = null;
  }
};

/**
 * Check if voice recognition is active
 * @returns {boolean}
 */
export const isRecognitionActive = () => {
  return recognitionInstance !== null;
};

/**
 * Check if browser supports voice features
 * @returns {object} - Support status for TTS and STT
 */
export const checkVoiceSupport = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  return {
    tts: 'speechSynthesis' in window,
    stt: !!SpeechRecognition,
    fullSupport: 'speechSynthesis' in window && !!SpeechRecognition,
  };
};

// Export browser support check
export const voiceSupport = checkVoiceSupport();
