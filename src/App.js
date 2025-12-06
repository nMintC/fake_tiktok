import React, { useEffect, useState, useRef } from 'react';
import './App.css';
import VideoCard from './components/VideoCard';
import BottomNavbar from './components/BottomNavbar';
import TopNavbar from './components/TopNavbar';
import InfoOverlay from './components/InfoOverlay';

// This array holds information about different videos
const videoUrls = [
  {
    url: require('./videos/video1.mp4'),
    profilePic: 'https://blog.vivipic.com/wp-content/uploads/2022/07/012_PFP_vivipic.jpg',
    username: 'csjackie',
    description: 'Lol nvm #compsci #chatgpt #ai #openai #techtok',
    song: 'Original sound - Famed Flames',
    likes: 430,
    comments: 13,
    saves: 23,
    shares: 1,
  },
  {
    url: require('./videos/video2.mp4'),
    profilePic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbuCHCwBaxvWXvR_5wIzDdh3dcwSatNsRlBg&s',
    username: 'dailydotdev',
    description: 'Every developer brain @francesco.ciulla #developerjokes #programming #programminghumor #programmingmemes',
    song: 'tarawarolin wants you to know this isnt my sound - Chaplain J Rob',
    likes: '13.4K',
    comments: 3121,
    saves: 254,
    shares: 420,
  },
  {
    url: require('./videos/video3.mp4'),
    profilePic: 'https://images.pexels.com/photos/14653174/pexels-photo-14653174.jpeg',
    username: 'wojciechtrefon',
    description: '#programming #softwareengineer #vscode #programmerhumor #programmingmemes',
    song: 'help so many people are using my sound - Ezra',
    likes: 5438,
    comments: 238,
    saves: 12,
    shares: 117,
  },
  {
    url: require('./videos/video4.mp4'),
    profilePic: 'https://thumbs.dreamstime.com/b/profile-sad-man-face-crestfallen-black-isolated-background-48067290.jpg',
    username: 'faruktutkus',
    description: 'Wait for the end | Im RTX 4090 TI | #softwareengineer #softwareengineer #coding #codinglife #codingmemes ',
    song: 'orijinal ses - Computer Science',
    likes: 9689,
    comments: 230,
    saves: 1037,
    shares: 967,
  },
];

function App() {
  const [videos, setVideos] = useState([]);
  const videoRefs = useRef([]);

  // --- State for Drag-to-Scroll ---
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startX, setStartX] = useState(0); // Track X for horizontal swipe
  const [scrollTop, setScrollTop] = useState(0);

  // State for Navigation and Overlay
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    setVideos(videoUrls);
  }, []);

  // --- SEARCH LOGIC ---
  const handleSearch = (searchTerm) => {
    if (searchTerm === '') {
      // If search is empty, reset to all videos
      setVideos(videoUrls);
      return;
    }

    // Filter videos where description includes the hashtag (case insensitive)
    const filteredVideos = videoUrls.filter((video) =>
        video.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setVideos(filteredVideos);
    // Reset scroll to top when searching so user sees results immediately
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  };

  // --- Keyboard Navigation Logic ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setShowOverlay(true);
      } else if (e.key === 'ArrowLeft') {
        setShowOverlay(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.8, // Adjust this value to change the scroll trigger point
    };

    // This function handles the intersection of videos
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const videoElement = entry.target;
          videoElement.play();

          // Find index of the currently playing video
          const index = videoRefs.current.indexOf(videoElement);
          if (index !== -1) {
            setCurrentVideoIndex(index);
          }
        } else {
          const videoElement = entry.target;
          videoElement.pause();
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // We observe each video reference to trigger play/pause
    videoRefs.current.forEach((videoRef) => {
      if (videoRef) observer.observe(videoRef);
    });

    // We disconnect the observer when the component is unmounted
    return () => {
      observer.disconnect();
    };
  }, [videos]);

  // This function handles the reference of each video
  const handleVideoRef = (index) => (ref) => {
    videoRefs.current[index] = ref;
  };

  // --- Drag logic ---
  const onMouseDown = (e) => {
    setIsDragging(true);
    // Get initial mouse Y position relative to container top
    setStartY(e.pageY - containerRef.current.offsetTop);
    setStartX(e.pageX - containerRef.current.offsetLeft); // Capture Start X
    // Remember current scroll position
    setScrollTop(containerRef.current.scrollTop);
  };

  const onMouseUp = (e) => {
    if (!isDragging) return;

    // Check for Horizontal Swipe upon release
    const endX = e.pageX - containerRef.current.offsetLeft;
    const diffX = startX - endX;

    // If dragged left significantly (> 50px), show overlay
    if (diffX > 50) {
      setShowOverlay(true);
    }
    // If dragged right significantly (< -50px), hide overlay
    else if (diffX < -50) {
      setShowOverlay(false);
    }

    setIsDragging(false);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();

    // Calculate new position
    const y = e.pageY - containerRef.current.offsetTop;
    const walkY = (y - startY) * 1.5; // Multiply by 1.5 for faster scroll speed

    // Horizontal Move Logic (just for calculation)
    const x = e.pageX - containerRef.current.offsetLeft;
    const walkX = x - startX;

    // Only scroll vertically if the user is moving mostly up/down
    // This prevents accidental scrolling while trying to swipe left
    if (Math.abs(walkY) > Math.abs(walkX)) {
      containerRef.current.scrollTop = scrollTop - walkY;
    }
  };

  return (
    <div className="app">
      <div className="app-wrapper" style={{ position: 'relative', borderRadius: '25px', overflow: 'hidden' }}>
        {/* Pass current video data to the overlay */}
        <InfoOverlay
            visible={showOverlay}
            onClose={() => setShowOverlay(false)}
            videoData={videos[currentVideoIndex]}
        />

        <div
            className="container"
            ref={containerRef} // Attach ref here
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseLeave}
            onMouseMove={onMouseMove}
        >
          <TopNavbar className="top-navbar" onSearch={handleSearch} />

          {/* Here we map over the videos array and create VideoCard components */}
          {videos.length > 0 ? (videos.map((video, index) => (
              <VideoCard
                  key={index}
                  username={video.username}
                  description={video.description}
                  song={video.song}
                  likes={video.likes}
                  saves={video.saves}
                  comments={video.comments}
                  shares={video.shares}
                  url={video.url}
                  profilePic={video.profilePic}
                  setVideoRef={handleVideoRef(index)}
                  autoplay={index === 0}
              />
          ))
          ) : (
              <div style={{ color: 'white', textAlign: 'center', marginTop: '50%' }}>
                <h3>No videos found</h3>
                <p>Try searching for #programming or #ai</p>
              </div>
          )}
          <BottomNavbar className="bottom-navbar" />
        </div>
      </div>
    </div>
  );
  
}

export default App;
