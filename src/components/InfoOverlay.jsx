import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faMusic } from '@fortawesome/free-solid-svg-icons';
import './InfoOverlay.css';

function InfoOverlay({ visible, onClose, videoData }) {
    if (!videoData) return null;

    return (
        <div className={`info-overlay ${visible ? 'visible' : ''}`}>
            <div className="overlay-header">
                <h3>Details</h3>
                <FontAwesomeIcon icon={faXmark} onClick={onClose} className="close-icon" />
            </div>

            <div className="overlay-content">
                <div className="creator-info">
                    <img src={videoData.profilePic} alt="Profile" className="creator-avatar" />
                    <div>
                        <h4>@{videoData.username}</h4>
                        <p>Creator</p>
                    </div>
                    <button className="follow-btn">Follow</button>
                </div>

                <hr />

                <div className="video-details">
                    <p className="description">{videoData.description}</p>

                    <div className="detail-row">
                        <FontAwesomeIcon icon={faMusic} />
                        <span>{videoData.song}</span>
                    </div>

                </div>

                <div className="stats-grid">
                    <div className="stat-box">
                        <strong>{videoData.likes}</strong>
                        <span>Likes</span>
                    </div>
                    <div className="stat-box">
                        <strong>{videoData.comments}</strong>
                        <span>Comments</span>
                    </div>
                    <div className="stat-box">
                        <strong>{videoData.shares}</strong>
                        <span>Shares</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default InfoOverlay;