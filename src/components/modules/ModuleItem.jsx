// const ModuleItem = ({ item, onDelete }) => {
//   // Render different UI based on item type

//   const handleDelete = e => {
//     e.stopPropagation();
//     onDelete(item.id);
//   };

//   if (item.type === 'link') {
//     return (
//       <div className="module-item link-item">
//         <div className="item-content">
//           <div className="item-icon">
//             <span className="icon-link">🔗</span>
//           </div>
//           <div className="item-info">
//             <h4 className="item-title">{item.title}</h4>
//             <a
//               href={item.url}
//               className="item-url"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               {item.url}
//             </a>
//           </div>
//         </div>
//         <button className="item-delete" onClick={handleDelete}>
//           <span className="delete-icon">🗑️</span>
//         </button>
//       </div>
//     );
//   }

//   if (item.type === 'file') {
//     return (
//       <div className="module-item file-item">
//         <div className="item-content">
//           <div className="item-icon">
//             <span className="icon-file">📄</span>
//           </div>
//           <div className="item-info">
//             <h4 className="item-title">{item.title}</h4>
//             <p className="item-details">
//               {item.fileName} ({Math.round(item.fileSize / 1024)} KB)
//             </p>
//           </div>
//         </div>
//         <button className="item-delete" onClick={handleDelete}>
//           <span className="delete-icon">🗑️</span>
//         </button>
//       </div>
//     );
//   }

//   return null; // Fallback for unknown item types
// };

// export default ModuleItem;

import LinkIcon from '../../assets/LinkOutlined.svg';
import PDFIcon from '../../assets/PDFColored.svg';
import DeleteIcon from '../../assets/DeleteOutlined.svg';
import DragHandleIcon from '../../assets/DragHandleOutlined.svg';

const ModuleItem = ({ item, onDelete }) => {
  if (!item || !item.type) return null;

  const handleDelete = e => {
    e.stopPropagation();
    onDelete(item.id);
  };

  const handleClick = e => {
    e.stopPropagation();
  };

  const handleDragStart = e => {
    e.stopPropagation();
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', ''); // Required for Firefox
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: 'item',
      itemId: item.id,
      moduleId: item.moduleId
    }));
    // Store in data attribute for easier access
    e.dataTransfer.setData('item-id', item.id);
    e.dataTransfer.setData('module-id', item.moduleId);
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnd = e => {
    e.currentTarget.classList.remove('dragging');
  };

  /* -------- LINK ITEM -------- */
  if (item.type === 'link') {
    return (
      <div 
        className="module-item link-item draggable-item" 
        onClick={handleClick}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="item-content">
          <div className="item-drag-handle">
            <img src={DragHandleIcon} alt="Drag" className="drag-handle-icon" />
          </div>
          <div className="item-icon">
            <img src={LinkIcon} alt="Link" className="item-icon-img" />
          </div>

          <div className="item-info">
            <h4 className="item-title">
              {item.title || 'Untitled link'}
            </h4>

            {item.url && (
              <a
                href={item.url}
                className="item-url"
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
              >
                {item.url}
              </a>
            )}
          </div>
        </div>

        <button className="item-delete" onClick={handleDelete}>
          <img src={DeleteIcon} alt="Delete" className="delete-icon-img" />
        </button>
      </div>
    );
  }

  /* -------- FILE ITEM -------- */
  if (item.type === 'file') {
    const sizeKB =
      typeof item.fileSize === 'number'
        ? Math.round(item.fileSize / 1024)
        : null;

    return (
      <div 
        className="module-item file-item draggable-item" 
        onClick={handleClick}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="item-content">
          <div className="item-drag-handle">
            <img src={DragHandleIcon} alt="Drag" className="drag-handle-icon" />
          </div>
          <div className="item-icon">
            <img src={PDFIcon} alt="File" className="item-icon-img" />
          </div>

          <div className="item-info">
            <h4 className="item-title">
              {item.title || 'Uploaded file'}
            </h4>

            <p className="item-details">
              {item.fileName || 'Unknown file'}
              {sizeKB !== null && ` (${sizeKB} KB)`}
            </p>
          </div>
        </div>

        <button className="item-delete" onClick={handleDelete}>
          <img src={DeleteIcon} alt="Delete" className="delete-icon-img" />
        </button>
      </div>
    );
  }

  /* -------- FALLBACK -------- */
  return (
    <div className="module-item unknown-item">
      <span>Unsupported item type</span>
    </div>
  );
};

export default ModuleItem;

