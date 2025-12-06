import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faTv, faSearch, faXmark} from '@fortawesome/free-solid-svg-icons';
import './TopNavbar.css'

const TopNavbar = ({ onSearch }) => {
    const [isSearchActive, setIsSearchActive] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearchClick = () => {
        // Toggle the search input view
        setIsSearchActive(!isSearchActive);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            // Send the search term to App.js
            onSearch(searchTerm);
        }
    };

    const handleClearSearch = () => {
        setSearchTerm('');
        onSearch(''); // Reset the list
        setIsSearchActive(false); // Close search bar
    };


    return (
      <div className="top-navbar">
        <FontAwesomeIcon icon={faTv} className='icon'/>

          {isSearchActive ? (
              <div className="search-bar-container" >
                  <input
                      type="text"
                      placeholder="Search hashtags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleKeyDown}
                      autoFocus
                  />
                  {/* Small X button to clear/close search */}
                  <FontAwesomeIcon
                      icon={faXmark}
                      onClick={handleClearSearch}
                      style={{ color: 'white', marginLeft: '5px', cursor: 'pointer', fontSize: '14px' }}
                  />
              </div>
          ) : (
              <h2>Following | <span>For You</span></h2>
          )}

        <FontAwesomeIcon icon={faSearch} className='icon' onClick={handleSearchClick}/>
      </div>
  );
};

export default TopNavbar;
