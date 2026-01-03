import { useState, useRef, useEffect } from 'react';
import SearchIcon from '../../assets/SearchOutlined.svg';
import AddIcon from '../../assets/AddOutlined.svg';
import LinkIcon from '../../assets/LinkOutlined.svg';
import UploadIcon from '../../assets/UploadOutlined.svg';

const Header = ({ onAddClick, onSearchChange, onAddLink, onAddUpload }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleAddClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleCreateModule = () => {
    onAddClick('module');
    setIsDropdownOpen(false);
  };

  const handleAddLink = () => {
    setIsDropdownOpen(false);
    if (onAddLink) {
      onAddLink();
    } else if (onAddClick) {
      onAddClick('link');
    }
  };

  const handleUpload = () => {
    setIsDropdownOpen(false);
    if (onAddUpload) {
      onAddUpload();
    } else if (onAddClick) {
      onAddClick('file');
    }
  };

  const handleSearchChange = e => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  return (
    <div className="header">
      <h1 className="header-title">Course builder</h1>
      <div className="header-right">
        <div className="search-container">
          <img
            src={SearchIcon}
            alt="Search"
            className="search-icon"
          />
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={searchValue}
            onChange={handleSearchChange}
          />
        </div>
        <div className="dropdown-container" ref={dropdownRef}>
          <button className="add-button" onClick={handleAddClick}>
            <img src={AddIcon} alt="Add" className="add-icon-img" />
            Add
          </button>
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={handleCreateModule}>
                <img src={AddIcon} alt="Module" className="item-icon-img" />
                Create module
              </button>
              <button className="dropdown-item" onClick={handleAddLink}>
                <img src={LinkIcon} alt="Link" className="item-icon-img" />
                Add a link
              </button>
              <button className="dropdown-item" onClick={handleUpload}>
                <img src={UploadIcon} alt="Upload" className="item-icon-img" />
                Upload
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
