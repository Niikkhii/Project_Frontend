// import { useState } from 'react';

// const UploadModal = ({ isOpen, onClose, onSave, moduleId }) => {
//   const [fileTitle, setFileTitle] = useState('');
//   const [selectedFile, setSelectedFile] = useState(null);

//   const handleFileChange = e => {
//     if (e.target.files && e.target.files[0]) {
//       setSelectedFile(e.target.files[0]);
//     }
//   };

//   const handleSubmit = e => {
//     e.preventDefault();

//     // In a real app, you would upload the file to a server
//     // Here we just create a mock file entry
//     onSave({
//       id: Date.now().toString(),
//       moduleId,
//       type: 'file',
//       title: fileTitle.trim(),
//       fileName: selectedFile.name,
//       fileSize: selectedFile.size,
//       fileType: selectedFile.type,
//     });
//     setFileTitle('');
//     setSelectedFile(null);
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h2>Upload file</h2>
//           <button className="modal-close" onClick={onClose}>
//             ×
//           </button>
//         </div>
//         <form onSubmit={handleSubmit}>
//           <div className="modal-body">
//             <div className="form-group">
//               <label htmlFor="file-title">File title</label>
//               <input
//                 id="file-title"
//                 type="text"
//                 value={fileTitle}
//                 onChange={e => setFileTitle(e.target.value)}
//                 placeholder="File title"
//                 className="form-input"
//                 autoFocus
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="file-upload">Select file</label>
//               <input
//                 id="file-upload"
//                 type="file"
//                 onChange={handleFileChange}
//                 className="file-input"
//               />
//               {selectedFile && (
//                 <div className="selected-file">
//                   <span className="file-name">{selectedFile.name}</span>
//                   <span className="file-size">
//                     ({Math.round(selectedFile.size / 1024)} KB)
//                   </span>
//                 </div>
//               )}
//             </div>
//           </div>
//           <div className="modal-footer">
//             <button type="button" className="btn-cancel" onClick={onClose}>
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="btn-create"
//               disabled={!fileTitle.trim() || !selectedFile}
//             >
//               Upload
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UploadModal;

import { useEffect, useState, useRef } from 'react';
import CloseIcon from '../../assets/CloseOutlined.svg';

const UploadModal = ({ isOpen, onClose, onSave, moduleId }) => {
  const [fileTitle, setFileTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const resetForm = () => {
    setFileTitle('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /* Reset form when modal closes */
  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleFileChange = e => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      // Auto-fill title with filename if title is empty
      if (!fileTitle.trim()) {
        const fileName = e.target.files[0].name;
        const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
        setFileTitle(nameWithoutExt);
      }
    }
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!selectedFile) return;

    const title = fileTitle.trim() || selectedFile.name;

    onSave({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      moduleId,
      type: 'file',
      title,
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      fileType: selectedFile.type,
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
          <h2>Upload file</h2>
          <button className="modal-close" onClick={handleClose}>
            <img src={CloseIcon} alt="Close" className="close-icon-img" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="file-title">File title</label>
              <input
                id="file-title"
                type="text"
                value={fileTitle}
                onChange={e => setFileTitle(e.target.value)}
                placeholder="File title"
                className="form-input"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="file-upload">Select file</label>
              <input
                id="file-upload"
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="file-input"
              />
              {selectedFile && (
                <div className="selected-file">
                  <span className="file-name">{selectedFile.name}</span>
                  <span className="file-size">
                    ({Math.round(selectedFile.size / 1024)} KB)
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn-create"
              disabled={!selectedFile}
            >
              Upload
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
 
