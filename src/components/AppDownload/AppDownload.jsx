import React from 'react';
import './AppDownload.css';
import { assets } from '../../assets/assets'; // Assuming Play Store and App Store images are in your assets

const AppDownload = () => {
  return (
    <div className="app-download"  id='appdownload'>
      <div className="app-download-content">
        <h2>For better experience, download our app</h2>
        <div className="app-download-buttons">
          <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
            <img className="store-icon" src={assets.play_store} alt="Download on Play Store" />
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
            <img className="store-icon" src={assets.app_store} alt="Download on App Store" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default AppDownload;
