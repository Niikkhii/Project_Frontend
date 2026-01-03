// import { useState } from 'react';

// const LinkModal = ({ isOpen, onClose, onSave, moduleId }) => {
//   const [linkTitle, setLinkTitle] = useState('');
//   const [linkUrl, setLinkUrl] = useState('');

//   const handleSubmit = e => {
//     e.preventDefault();

//     onSave({
//       id: Date.now().toString(),
//       moduleId,
//       type: 'link',
//       title: linkTitle.trim(),
//       url: linkUrl.trim(),
//     });
//     setLinkTitle('');
//     setLinkUrl('');
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2>Add a link</h2>
//           <button className="modal-close" onClick={onClose}>
//             ×
//           </button>
//         </div>
//         <form onSubmit={handleSubmit}>
//           <div className="modal-body">
//             <div className="form-group">
//               <label htmlFor="link-title">Link title</label>
//               <input
//                 id="link-title"
//                 type="text"
//                 value={linkTitle}
//                 onChange={e => setLinkTitle(e.target.value)}
//                 placeholder="Link title"
//                 className="form-input"
//                 autoFocus
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="link-url">URL</label>
//               <input
//                 id="link-url"
//                 type="text"
//                 value={linkUrl}
//                 onChange={e => setLinkUrl(e.target.value)}
//                 placeholder="https://example.com"
//                 className="form-input"
//               />
//             </div>
//           </div>
//           <div className="modal-footer">
//             <button type="button" className="btn-cancel" onClick={onClose}>
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="btn-create"
//               disabled={!linkTitle.trim() || !linkUrl.trim()}
//             >
//               Add link
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LinkModal;

import { useState, useEffect } from 'react';
import CloseIcon from '../../assets/CloseOutlined.svg';

const LinkModal = ({ isOpen, onClose, onSave, moduleId }) => {
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const resetForm = () => {
    setLinkTitle('');
    setLinkUrl('');
  };

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const isValidUrl = url => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = e => {
    e.preventDefault();

    const title = linkTitle.trim();
    const url = linkUrl.trim();

    if (!title || !url) return;
    if (!isValidUrl(url)) return;

    onSave({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      moduleId,
      type: 'link',
      title,
      url,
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
          <h2>Add a link</h2>
          <button className="modal-close" onClick={handleClose}>
            <img src={CloseIcon} alt="Close" className="close-icon-img" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="link-title">Link title</label>
              <input
                id="link-title"
                type="text"
                value={linkTitle}
                onChange={e => setLinkTitle(e.target.value)}
                placeholder="Link title"
                className="form-input"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="link-url">URL</label>
              <input
                id="link-url"
                type="text"
                value={linkUrl}
                onChange={e => setLinkUrl(e.target.value)}
                placeholder="https://example.com"
                className="form-input"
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
              disabled={!linkTitle.trim() || !linkUrl.trim()}
            >
              Add link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LinkModal;
