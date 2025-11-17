import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

export default function BloodGroupDetector() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  function onImageChange(e) {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult('');
  }

  async function predictBloodGroup() {
    setLoading(true);
    const formData = new FormData();
    formData.append('file', image);

    try {
      const res = await axios.post('http://localhost:5000/predict', formData);
      setResult(res.data.blood_group);
    } catch (err) {
      setResult('Prediction failed!');
    }
    setLoading(false);
  }

  return (
    <div className="app-container">
      <h1>Fingerprint Blood Group Detector</h1>
      <p>Upload your fingerprint image and get your blood group instantly.</p>
      <div className="upload-box">
        <input type="file" accept="image/*" onChange={onImageChange} />
        {preview && <img src={preview} alt="Fingerprint preview" className="preview-img" />}
      </div>
      <button onClick={predictBloodGroup} disabled={!image || loading}>
        {loading ? 'Detecting...' : 'Predict Blood Group'}
      </button>
      {result && !loading && (
        <div className="result-card">
          <h2>Your Blood Group:</h2>
          <div className={`blood-group blood-group-${result.replace('+', 'p').replace('-', 'n')}`}>{result}</div>
        </div>
      )}
    </div>
  );
}
