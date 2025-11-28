import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [previewImage, setPreviewImage] = useState(null);
  const [fileName, setFileName] = useState('');

  // Load saved image from memory on component mount
  useEffect(() => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setPreviewImage(savedImage);
    }
  }, []);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const imageData = reader.result;
        setPreviewImage(imageData);
        setFileName(file.name);
        
        // Save to localStorage
        localStorage.setItem('profileImage', imageData);
      };
      
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file');
    }
  };

  const handleRemoveImage = () => {
    setPreviewImage(null);
    setFileName('');
    localStorage.removeItem('profileImage');
    
    // Reset file input
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>Profile Picture Upload</h1>
          <p>Upload and preview your profile picture</p>
        </div>

        <div className="upload-section">
          {previewImage ? (
            <div className="preview-container">
              <div className="image-wrapper">
                <img 
                  src={previewImage} 
                  alt="Profile Preview" 
                  className="preview-image"
                />
              </div>
              {fileName && <p className="file-name">{fileName}</p>}
              
              <div className="button-group">
                <label htmlFor="fileInput" className="btn btn-secondary">
                  Choose Different Image
                </label>
                <button onClick={handleRemoveImage} className="btn btn-danger">
                  Remove Image
                </button>
              </div>
            </div>
          ) : (
            <div className="upload-placeholder">
              <div className="upload-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <h3>No Image Selected</h3>
              <p>Choose an image to see the preview</p>
              <label htmlFor="fileInput" className="btn btn-primary">
                Select Image
              </label>
            </div>
          )}
          
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </div>

        <div className="info-box">
          <h4>Tips:</h4>
          <ul>
            <li>Accepted formats: JPG, PNG, GIF, WebP</li>
            <li>Your image is saved locally in your browser</li>
            <li>You can change the image anytime</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;