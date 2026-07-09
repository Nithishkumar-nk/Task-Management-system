import React from 'react';
import './Loader.css';

const Loader = ({ fullScreen = true }) => {
  return (
    <div className={fullScreen ? 'loader-fullscreen' : 'loader-inline'}>
      <div className="spinner" />
    </div>
  );
};

export default Loader;
