import React, { useState, useEffect } from 'react';
import api from './services/api';
import MoodSelector from './components/MoodSelector';
import VoiceButton from './components/VoiceButton';
import FileAttachment from './components/FileAttachment';
import { 
  speakText, 
  stopSpeaking, 
  isSpeaking,
  startVoiceRecognition, 
  stopVoiceRecognition,
  voiceSupport 
} from './utils/voiceUtils';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  
  // MODE: Interaction mode state
  const [interactionMode, setInteractionMode] = useState('text-text');
  
  // VOICE: Voice-related state
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeakingState, setIsSpeakingState] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // FILES: File attachment state
  const [attachedFileIds, setAttachedFileIds] = useState([]);

  // Backend connection check: ping backend on mount
  useEffect(() => {
    let isMounted = true;
    const checkHealth = async () => {
      try {
        // Try to ping backend health endpoint
        await api.get('/health');
        if (isMounted) setConnected(true);
      } catch (err) {
        if (isMounted) setConnected(false);
      }
    };
    checkHealth();
    // Optionally, poll every 30s
    const interval = setInterval(checkHealth, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // MODE: Get current mode details
  const getCurrentModeDetails = () => {
    const [inputMode, outputMode] = interactionMode.split('-');
    return { inputMode, outputMode };
  };

  // VOICE: Start voice recording
  const handleStartRecording = async () => {
    if (!voiceSupport.stt) {
      alert('Speech recognition is not supported in your browser.');
      return;
    }

    setIsRecording(true);
    setStatusMessage('🎤 Listening...');

    try {
      const transcript = await startVoiceRecognition({
        continuous: false,
        interimResults: false,
      });

      if (transcript) {
        setInput(transcript);
        setStatusMessage('');
      }
    } catch (error) {
      console.error('Voice recognition error:', error);
      setStatusMessage(`❌ ${error.message}`);
      setTimeout(() => setStatusMessage(''), 3000);
    } finally {
      setIsRecording(false);
    }
  };

  // VOICE: Stop voice recording
  const handleStopRecording = () => {
    stopVoiceRecognition();
    setIsRecording(false);
    setStatusMessage('');
  };

  // VOICE: Stop speech output
  const handleStopSpeaking = () => {
    stopSpeaking();
    setIsSpeakingState(false);
    setStatusMessage('');
  };

  // MODE: Send message (handles all interaction modes and file attachments)
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userInput = input.trim();
    const { inputMode, outputMode} = getCurrentModeDetails();
    
    // Stop any ongoing speech
    if (isSpeaking()) {
      handleStopSpeaking();
    }
    
    // Add user message to chat
    const userMessage = { 
      role: 'user', 
      content: userInput,
      hasFiles: attachedFileIds.length > 0
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setStatusMessage(attachedFileIds.length > 0 
      ? '📄 Processing files and thinking...' 
      : '💭 Sup Study Chat is thinking...');

    try {
      let response;
      
      // FILES: Use different endpoint if files are attached
      if (attachedFileIds.length > 0) {
        response = await api.post('/chat/message-with-files', {
          message: userInput,
          file_ids: attachedFileIds,
          input_mode: inputMode,
          output_mode: outputMode,
        });
        
        // Clear attached files after sending
        setAttachedFileIds([]);
      } else {
        // Send regular message without files
        response = await api.post('/chat/message', {
          message: userInput,
          input_mode: inputMode,
          output_mode: outputMode,
        });
      }

      // Properly extract response data
      const responseContent = response.data?.data?.response;
      
      if (!responseContent) {
        throw new Error('No response received from server');
      }

      // Add assistant response
      const assistantMessage = {
        role: 'assistant',
        content: responseContent,
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // MODE: Handle voice output if enabled
      if (outputMode === 'voice') {
        setStatusMessage('🔊 Speaking...');
        setIsSpeakingState(true);
        
        try {
          await speakText(responseContent, {
            rate: 1.0,
            pitch: 1.0,
            volume: 1.0,
          });
        } catch (speechError) {
          console.error('TTS error:', speechError);
        } finally {
          setIsSpeakingState(false);
          setStatusMessage('');
        }
      } else {
        setStatusMessage('');
      }
    } catch (error) {
      // Proper error extraction handling
      let errorMsg = 'Unknown error occurred';
      
      // Handle timeout errors specifically
      if (error.isTimeout || (error.code === 'ECONNABORTED' && error.message?.includes('timeout'))) {
        errorMsg = `Request timeout: The AI model is taking longer than expected (>${Math.floor(parseInt(process.env.REACT_APP_API_TIMEOUT || 120000) / 1000)}s). ` +
                   `This can happen with complex queries or when the CPU is busy. Please try again or simplify your message.`;
      }
      // Check for network errors
      else if (error.code === 'ERR_NETWORK' || !error.response) {
        errorMsg = 'Network error: Cannot reach the server.';
      }
      // Check for API error response
      else if (error.response?.data) {
        const errorData = error.response.data;
        errorMsg = errorData.detail || errorData.message || errorData.error || 'Server error';
      } 
      // Check for error message property
      else if (error.message) {
        errorMsg = error.message;
      }
      
      // Log error for debugging
      if (process.env.REACT_APP_DEBUG === 'true') {
        console.error('Chat error:', error);
      }
      
      // Add error message to chat
      const errorMessage = {
        role: 'assistant',
        content: `❌ Error: ${errorMsg}`,
      };
      setMessages(prev => [...prev, errorMessage]);
      setStatusMessage('');
    } finally {
      setLoading(false);
    }
  };

  // MODE: Handle mode change
  const handleModeChange = (newMode) => {
    // Stop any ongoing voice activity
    if (isRecording) {
      handleStopRecording();
    }
    if (isSpeaking()) {
      handleStopSpeaking();
    }
    
    setInteractionMode(newMode);
    setStatusMessage('');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      stopVoiceRecognition();
    };
  }, []);

  // Check if voice input is needed
  const { inputMode } = getCurrentModeDetails();
  const needsVoiceInput = inputMode === 'voice';

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sup Study Chat</h1>
        <div className="header-controls">
          <MoodSelector 
            selectedMode={interactionMode}
            onModeChange={handleModeChange}
            disabled={loading || !connected}
          />
          <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
            {connected ? '● Connected' : '● Disconnected'}
          </div>
        </div>
      </header>

      <main className="chat-container">
        <div className="messages">
          {messages.length === 0 ? (
            <div className="welcome">
              <h2>Welcome to Sup Study Chat</h2>
              <p>An offline AI assistant with multimodal interaction and file support</p>
              {/* Backend connection banner removed */}
              {!voiceSupport.fullSupport && (
                <div className="info-banner">
                  ℹ️ Voice features may be limited in your browser
                </div>
              )}
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`message message-${msg.role}`}>
                <div className="message-role">{msg.role === 'user' ? 'You' : 'Sup Study Chat'}</div>
                <div className="message-content">{msg.content}</div>
                {msg.hasFiles && <div className="message-badge">📎 With files</div>}
              </div>
            ))
          )}
          {loading && <div className="message message-loading">Sup Study Chat is thinking...</div>}
        </div>

        {/* STATUS: Voice activity indicators */}
        {statusMessage && (
          <div className="status-bar">
            <span className="status-message">{statusMessage}</span>
            {isSpeakingState && (
              <button 
                className="stop-speaking-button"
                onClick={handleStopSpeaking}
              >
                🛑 Stop Speaking
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleSendMessage} className="input-form">
          {/* FILES: File attachment button */}
          <FileAttachment
            onFilesChange={setAttachedFileIds}
            disabled={loading || !connected}
          />
          
          {/* MODE: Show voice button for voice input modes */}
          {needsVoiceInput && (
            <VoiceButton
              isRecording={isRecording}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              disabled={loading || !connected || !voiceSupport.stt}
            />
          )}
          
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={needsVoiceInput ? "Tap mic or type..." : "Type your message..."}
            disabled={loading || !connected}
          />
          
          <button type="submit" disabled={loading || !connected || !input.trim()}>
            {loading ? 'Sending...' : attachedFileIds.length > 0 ? `Send with ${attachedFileIds.length} file(s)` : 'Send'}
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;
