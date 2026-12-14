import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../Styling/Addproducts.css';

const Addproducts = () => {
  // Form fields
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productCost, setProductCost] = useState('');
  const [productPhoto, setProductPhoto] = useState(null);
  const [preview, setPreview] = useState('');

  // Feedback states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // Only signed-in users can add products
  useEffect(() => {
    if (!localStorage.getItem('user')) {
      navigate('/signin');
    }
  }, [navigate]);

  // Free the preview image from memory when it changes
  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview);
  }, [preview]);

  const choosePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!productPhoto) {
      setError('Choose a product photo before saving.');
      return;
    }

    setLoading(true);
    setSuccess('');
    setError('');

    try {
      // Text goes to request.form and the image to request.files
      const data = new FormData();
      data.append('product_name', productName);
      data.append('product_description', productDescription);
      data.append('product_cost', productCost);
      data.append('product_photo', productPhoto);

      const response = await axios.post(
        'https://francisomenya.alwaysdata.net/api/addproduct',
        data
      );

      setSuccess(response.data.message);
      setProductName('');
      setProductDescription('');
      setProductCost('');
      setProductPhoto(null);
      setPreview('');
      e.target.reset(); // clears the file input
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addp-page">
      <div className="addp-card">
        <h3 className="addp-title">Add a product</h3>
        <p className="addp-subtitle">List a new item in the SokoGarden shop</p>

        {success && <div className="addp-msg success">{success}</div>}
        {error && <div className="addp-msg error">{error}</div>}

        <form onSubmit={submit}>
          <input
            type="text"
            className="form-control mb-3 addp-input"
            placeholder="Product name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
          <textarea
            className="form-control mb-3 addp-input"
            placeholder="Product description"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            required
          />
          <input
            type="number"
            min="1"
            className="form-control mb-3 addp-input"
            placeholder="Price (KES)"
            value={productCost}
            onChange={(e) => setProductCost(e.target.value)}
            required
          />

          <label className="addp-upload">
            {preview && <img src={preview} alt="Product preview" className="addp-preview" />}
            {productPhoto ? productPhoto.name : 'Click to choose a product photo'}
            <input type="file" accept="image/*" onChange={choosePhoto} />
          </label>

          <button type="submit" className="btn addp-btn w-100" disabled={loading}>
            {loading && <span className="addp-spinner"></span>}
            {loading ? 'Saving product...' : 'Save product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addproducts;