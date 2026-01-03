// import { useState } from 'react';

// import ModuleItem from './ModuleItem';

// const ModuleCard = ({
//   module,
//   onEdit,
//   onDelete,
//   items = [],
//   onAddItem,
//   onDeleteItem,
// }) => {
//   const [isOptionsOpen, setIsOptionsOpen] = useState(false);
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);

//   const moduleItems = items.filter(item => item.moduleId === module.id);

//   const toggleOptions = e => {
//     e.stopPropagation();
//     setIsOptionsOpen(!isOptionsOpen);
//   };

//   const toggleExpanded = () => {
//     setIsExpanded(!isExpanded);
//   };

//   const handleEdit = () => {
//     onEdit(module);
//     setIsOptionsOpen(false);
//   };

//   const handleDelete = () => {
//     onDelete(module.id);
//     setIsOptionsOpen(false);
//   };

//   const toggleAddMenu = e => {
//     e.stopPropagation();
//     setIsAddMenuOpen(!isAddMenuOpen);
//   };

//   const handleAddClick = type => {
//     onAddItem(module.id, type);
//     setIsAddMenuOpen(false);
//   };

//   return (
//     <div className="module-card-container">
//       <div className="module-card" onClick={toggleExpanded}>
//         <div className="module-content">
//           <div className="module-icon">
//             <span className={`icon ${isExpanded ? 'expanded' : ''}`}>▼</span>
//           </div>
//           <div className="module-info">
//             <h3 className="module-title">{module.name}</h3>
//             <p className="module-subtitle">
//               {moduleItems.length === 0
//                 ? 'Add items to this module'
//                 : `${moduleItems.length} item${moduleItems.length !== 1 ? 's' : ''}`}
//             </p>
//           </div>
//         </div>
//         <div className="module-actions">
//           <button className="btn-options" onClick={toggleOptions}>
//             <span className="options-icon">⋮</span>
//           </button>
//           {isOptionsOpen && (
//             <div className="options-menu">
//               <button className="option-item" onClick={handleEdit}>
//                 <span className="option-icon">✏️</span>
//                 Edit module name
//               </button>
//               <button className="option-item delete" onClick={handleDelete}>
//                 <span className="option-icon">🗑️</span>
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       {isExpanded && (
//         <div className="module-content-expanded">
//           {moduleItems.length === 0 ? (
//             <div className="empty-module-content">
//               <p className="empty-module-message">
//                 No content added to this module yet.
//               </p>
//               <div className="add-item-container">
//                 <button className="add-item-button" onClick={toggleAddMenu}>
//                   <span className="add-icon">+</span> Add item
//                 </button>
//                 {isAddMenuOpen && (
//                   <div className="add-item-menu">
//                     <button
//                       className="add-item-option"
//                       onClick={() => handleAddClick('link')}
//                     >
//                       <span className="item-icon">🔗</span>
//                       Add a link
//                     </button>
//                     <button
//                       className="add-item-option"
//                       onClick={() => handleAddClick('file')}
//                     >
//                       <span className="item-icon">⬆️</span>
//                       Upload file
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ) : (
//             <div className="module-items">
//               <div className="module-items-list">
//                 {moduleItems.map(item => (
//                   <ModuleItem
//                     key={item.id}
//                     item={item}
//                     onDelete={onDeleteItem}
//                   />
//                 ))}
//               </div>
//               <div className="add-item-container">
//                 <button className="add-item-button" onClick={toggleAddMenu}>
//                   <span className="add-icon">+</span> Add item
//                 </button>
//                 {isAddMenuOpen && (
//                   <div className="add-item-menu">
//                     <button
//                       className="add-item-option"
//                       onClick={() => handleAddClick('link')}
//                     >
//                       <span className="item-icon">🔗</span>
//                       Add a link
//                     </button>
//                     <button
//                       className="add-item-option"
//                       onClick={() => handleAddClick('file')}
//                     >
//                       <span className="item-icon">⬆️</span>
//                       Upload file
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ModuleCard;

import { useState, useEffect, useRef } from 'react';
import ModuleItem from './ModuleItem';
import CaretDownIcon from '../../assets/CaretDownFilled.svg';
import CaretUpIcon from '../../assets/CaretUpFilled.svg';
import DotsVerticalIcon from '../../assets/DotsVerticalOutlined.svg';
import PencilIcon from '../../assets/PencilLineOutlined.svg';
import DeleteIcon from '../../assets/DeleteOutlined.svg';
import AddIcon from '../../assets/AddOutlined.svg';
import LinkIcon from '../../assets/LinkOutlined.svg';
import UploadIcon from '../../assets/UploadOutlined.svg';

const ModuleCard = ({
  module,
  onEdit,
  onDelete,
  items = [],
  onAddItem,
  onDeleteItem,
  onMoveItem,
  onDropFile,
}) => {
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isFileDragOver, setIsFileDragOver] = useState(false);
  const prevItemsLengthRef = useRef(0);

  // Items are already filtered by parent
  const moduleItems = items;

  // Auto-expand module when items are added (not when removed)
  useEffect(() => {
    const currentLength = moduleItems.length;
    const prevLength = prevItemsLengthRef.current;

    // If items were added (length increased) and module is collapsed, expand it
    if (currentLength > prevLength && currentLength > 0 && !isExpanded) {
      setIsExpanded(true);
    }

    // Update ref for next comparison
    prevItemsLengthRef.current = currentLength;
  }, [moduleItems.length, isExpanded]);

  const toggleExpanded = () => {
    setIsExpanded(prev => !prev);
    setIsOptionsOpen(false);
  };

  const toggleOptions = e => {
    e.stopPropagation();
    setIsOptionsOpen(prev => !prev);
  };

  const handleEdit = e => {
    e.stopPropagation();
    onEdit(module);
    setIsOptionsOpen(false);
  };

  const handleDelete = e => {
    e.stopPropagation();
    onDelete(module.id);
    setIsOptionsOpen(false);
  };

  const handleAddClick = type => {
    onAddItem(module.id, type);
  };

  // Combined drag and drop handlers
  const handleDragOver = e => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if it's a file drag (Files type is available during dragOver)
    if (e.dataTransfer.types.includes('Files')) {
      setIsFileDragOver(true);
      setIsDragOver(false);
      e.dataTransfer.dropEffect = 'copy';
      return;
    }

    // Check if it's an item drag (check for our custom data type)
    if (e.dataTransfer.types.includes('application/json') || e.dataTransfer.types.includes('item-id')) {
      // We can't read the data during dragOver, but we can check the effectAllowed
      if (e.dataTransfer.effectAllowed === 'move') {
        // This is likely an item drag - we'll verify on drop
        setIsDragOver(true);
        setIsFileDragOver(false);
        e.dataTransfer.dropEffect = 'move';
      } else {
        setIsDragOver(false);
        setIsFileDragOver(false);
      }
    } else {
      setIsDragOver(false);
      setIsFileDragOver(false);
    }
  };

  const handleDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    // Only clear drag state if we're leaving the module area
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
      setIsFileDragOver(false);
    }
  };

  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if it's a file drop
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setIsFileDragOver(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0 && onDropFile) {
        files.forEach(file => {
          onDropFile(module.id, file);
        });
      }
      return;
    }

    // Check if it's an item drop
    setIsDragOver(false);
    try {
      const dragDataStr = e.dataTransfer.getData('application/json');
      if (dragDataStr) {
        const dragData = JSON.parse(dragDataStr);
        if (dragData.type === 'item' && dragData.moduleId !== module.id && onMoveItem) {
          onMoveItem(dragData.itemId, dragData.moduleId, module.id);
        }
      }
    } catch (err) {
      // Invalid data
    }
  };

  return (
    <div className="module-card-container">
      <div className="module-card" onClick={toggleExpanded}>
        <div className="module-content">
          <div className="module-icon">
            <img
              src={isExpanded ? CaretUpIcon : CaretDownIcon}
              alt={isExpanded ? 'Collapse' : 'Expand'}
              className="module-caret-icon"
            />
          </div>

          <div className="module-info">
            <h3 className="module-title">{module.title}</h3>
            <p className="module-subtitle">
              {moduleItems.length === 0
                ? 'Add items to this module'
                : `${moduleItems.length} item${moduleItems.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        <div className="module-actions">
          <button className="btn-options" onClick={toggleOptions}>
            <img
              src={DotsVerticalIcon}
              alt="Options"
              className="options-icon"
            />
          </button>

          {isOptionsOpen && (
            <div className="options-menu" onClick={e => e.stopPropagation()}>
              <button className="option-item" onClick={handleEdit}>
                <img
                  src={PencilIcon}
                  alt="Edit"
                  className="option-icon"
                />
                Edit module name
              </button>
              <button className="option-item delete" onClick={handleDelete}>
                <img
                  src={DeleteIcon}
                  alt="Delete"
                  className="option-icon"
                />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {isExpanded && (
        <div 
          className={`module-content-expanded ${isDragOver ? 'drag-over' : ''} ${isFileDragOver ? 'file-drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {moduleItems.length === 0 ? (
            <div className="empty-module-content">
              {isFileDragOver ? (
                <p className="empty-module-message drag-message">
                  Drop file here to upload
                </p>
              ) : (
                <p className="empty-module-message">
                  No content added to this module yet.
                </p>
              )}

              <div className="add-item-container">
                <div className="add-item-buttons-row">
                  <button 
                    className="add-item-button add-link-button"
                    onClick={() => handleAddClick('link')}
                  >
                    <img
                      src={LinkIcon}
                      alt="Link"
                      className="add-icon-img"
                    />
                    Add a link
                  </button>
                  <button 
                    className="add-item-button add-upload-button"
                    onClick={() => handleAddClick('file')}
                  >
                    <img
                      src={UploadIcon}
                      alt="Upload"
                      className="add-icon-img"
                    />
                    Upload file
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="module-items">
              {isFileDragOver && (
                <div className="file-drop-indicator">
                  Drop file here to upload
                </div>
              )}
              <div className="module-items-list">
                {moduleItems.map(item => (
                  <ModuleItem
                    key={item.id}
                    item={item}
                    onDelete={onDeleteItem}
                  />
                ))}
              </div>

              <div className="add-item-container">
                <div className="add-item-buttons-row">
                  <button 
                    className="add-item-button add-link-button"
                    onClick={() => handleAddClick('link')}
                  >
                    <img
                      src={LinkIcon}
                      alt="Link"
                      className="add-icon-img"
                    />
                    Add a link
                  </button>
                  <button 
                    className="add-item-button add-upload-button"
                    onClick={() => handleAddClick('file')}
                  >
                    <img
                      src={UploadIcon}
                      alt="Upload"
                      className="add-icon-img"
                    />
                    Upload file
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ModuleCard;

