import React, {useEffect, useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCirclePlus,
    faCircleCheck,
    faHeart,
    faCommentDots,
    faBookmark,
    faShare,
    faVolumeMute, faVolumeHigh
} from '@fortawesome/free-solid-svg-icons';
import './FooterRight.css';
import SharePopup from './SharePopup.jsx';

function FooterRight({ likes, comments, saves, shares, profilePic, videoRef, url }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userAddIcon, setUserAddIcon] = useState(faCirclePlus);
  const [isMuted, setIsMuted] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const handleUserAddClick = () => {
    setUserAddIcon(faCircleCheck);
    setTimeout(() => {
      setUserAddIcon(null);
    }, 3000); // Change the delay time (in milliseconds) as needed
  };

  // Function to convert likes count to a number
  const parseLikesCount = (count) => {
    if (typeof count === 'string') {
      if (count.endsWith('K')) {
        return parseFloat(count) * 1000;
      }
      return parseInt(count);
    }
    return count;
  };

  // Function to format likes count
  const formatLikesCount = (count) => {
    if (count >= 10000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count;
  };

  const handleLikeClick = () => {
    setLiked((prevLiked) => !prevLiked);
  };

    const handleMuteClick = () => {
        if (videoRef && videoRef.current) {
            // Reverse state mute
            videoRef.current.muted = !videoRef.current.muted;
            // Update state to change icon
            setIsMuted(videoRef.current.muted);
        }
    };

    // Sync initial state (if video automatically mutes when autoplaying)
    useEffect(() => {
        if (videoRef && videoRef.current) {
            setIsMuted(videoRef.current.muted);
        }
    }, [videoRef]);

    // Handler to open share popup
    const handleShareClick = () => {
        setShowShare(true);
    };

    // Handler to close share popup
    const handleCloseShare = () => {
        setShowShare(false);
    };

  return (
      <div className="footer-right">
          {showShare && <SharePopup onClose={handleCloseShare} />}
        <div className="sidebar-icon">
          {profilePic ? (
              // Displaying the user profile picture
              <img
                  src={profilePic}
                  className="userprofile"
                  alt="Profile"
                  style={{ width: '45px', height: '45px', color: '#616161' }}
              />
          ) : null}
          {/* The user add icon */}
          {userAddIcon && (
              <FontAwesomeIcon
                  icon={userAddIcon}
                  className="useradd"
                  style={{ width: '15px', height: '15px', color: '#FF0000' }}
                  onClick={handleUserAddClick}
              />
          )}
        </div>

        <div className="sidebar-icon">
          {/* The heart icon for liking */}
          <FontAwesomeIcon
              icon={faHeart}
              style={{ width: '35px', height: '35px', color: liked ? '#FF0000' : 'white' }}
              onClick={handleLikeClick}
          />
          {/* Displaying the formatted likes count */}
          <p>{formatLikesCount(parseLikesCount(likes) + (liked ? 1 : 0))}</p>
        </div>

        <div className="sidebar-icon">
          {/* The comment icon */}
          <FontAwesomeIcon
              icon={faCommentDots}
              style={{ width: '35px', height: '35px', color: 'white' }}
          />
          {/* Displaying the number of comments */}
          <p>{comments}</p>
        </div>

        <div className="sidebar-icon">
          {saved ? (
              // Displaying the bookmark icon when saved
              <FontAwesomeIcon
                  icon={faBookmark}
                  style={{ width: '35px', height: '35px', color: '#ffc107' }}
                  onClick={() => setSaved(false)}
              />
          ) : (
              // Displaying the bookmark icon when not saved
              <FontAwesomeIcon
                  icon={faBookmark}
                  style={{ width: '35px', height: '35px', color: 'white' }}
                  onClick={() => {
                      setSaved(true)
                      // Copy URL to clipboard
                      navigator.clipboard.writeText(url);
                      alert("Link copied to clipboard!");
                  }}
              />
          )}
          {/* Displaying the number of saves */}
          <p>{saved ? saves + 1 : saves}</p>
        </div>

        <div className="sidebar-icon">
          {/* The share icon */}
          <FontAwesomeIcon
              icon={faShare}
              style={{ width: '35px', height: '35px', color: 'white' }}
              onClick={handleShareClick}
          />
          {/* Displaying the number of shares */}
          <p>{shares}</p>
        </div>

          <div className="sidebar-icon">
              {/* The mute icon */}
              <FontAwesomeIcon
                  icon={isMuted ? faVolumeMute : faVolumeHigh}
                  style={{ width: '25px', height: '25px', color: 'white' }}
                  onClick={handleMuteClick}
              />
              <br/>
          </div>

        <div className="sidebar-icon record">
          {/* Displaying the record icon */}
          <img
              src="https://static.thenounproject.com/png/934821-200.png"
              alt="Record Icon"
          />
        </div>
      </div>
  );
}

export default FooterRight;
