// import { useState } from 'react';

// const ModuleModal = ({ isOpen, onClose, onSave, module = null }) => {
//   const [moduleName, setModuleName] = useState(module ? module.name : '');

//   const handleSubmit = e => {
//     e.preventDefault();

//     onSave({
//       id: module ? module.id : Date.now().toString(),
//       name: moduleName.trim(),
//     });
//     setModuleName('');
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2>{module ? 'Edit module' : 'Create new module'}</h2>
//           <button className="modal-close" onClick={onClose}>
//             ×
//           </button>
//         </div>
//         <form onSubmit={handleSubmit}>
//           <div className="modal-body">
//             <div className="form-group">
//               <label htmlFor="module-name">Module name</label>
//               <input
//                 id="module-name"
//                 type="text"
//                 value={moduleName}
//                 onChange={e => setModuleName(e.target.value)}
//                 placeholder="Introduction to Trigonometry"
//                 className="form-input"
//                 autoFocus
//               />
//             </div>
//           </div>
//           <div className="modal-footer">
//             <button type="button" className="btn-cancel" onClick={onClose}>
//               Cancel
//             </button>
//             <button type="submit" className="btn-create">
//               {module ? 'Save changes' : 'Create'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ModuleModal;

import { useEffect, useState } from 'react';
import CloseIcon from '../../assets/CloseOutlined.svg';

const ModuleModal = ({ isOpen, onClose, onSave, module = null }) => {
  const [moduleName, setModuleName] = useState('');

  /* Sync state when editing different modules or when modal opens/closes */
  useEffect(() => {
    if (isOpen) {
      setModuleName(module?.title || '');
    } else {
      // Reset form when modal closes
      resetForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, module]);

  const resetForm = () => {
    setModuleName('');
  };

  const handleSubmit = e => {
    e.preventDefault();

    const title = moduleName.trim();
    if (!title) return;

    onSave({
      id: module
        ? module.id
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title,
    });

    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  const handleOverlayClick = e => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{module ? 'Edit module' : 'Create new module'}</h2>
          <button className="modal-close" onClick={handleClose}>
            <img src={CloseIcon} alt="Close" className="close-icon-img" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="module-name">Module name</label>
              <input
                id="module-name"
                type="text"
                value={moduleName}
                onChange={e => setModuleName(e.target.value)}
                placeholder="Introduction to Trigonometry"
                className="form-input"
                autoFocus
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn-create"
              disabled={!moduleName.trim()}
            >
              {module ? 'Save changes' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModuleModal;
