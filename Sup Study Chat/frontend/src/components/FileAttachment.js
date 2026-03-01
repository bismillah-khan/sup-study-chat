import React, { useState, useRef } from 'react';
import api from '../services/api';
import './FileAttachment.css';

/**
 * FileAttachment Component
 * 
 * Provides file/image attachment functionality for chat interface.
 * Features:
 * - Attach documents (PDF, DOCX, TXT, CSV)
 * - Attach images (PNG, JPG, JPEG)
 * - Multiple file support
 * - File preview before sending
 * - Remove files
 * - Upload status
 */
const FileAttachment = ({ onFilesChange, disabled }) => {
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  // Supported file types
  const ACCEPTED_TYPES = {
    // Documents
    'application/pdf': ['.pdf'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    'application/msword': ['.doc'],
    'text/plain': ['.txt'],
    'text/csv': ['.csv'],
    'text/markdown': ['.md'],
    // Images
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/bmp': ['.bmp'],
    'image/gif': ['.gif']
  };

  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB
  const MAX_FILES = 5;

  const acceptString = Object.values(ACCEPTED_TYPES).flat().join(',');

  /**
   * Handle file selection
   */
  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    // Clear previous error
    setError(null);

    // Check number of files
    if (files.length + selectedFiles.length > MAX_FILES) {
      setError(`Maximum ${MAX_FILES} files allowed`);
      return;
    }

    // Validate files
    const validFiles = [];
    for (const file of selectedFiles) {
      // Check size
      if (file.size > MAX_FILE_SIZE) {
        setError(`File "${file.name}" is too large (max 50 MB)`);
        continue;
      }

      // Check if already added
      if (files.some(f => f.name === file.name && f.size === file.size)) {
        continue; // Skip duplicates
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      const newFiles = [...files, ...validFiles];
      setFiles(newFiles);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Remove a file from the list
   */
  const handleRemoveFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    
    // Also remove from uploaded files if it was uploaded
    if (uploadedFiles[index]) {
      const newUploadedFiles = uploadedFiles.filter((_, i) => i !== index);
      setUploadedFiles(newUploadedFiles);
      
      // Notify parent
      if (onFilesChange) {
        onFilesChange(newUploadedFiles.map(f => f.file_id));
      }
    }
  };

  /**
   * Upload all files to the server
   */
  const handleUploadFiles = async () => {
    if (files.length === 0) return;

    setUploading(true);
    setProcessing(false);
    setError(null);

    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('files', file);
      });
      formData.append('process_immediately', 'true');

      // Show uploading state
      console.log('📤 Uploading files...', files.map(f => f.name));

      // Use axios instance with correct server URL
      const response = await api.post('/files/upload-multiple', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload progress: ${percentCompleted}%`);
        }
      });

      console.log('✅ Upload complete, processing files...');
      setUploading(false);
      setProcessing(true);

      const data = response.data;
      
      // Extract successful uploads
      const successful = data.results.filter(r => r.status === 'uploaded');
      setUploadedFiles(successful);

      // Notify parent component with file IDs
      if (onFilesChange) {
        onFilesChange(successful.map(f => f.file_id));
      }

      // Check for errors
      const failed = data.results.filter(r => r.status === 'error');
      if (failed.length > 0) {
        setError(`${failed.length} file(s) failed to upload`);
      } else {
        console.log('✅ All files processed successfully');
      }

    } catch (err) {
      console.error('Upload error:', err);
      const errorMsg = err.response?.data?.detail || err.message || 'Upload failed';
      setError(`Failed to upload files: ${errorMsg}`);
    } finally {
      setUploading(false);
      setProcessing(false);
    }
  };

  /**
   * Clear all files
   */
  const handleClearAll = () => {
    setFiles([]);
    setUploadedFiles([]);
    setError(null);
    
    if (onFilesChange) {
      onFilesChange([]);
    }
  };

  /**
   * Trigger file input click
   */
  const handleAttachClick = () => {
    if (fileInputRef.current && !disabled) {
      fileInputRef.current.click();
    }
  };

  /**
   * Get file icon based on type
   */
  const getFileIcon = (file) => {
    const name = file.name.toLowerCase();
    if (name.endsWith('.pdf')) return '📄';
    if (name.endsWith('.docx') || name.endsWith('.doc')) return '📝';
    if (name.endsWith('.txt') || name.endsWith('.md')) return '📃';
    if (name.endsWith('.csv') || name.endsWith('.xlsx') || name.endsWith('.xls')) return '📊';
    if (name.match(/\.(jpg|jpeg|png|gif|bmp|webp)$/)) return '🖼️';
    return '📎';
  };

  /**
   * Format file size
   */
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="file-attachment">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptString}
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        disabled={disabled}
      />

      {/* Attach button */}
      <button
        type="button"
        className="attach-button"
        onClick={handleAttachClick}
        disabled={disabled || uploading}
        title="Attach files or images"
      >
        📎
      </button>

      {/* File preview panel (shown when files are selected) */}
      {files.length > 0 && (
        <div className="file-preview-panel">
          <div className="file-preview-header">
            <span className="file-count">
              {files.length} file{files.length !== 1 ? 's' : ''} selected
            </span>
            <button
              type="button"
              className="clear-all-btn"
              onClick={handleClearAll}
              disabled={uploading}
            >
              Clear All
            </button>
          </div>

          {/* File list */}
          <div className="file-list">
            {files.map((file, index) => (
              <div key={index} className="file-item">
                <span className="file-icon">{getFileIcon(file)}</span>
                <div className="file-info">
                  <div className="file-name" title={file.name}>
                    {file.name}
                  </div>
                  <div className="file-size">{formatFileSize(file.size)}</div>
                  {uploadedFiles[index] && (
                    <div className="file-status uploaded">✓ Uploaded</div>
                  )}
                </div>
                <button
                  type="button"
                  className="remove-file-btn"
                  onClick={() => handleRemoveFile(index)}
                  disabled={uploading}
                  title="Remove file"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Upload button */}
          {uploadedFiles.length < files.length && (
            <button
              type="button"
              className="upload-files-btn"
              onClick={handleUploadFiles}
              disabled={uploading || processing || files.length === 0}
            >
              {uploading ? '⏳ Uploading...' : processing ? '🔄 Processing...' : '⬆️ Upload Files'}
            </button>
          )}

          {/* Processing indicator */}
          {processing && (
            <div className="file-info-msg">
              🔄 Processing files (extracting text, analyzing...)
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="file-error">
              ⚠️ {error}
            </div>
          )}

          {/* Upload success message */}
          {uploadedFiles.length === files.length && uploadedFiles.length > 0 && !processing && (
            <div className="file-success">
              ✓ All files uploaded and ready
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FileAttachment;
