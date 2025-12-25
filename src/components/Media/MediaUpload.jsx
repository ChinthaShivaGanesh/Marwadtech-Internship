import React, { useState, useRef } from 'react';
import { mockUploadedImages } from '../../utils/mockData';
import './Media.css';

const MediaUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadedImages, setUploadedImages] = useState(mockUploadedImages);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setError('');
    setUploadSuccess(false);

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPEG, PNG, GIF, etc.)');
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setError('File size must be less than 5MB');
      return;
    }

    setSelectedFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError('Please select an image first');
      return;
    }

    setUploading(true);
    setError('');

    // Simulate API upload delay
    setTimeout(() => {
      const newImage = {
        id: uploadedImages.length + 1,
        url: preview,
        name: selectedFile.name,
        uploadedAt: new Date().toISOString().split('T')[0],
        size: (selectedFile.size / 1024 / 1024).toFixed(2) + 'MB'
      };

      setUploadedImages([newImage, ...uploadedImages]);
      setSelectedFile(null);
      setPreview(null);
      setUploading(false);
      setUploadSuccess(true);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 1500);
  };

  const handleRemove = (id) => {
    setUploadedImages(prev => prev.filter(img => img.id !== id));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const event = { target: { files: [file] } };
      handleFileSelect(event);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="media-upload">
      <div className="upload-section">
        <h2>Upload Image</h2>
        
        <div 
          className="drop-zone"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="drop-zone-content">
            {preview ? (
              <div className="image-preview">
                <img src={preview} alt="Preview" />
                <button 
                  className="remove-preview"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFile(null);
                    setPreview(null);
                    setError('');
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <>
                <div className="upload-icon">📁</div>
                <p className="drop-text">Click to browse or drag and drop</p>
                <p className="file-info">Maximum file size: 5MB</p>
                <p className="file-info">Supported formats: JPEG, PNG, GIF</p>
              </>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="file-input"
          />
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        {selectedFile && (
          <div className="file-details">
            <p>
              <strong>Selected file:</strong> {selectedFile.name}
            </p>
            <p>
              <strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        )}
        
        <button 
          className="upload-btn" 
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Image'}
        </button>
        
        {uploadSuccess && (
          <div className="success-message">
            ✓ Image uploaded successfully!
          </div>
        )}
      </div>
      
      <div className="gallery-section">
        <h3>Uploaded Images ({uploadedImages.length})</h3>
        
        {uploadedImages.length === 0 ? (
          <p className="no-images">No images uploaded yet.</p>
        ) : (
          <div className="image-gallery">
            {uploadedImages.map((image) => (
              <div key={image.id} className="gallery-item">
                <div className="gallery-image-container">
                  <img src={image.url} alt={image.name} className="gallery-image" />
                  <button 
                    className="delete-btn"
                    onClick={() => handleRemove(image.id)}
                  >
                    Delete
                  </button>
                </div>
                <div className="image-info">
                  <p className="image-name">{image.name}</p>
                  <p className="image-date">Uploaded: {image.uploadedAt}</p>
                  {image.size && <p className="image-size">{image.size}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaUpload;