import React, { memo } from 'react';

import { LoadingOverlayProps } from './LoadingOverlay.models';

import './LoadingOverlay.scss';

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="loading-overlay">
      <div className="spinner" role="status" aria-label="Loading" />
    </div>
  );
};

export default memo(LoadingOverlay);
