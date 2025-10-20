import React, { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle } from 'lucide-react'

const UploadSection = ({ channel, onDataUpload }) => {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const fileInputRef = useRef(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file)
      handleUpload(file)
    } else {
      alert('Please select a PDF file')
    }
  }

  const handleUpload = async (file) => {
    setIsUploading(true)
    setUploadSuccess(false)

    // Simulate file processing
    setTimeout(() => {
      // Mock data extraction from PDF
      const mockData = {
        metrics: {
          engagedConversionRate: Math.random() * 10 + 2,
          receiversConversionRate: Math.random() * 8 + 1,
          revenue: Math.random() * 50000 + 10000,
          aov: Math.random() * 100 + 50,
          purchases: Math.random() * 1000 + 200,
          buyers: Math.random() * 800 + 150
        },
        campaigns: {
          automatic: {
            ios: generateCampaignData(),
            android: generateCampaignData()
          },
          promotional: {
            ios: generateCampaignData(),
            android: generateCampaignData()
          },
          territories: {
            northAmerica: generateCampaignData(),
            europe: generateCampaignData(),
            asia: generateCampaignData()
          }
        }
      }

      onDataUpload(mockData)
      setIsUploading(false)
      setUploadSuccess(true)
    }, 2000)
  }

  const generateCampaignData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return months.map(month => ({
      month,
      sent: Math.floor(Math.random() * 10000) + 5000,
      delivered: Math.floor(Math.random() * 9500) + 4500,
      clicked: Math.floor(Math.random() * 1000) + 200
    }))
  }

  const removeFile = () => {
    setUploadedFile(null)
    setUploadSuccess(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getChannelName = () => {
    const channelNames = {
      email: 'Email',
      push: 'Push Notification',
      sms: 'SMS',
      whatsapp: 'WhatsApp'
    }
    return channelNames[channel] || 'Channel'
  }

  return (
    <div className="upload-section">
      <div className="upload-header">
        <h3>Upload {getChannelName()} Performance Data</h3>
        <p>Upload a PDF containing your campaign metrics and performance data</p>
      </div>

      <div className="upload-area">
        {!uploadedFile ? (
          <div 
            className="upload-dropzone"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={48} />
            <h4>Drop your PDF here or click to browse</h4>
            <p>Supported format: PDF (Max 10MB)</p>
            <button className="btn-primary">Choose File</button>
          </div>
        ) : (
          <div className="uploaded-file">
            <div className="file-info">
              <FileText size={24} />
              <div className="file-details">
                <span className="file-name">{uploadedFile.name}</span>
                <span className="file-size">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
              {uploadSuccess && <CheckCircle size={20} className="success-icon" />}
              <button className="remove-file" onClick={removeFile}>
                <X size={16} />
              </button>
            </div>
            
            {isUploading && (
              <div className="upload-progress">
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <span>Processing PDF...</span>
              </div>
            )}

            {uploadSuccess && (
              <div className="upload-success">
                <CheckCircle size={16} />
                <span>Data extracted successfully!</span>
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>

      <div className="expected-data">
        <h4>Expected Data Points:</h4>
        <div className="data-points">
          <div className="data-point">
            <span>• Engaged conversion rate</span>
          </div>
          <div className="data-point">
            <span>• Receivers conversion rate</span>
          </div>
          <div className="data-point">
            <span>• Revenue (last 30 days)</span>
          </div>
          <div className="data-point">
            <span>• AOV and purchases data</span>
          </div>
          <div className="data-point">
            <span>• Campaign performance by platform</span>
          </div>
          <div className="data-point">
            <span>• Territory-based analytics</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadSection