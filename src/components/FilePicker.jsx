import React from 'react';
import { Upload, FolderPlus, X } from 'lucide-react';

export function FilePicker({ onFilesSelected, onClose }) {
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const pickFolder = async () => {
    try {
      if ('showDirectoryPicker' in window) {
        const directoryHandle = await window.showDirectoryPicker();
        const files = [];
        for await (const entry of directoryHandle.values()) {
          if (entry.kind === 'file') {
            const file = await entry.getFile();
            if (file.type.startsWith('audio/')) {
              files.push(file);
            }
          }
        }
        if (files.length > 0) {
          onFilesSelected(files);
        }
      } else {
        // Fallback for browsers that don't support showDirectoryPicker
        const input = document.createElement('input');
        input.type = 'file';
        input.webkitdirectory = true;
        input.onchange = (e) => {
          const files = Array.from(e.target.files).filter(f => f.type.startsWith('audio/'));
          if (files.length > 0) onFilesSelected(files);
        };
        input.click();
      }
    } catch (err) {
      console.error("Folder selection failed:", err);
    }
  };

  return (
    <div className="file-picker-overlay" onClick={onClose}>
      <div className="file-picker-content" onClick={(e) => e.stopPropagation()}>
        <button className="picker-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <h2 className="picker-title">Load your Music</h2>
        <p className="picker-desc">Select songs or a folder from your device to start listening.</p>
        
        <div className="picker-actions">
          <label className="picker-btn primary">
            <Upload size={20} />
            <span>Select Files</span>
            <input 
              type="file" 
              multiple 
              accept="audio/*" 
              onChange={handleFileChange} 
              style={{ display: 'none' }}
            />
          </label>
          
          <button className="picker-btn secondary" onClick={pickFolder}>
            <FolderPlus size={20} />
            <span>Select Folder</span>
          </button>
        </div>
        
        <p className="picker-note">Your files stay on your device and are never uploaded.</p>
      </div>
    </div>
  );
}
