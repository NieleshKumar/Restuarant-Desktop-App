import React, { useState } from 'react';
import { getBase64Image } from '../../../../utilities/commonUtilities';
import uploadImage from './../../../../images/uploadImage.jpg';

const AddImage = ({image = null, setImage = () => {}}) => {
 

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        // const base64String = reader.result;
        // console.log(reader.result.slice(0,30))
        setImage(reader.result.replace(/^data:image\/[a-zA-Z]+;base64,/, ''));
      };
      reader.readAsDataURL(file);
      event.target.value = ''
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        id="fileInput"
        onChange={handleImageChange}
      />
      <label htmlFor="fileInput">
        <img
          src={image?.length ? getBase64Image(image): uploadImage }
          alt="Uploaded"
          
          style={{ width: '12rem', height: '12rem', cursor: 'pointer' , borderRadius: '1rem', resize: 'both' }}
        />
      </label>
    </div>
  );
};

export default AddImage;
