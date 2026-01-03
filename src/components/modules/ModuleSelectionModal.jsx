import { useState, useEffect } from 'react';
import CloseIcon from '../../assets/CloseOutlined.svg';

const ModuleSelectionModal = ({ 
  isOpen, 
  onClose, 
  modules = [], 
  onSelectModule, 
  onCreateNew,
  itemType,
  preSelectedModuleId = null
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState('');
  
  // Update selectedModuleId when modal opens or preSelectedModuleId changes
  useEffect(() => {
    if (isOpen) {
      // Reset to preSelectedModuleId when modal opens
      setSelectedModuleId(preSelectedModuleId || '');
    } else {
      // Reset when modal closes
      setSelectedModuleId('');
    }
  }, [isOpen, preSelectedModuleId]);

  const handleOverlayClick = e => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleClose = () => {
    setSelectedModuleId('');
    onClose();
  };

  const handleSubmit = e => {
    e.preventDefault();
    
    if (selectedModuleId) {
      onSelectModule(selectedModuleId);
      handleClose();
    }
  };

  const handleCreateNew = () => {
    onCreateNew();
    handleClose();
  };

  if (!isOpen) return null;

  const itemTypeLabel = itemType === 'link' ? 'link' : 'file';

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add {itemTypeLabel}</h2>
          <button className="modal-close" onClick={handleClose}>
            <img src={CloseIcon} alt="Close" className="close-icon-img" />
          </button>
        </div>

        <div className="modal-body">
          <p className="selection-prompt">
            Choose where to add this {itemTypeLabel}:
          </p>

          <form onSubmit={handleSubmit}>
            {modules.length > 0 ? (
              <>
                <div className="form-group">
                  <label htmlFor="module-select">Select existing module</label>
                  <select
                    id="module-select"
                    className="form-input form-select"
                    value={selectedModuleId}
                    onChange={e => setSelectedModuleId(e.target.value)}
                  >
                    <option value="">-- Select a module --</option>
                    {modules.map(module => (
                      <option key={module.id} value={module.id}>
                        {module.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="selection-divider">
                  <span>OR</span>
                </div>
              </>
            ) : (
              <p className="no-modules-message">
                No modules exist yet. Create a new module to add this {itemTypeLabel}.
              </p>
            )}

            <div className="form-group">
              <button
                type="button"
                className="btn-create-new-module"
                onClick={handleCreateNew}
              >
                Create new module
              </button>
            </div>
          </form>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-cancel" onClick={handleClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-create"
            onClick={handleSubmit}
            disabled={!selectedModuleId}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleSelectionModal;

