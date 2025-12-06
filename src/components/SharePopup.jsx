import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faThreads } from '@fortawesome/free-brands-svg-icons';
import './SharePopup.css';

function SharePopup({ onClose }) {
    return (
        <div className="share-modal-overlay">
            <div className="share-modal-content">
                <div className="share-header">
                    <h3>Share to</h3>
                    <FontAwesomeIcon icon={faXmark} className="close-btn" onClick={onClose} />
                </div>

                <div className="share-options">
                    <div className="share-option">
                        <div className="icon-circle facebook">
                            <FontAwesomeIcon icon={faFacebook} />
                        </div>
                        <span>Facebook</span>
                    </div>

                    <div className="share-option">
                        <div className="icon-circle instagram">
                            <FontAwesomeIcon icon={faInstagram} />
                        </div>
                        <span>Instagram</span>
                    </div>

                    <div className="share-option">
                        <div className="icon-circle threads">
                            <FontAwesomeIcon icon={faThreads} />
                        </div>
                        <span>Threads</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SharePopup;