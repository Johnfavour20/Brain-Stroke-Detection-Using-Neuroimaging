import React, { useState, useRef, useEffect } from 'react';
import { Upload, Brain, FileImage, Activity, CheckCircle, AlertCircle, Download, Eye, Zap, Shield } from 'lucide-react';

const StrokeDetectionApp = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type.includes('dicom'))) {
      setSelectedFile(file);
      setAnalysisResult(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsAnalyzing(false);
            setAnalysisResult({
              strokeDetected: true,
              strokeType: 'Ischemic',
              confidence: 94.7,
              affectedRegion: 'Left Middle Cerebral Artery Territory',
              severity: 'Moderate',
              recommendations: [
                'Immediate medical attention required',
                'Consider thrombolytic therapy',
                'Monitor vital signs closely'
              ]
            });
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setUploadProgress(0);
  };

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <nav className="navbar navbar-expand-lg" style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div className="container">
          <div className="navbar-brand d-flex align-items-center text-white">
            <Brain size={32} className="me-2" style={{ color: '#87ceeb' }} />
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>NeuroStroke AI</span>
          </div>
          <div className="navbar-nav ms-auto">
            <div className="nav-item">
              <span className="nav-link text-white-50">University of Port Harcourt</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        {/* Hero Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="display-4 fw-bold text-white mb-4">
              Brain Stroke Detection Using Neuroimaging
            </h1>
            <p className="lead text-white-75 mb-4" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Advanced AI-powered system for rapid and accurate detection of brain strokes using 
              CT and MRI neuroimaging with interpretable deep learning models.
            </p>
            <div className="row g-4 mt-4">
              <div className="col-md-4">
                <div className="d-flex align-items-center justify-content-center text-white">
                  <Zap size={24} className="me-2" style={{ color: '#87ceeb' }} />
                  <span>Real-time Analysis</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="d-flex align-items-center justify-content-center text-white">
                  <Eye size={24} className="me-2" style={{ color: '#87ceeb' }} />
                  <span>Interpretable AI</span>
                </div>
              </div>
              <div className="col-md-4">
                <div className="d-flex align-items-center justify-content-center text-white">
                  <Shield size={24} className="me-2" style={{ color: '#87ceeb' }} />
                  <span>Clinical Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="row g-4">
          {/* Upload Section */}
          <div className="col-lg-6">
            <div className="card h-100" style={{ 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="card-body p-4">
                <h3 className="card-title mb-4" style={{ color: '#667eea' }}>
                  <FileImage size={28} className="me-2" />
                  Upload Neuroimaging Scan
                </h3>
                
                <div
                  className={`border-2 border-dashed rounded-4 p-5 text-center ${
                    isDragging ? 'border-primary bg-light' : 'border-secondary'
                  }`}
                  style={{ 
                    minHeight: '200px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: isDragging ? '#f8f9ff' : 'transparent'
                  }}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={48} className="text-muted mb-3" />
                  <h5 className="text-muted mb-2">Drop your scan here or click to browse</h5>
                  <p className="text-muted small mb-0">
                    Supports CT, MRI scans (JPEG, PNG, DICOM)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="d-none"
                    accept=".jpg,.jpeg,.png,.dcm"
                    onChange={(e) => handleFileSelect(e.target.files[0])}
                  />
                </div>

                {selectedFile && (
                  <div className="mt-4 p-3 bg-light rounded-3">
                    <div className="d-flex align-items-center mb-2">
                      <FileImage size={20} className="me-2 text-primary" />
                      <span className="fw-medium">{selectedFile.name}</span>
                    </div>
                    <div className="small text-muted">
                      Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </div>
                  </div>
                )}

                {selectedFile && !isAnalyzing && !analysisResult && (
                  <button
                    className="btn btn-primary btn-lg w-100 mt-4 rounded-pill"
                    onClick={simulateAnalysis}
                    style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', border: 'none' }}
                  >
                    <Activity size={20} className="me-2" />
                    Analyze Brain Scan
                  </button>
                )}

                {isAnalyzing && (
                  <div className="mt-4">
                    <div className="d-flex align-items-center mb-2">
                      <Activity size={20} className="me-2 text-primary" />
                      <span>Analyzing neuroimaging data...</span>
                    </div>
                    <div className="progress rounded-pill" style={{ height: '8px' }}>
                      <div
                        className="progress-bar rounded-pill"
                        style={{ 
                          width: `${uploadProgress}%`,
                          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                        }}
                      ></div>
                    </div>
                    <div className="text-center mt-2 small text-muted">
                      {uploadProgress}% Complete
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="col-lg-6">
            <div className="card h-100" style={{ 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="card-body p-4">
                <h3 className="card-title mb-4" style={{ color: '#667eea' }}>
                  <Brain size={28} className="me-2" />
                  Analysis Results
                </h3>

                {!analysisResult && !isAnalyzing && (
                  <div className="text-center text-muted" style={{ paddingTop: '100px' }}>
                    <Brain size={64} className="mb-3 opacity-25" />
                    <p>Upload a brain scan to begin analysis</p>
                  </div>
                )}

                {analysisResult && (
                  <div className="analysis-results">
                    <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                      <AlertCircle size={24} className="me-2" />
                      <strong>Stroke Detected</strong>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <div className="p-3 bg-light rounded-3">
                          <div className="small text-muted">Stroke Type</div>
                          <div className="fw-bold" style={{ color: '#667eea' }}>
                            {analysisResult.strokeType}
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-3 bg-light rounded-3">
                          <div className="small text-muted">Confidence</div>
                          <div className="fw-bold" style={{ color: '#667eea' }}>
                            {analysisResult.confidence}%
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="p-3 bg-light rounded-3">
                        <div className="small text-muted">Affected Region</div>
                        <div className="fw-bold" style={{ color: '#667eea' }}>
                          {analysisResult.affectedRegion}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="p-3 bg-light rounded-3">
                        <div className="small text-muted">Severity</div>
                        <div className="fw-bold" style={{ color: '#667eea' }}>
                          {analysisResult.severity}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h6 className="fw-bold mb-2">Clinical Recommendations:</h6>
                      <ul className="list-unstyled">
                        {analysisResult.recommendations.map((rec, index) => (
                          <li key={index} className="d-flex align-items-start mb-2">
                            <CheckCircle size={16} className="me-2 mt-1 text-success flex-shrink-0" />
                            <span className="small">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-grid gap-2">
                      <button className="btn btn-outline-primary rounded-pill">
                        <Download size={16} className="me-2" />
                        Download Detailed Report
                      </button>
                      <button 
                        className="btn btn-secondary rounded-pill"
                        onClick={resetAnalysis}
                      >
                        Analyze Another Scan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card" style={{ 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="card-body p-5">
                <h3 className="text-center mb-5" style={{ color: '#667eea' }}>System Features</h3>
                <div className="row g-4">
                  <div className="col-md-3 text-center">
                    <div className="p-3">
                      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #87ceeb 0%, #667eea 100%)' }}>
                        <Brain size={32} className="text-white" />
                      </div>
                      <h5 style={{ color: '#667eea' }}>CNN Architecture</h5>
                      <p className="text-muted small">Advanced Convolutional Neural Networks for precise stroke detection</p>
                    </div>
                  </div>
                  <div className="col-md-3 text-center">
                    <div className="p-3">
                      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #87ceeb 0%, #667eea 100%)' }}>
                        <Eye size={32} className="text-white" />
                      </div>
                      <h5 style={{ color: '#667eea' }}>Interpretable AI</h5>
                      <p className="text-muted small">Explainable results with transparent diagnostic reasoning</p>
                    </div>
                  </div>
                  <div className="col-md-3 text-center">
                    <div className="p-3">
                      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #87ceeb 0%, #667eea 100%)' }}>
                        <Zap size={32} className="text-white" />
                      </div>
                      <h5 style={{ color: '#667eea' }}>Real-time Analysis</h5>
                      <p className="text-muted small">Rapid processing for emergency medical situations</p>
                    </div>
                  </div>
                  <div className="col-md-3 text-center">
                    <div className="p-3">
                      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                           style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #87ceeb 0%, #667eea 100%)' }}>
                        <Shield size={32} className="text-white" />
                      </div>
                      <h5 style={{ color: '#667eea' }}>Clinical Grade</h5>
                      <p className="text-muted small">High accuracy metrics suitable for clinical decision support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-5 py-4" style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-white mb-0">
                Brain Stroke Detection Using Neuroimaging
              </p>
              <small className="text-white-50">
                University of Port Harcourt - Department of Computer Science
              </small>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="text-white-50 mb-0 small">
              All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StrokeDetectionApp;