import React, { useRef } from 'react'
import { Button, Container, Modal } from 'react-bootstrap'
import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { useEffect } from 'react';
import uploadImage from './../../../../images/uploadImage.jpg';

export default function ImageCropModal({ visible, setVisible, loading = false, callback=() => {} }) {

    const [imageSrc, setImageSrc] = useState(null);
    const [croppedImage, setCroppedImage] = useState(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const fileInputRef = useRef(null);

    // Handle file selection
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => setImageSrc(reader.result);
        }
    };

    // Capture crop area
    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    // Convert the cropped area into a final image
    const getCroppedImage = async () => {
        if (!imageSrc || !croppedAreaPixels) return;
        const croppedBase64 = await cropImage(imageSrc, croppedAreaPixels);
        setCroppedImage(croppedBase64);
    };

    // Crop the image to a specific size
    const cropImage = (imageSrc, cropPixels) => {
        return new Promise((resolve) => {
            const image = new Image();
            image.src = imageSrc;
            image.onload = () => {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d");

                canvas.width = 300;
                canvas.height = 300;

                ctx.drawImage(
                    image,
                    cropPixels.x,
                    cropPixels.y,
                    cropPixels.width,
                    cropPixels.height,
                    0,
                    0,
                    300,
                    300
                );

                resolve(canvas.toDataURL("image/jpeg"));
            };
        });
    };

    useEffect(() => {
        setImageSrc(null)
        setCroppedImage(null)
    }, [visible])

    return (
        <Modal className="fade" show={visible} centered style={{transform: 'scale(1.5)'}}>
            <Modal.Header>
                <Modal.Title>Select Image</Modal.Title>
                <Button
                    variant=""
                    className="btn-close"
                    onClick={() => { setVisible(false) }}
                >

                </Button>
            </Modal.Header>
            <Modal.Body>
                <Container style={{alignItems: 'center'}}>

                    <div className='align-items-center justify-content-center m-auto' style={{ marginLeft: '200px', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Hidden File Input */}
                        {!imageSrc ? <>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                ref={fileInputRef}
                                style={{ display: "none" }} // Keep file input hidden
                            />

                            {/* Clickable Placeholder or Uploaded Image */}
                            <div
                                onClick={() => fileInputRef.current.click()} // Opens file selector when clicked
                                style={{
                                    // width: "12rem",
                                    height: "12rem",
                                    border: "2px dashed #ccc",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                    alignItems: 'center',
                                }}
                            >
                                <img src={uploadImage}   alt="Cropped" style={{ objectFit: 'contain', width: "11rem",
                                    height: "12rem", alignSelf: 'center', marginLeft: '5.5rem'}} />
                            </div>
                        </> : null}
                        {imageSrc ? <>
                        {imageSrc && !croppedImage ? (
                            <div style={{ position: "relative", height: "15rem" }}>
                                <Cropper
                                    image={imageSrc}
                                    crop={crop}
                                    zoom={zoom}
                                    aspect={1} // Maintain 1:1 aspect ratio
                                    onCropChange={setCrop}
                                    onZoomChange={setZoom}
                                    onCropComplete={onCropComplete}
                                />
                            </div>
                        ) : <div>
                            <p>Cropped Image Preview:</p>
                            <img src={croppedImage} alt="Cropped" style={{ marginLeft: '3rem', }} />
                        </div>}
                        {imageSrc && !croppedImage ? <Button variant="primary centered" onClick={getCroppedImage} style={{marginTop: '1rem', marginLeft: '6.5rem', backgroundColor: 'red', alignSelf: 'center'}}>
                            Crop Image
                        </Button> : null}
                        </> : null
                        }
                    </div>
                </Container>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="danger light"
                    onClick={() => { setVisible(false) }}
                >
                    Cancel
                </Button>
                {croppedImage ? <Button variant="primary" onClick={() => {callback(croppedImage) }}>
                    {loading ? <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : "Ok"}
                </Button> : null}
            </Modal.Footer>
        </Modal>
    )
}
