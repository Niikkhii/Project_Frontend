// import { useState } from 'react';

// import EmptyState from '../ui/EmptyState';
// import Header from '../ui/Header';

// import LinkModal from './LinkModal';
// import ModuleCard from './ModuleCard';
// import ModuleModal from './ModuleModal';
// import UploadModal from './UploadModal';

// const CourseBuilder = () => {
//   const [modules, setModules] = useState([]);
//   const [items, setItems] = useState([]);

//   // Modal states
//   const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
//   const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
//   const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

//   // Current items for editing
//   const [currentModule, setCurrentModule] = useState(null);
//   const [currentModuleId, setCurrentModuleId] = useState(null);

//   const handleAddClick = type => {
//     switch (type) {
//       case 'module':
//         setCurrentModule(null);
//         setIsModuleModalOpen(true);
//         break;
//       case 'link':
//         // This is handled through the module card now
//         break;
//       case 'upload':
//         // This is handled through the module card now
//         break;
//       default:
//         break;
//     }
//   };

//   const handleCloseModuleModal = () => {
//     setIsModuleModalOpen(false);
//     setCurrentModule(null);
//   };

//   const handleCloseLinkModal = () => {
//     setIsLinkModalOpen(false);
//     setCurrentModuleId(null);
//   };

//   const handleCloseUploadModal = () => {
//     setIsUploadModalOpen(false);
//     setCurrentModuleId(null);
//   };

//   const handleSaveModule = module => {
//     if (currentModule) {
//       // Edit existing module
//       setModules(modules.map(m => (m.id === module.id ? module : m)));
//     } else {
//       // Add new module
//       setModules([...modules, module]);
//     }
//     setIsModuleModalOpen(false);
//     setCurrentModule(null);
//   };

//   const handleEditModule = module => {
//     setCurrentModule(module);
//     setIsModuleModalOpen(true);
//   };

//   const handleDeleteModule = moduleId => {
//     setModules(modules.filter(module => module.id !== moduleId));
//     // Also remove any items associated with this module
//     setItems(items.filter(item => item.moduleId !== moduleId));
//   };

//   const handleAddItem = (moduleId, type) => {
//     setCurrentModuleId(moduleId);
//     if (type === 'link') {
//       setIsLinkModalOpen(true);
//     } else if (type === 'file') {
//       setIsUploadModalOpen(true);
//     }
//   };

//   const handleSaveLink = linkItem => {
//     setItems([...items, linkItem]);
//     setIsLinkModalOpen(false);
//     setCurrentModuleId(null);
//   };

//   const handleSaveUpload = fileItem => {
//     setItems([...items, fileItem]);
//     setIsUploadModalOpen(false);
//     setCurrentModuleId(null);
//   };

//   const handleDeleteItem = itemId => {
//     setItems(items.filter(item => item.id !== itemId));
//   };

//   return (
//     <div className="course-builder">
//       <Header onAddClick={handleAddClick} />

//       <div className="builder-content">
//         {modules.length === 0 ? (
//           <EmptyState />
//         ) : (
//           <div className="module-list">
//             {modules.map(module => (
//               <ModuleCard
//                 key={module.id}
//                 module={module}
//                 items={items}
//                 onEdit={handleEditModule}
//                 onDelete={handleDeleteModule}
//                 onAddItem={handleAddItem}
//                 onDeleteItem={handleDeleteItem}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Module Modal */}
//       <ModuleModal
//         isOpen={isModuleModalOpen}
//         onClose={handleCloseModuleModal}
//         onSave={handleSaveModule}
//         module={currentModule}
//       />

//       {/* Link Modal */}
//       <LinkModal
//         isOpen={isLinkModalOpen}
//         onClose={handleCloseLinkModal}
//         onSave={handleSaveLink}
//         moduleId={currentModuleId}
//       />

//       {/* Upload Modal */}
//       <UploadModal
//         isOpen={isUploadModalOpen}
//         onClose={handleCloseUploadModal}
//         onSave={handleSaveUpload}
//         moduleId={currentModuleId}
//       />
//     </div>
//   );
// };

// export default CourseBuilder;


import { useState } from 'react';

import EmptyState from '../ui/EmptyState';
import Header from '../ui/Header';

import LinkModal from './LinkModal';
import ModuleCard from './ModuleCard';
import ModuleModal from './ModuleModal';
import ModuleSelectionModal from './ModuleSelectionModal';
import UploadModal from './UploadModal';

const CourseBuilder = () => {
  const [modules, setModules] = useState([]);
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal states
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isModuleSelectionModalOpen, setIsModuleSelectionModalOpen] = useState(false);

  // Current items for editing
  const [currentModule, setCurrentModule] = useState(null);
  const [currentModuleId, setCurrentModuleId] = useState(null);
  const [pendingItemType, setPendingItemType] = useState(null); // 'link' or 'file'
  const [pendingModuleCreation, setPendingModuleCreation] = useState(false);

  /* ---------------- HEADER ACTION ---------------- */

  const handleAddClick = type => {
    if (type === 'module') {
      setCurrentModule(null);
      setIsModuleModalOpen(true);
    } else if (type === 'link' || type === 'file') {
      // Show module selection modal first
      setPendingItemType(type);
      setIsModuleSelectionModalOpen(true);
    }
  };

  /* ---------------- MODAL CLOSE ---------------- */

  const handleCloseModuleModal = () => {
    setIsModuleModalOpen(false);
    setCurrentModule(null);
    // Reset pending module creation flag if user cancels
    if (pendingModuleCreation) {
      setPendingModuleCreation(false);
      setPendingItemType(null);
    }
  };

  const handleCloseLinkModal = () => {
    setIsLinkModalOpen(false);
    setCurrentModuleId(null);
  };

  const handleCloseUploadModal = () => {
    setIsUploadModalOpen(false);
    setCurrentModuleId(null);
  };

  const handleCloseModuleSelectionModal = () => {
    setIsModuleSelectionModalOpen(false);
    setPendingItemType(null);
    // Reset currentModuleId only if it was set for pre-selection (not from a successful selection)
    // We'll keep it if user successfully selected, but reset if they cancelled
    // Actually, we should reset it here since handleSelectModule will set it properly
    setCurrentModuleId(null);
  };

  /* ---------------- MODULE CRUD ---------------- */

  const handleSaveModule = module => {
    if (!module.title || !module.title.trim()) return;

    const isDuplicate = modules.some(
      m => m.title === module.title && m.id !== module.id
    );
    if (isDuplicate) return;

    let newModuleId = null;
    if (currentModule) {
      setModules(prev =>
        prev.map(m => (m.id === module.id ? module : m))
      );
    } else {
      setModules(prev => [...prev, module]);
      newModuleId = module.id;
    }

    setIsModuleModalOpen(false);
    setCurrentModule(null);

    // If we were creating a module to add an item, proceed with item creation
    if (pendingModuleCreation && newModuleId && pendingItemType) {
      setPendingModuleCreation(false);
      setCurrentModuleId(newModuleId);
      if (pendingItemType === 'link') {
        setIsLinkModalOpen(true);
      } else if (pendingItemType === 'file') {
        setIsUploadModalOpen(true);
      }
      setPendingItemType(null);
    }
  };

  const handleEditModule = module => {
    setCurrentModule(module);
    setIsModuleModalOpen(true);
  };

  const handleDeleteModule = moduleId => {
    setModules(prev => prev.filter(module => module.id !== moduleId));
    setItems(prev => prev.filter(item => item.moduleId !== moduleId));
  };

  /* ---------------- ITEM CRUD ---------------- */

  const handleAddItem = (moduleId = null, type) => {
    // Always show selection modal, but pre-select module if clicked from within one
    setPendingItemType(type);
    if (moduleId) {
      // Pre-select the module if clicked from within a module
      setCurrentModuleId(moduleId);
    } else {
      setCurrentModuleId(null);
    }
    setIsModuleSelectionModalOpen(true);
  };

  /* ---------------- MODULE SELECTION HANDLERS ---------------- */

  const handleSelectModule = moduleId => {
    setCurrentModuleId(moduleId);
    setIsModuleSelectionModalOpen(false);
    
    if (pendingItemType === 'link') {
      setIsLinkModalOpen(true);
    } else if (pendingItemType === 'file') {
      setIsUploadModalOpen(true);
    }
    
    setPendingItemType(null);
  };

  const handleCreateNewModuleForItem = () => {
    setPendingModuleCreation(true);
    setIsModuleSelectionModalOpen(false);
    setCurrentModule(null);
    setIsModuleModalOpen(true);
  };

  const handleSaveLink = linkItem => {
    if (!linkItem.title || !linkItem.url) return;

    setItems(prev => [...prev, linkItem]);
    setIsLinkModalOpen(false);
    setCurrentModuleId(null);
  };

  const handleSaveUpload = fileItem => {
    if (!fileItem || !fileItem.fileName) return;

    setItems(prev => [...prev, fileItem]);
    setIsUploadModalOpen(false);
    setCurrentModuleId(null);
  };

  const handleDeleteItem = itemId => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  /* ---------------- DRAG AND DROP ---------------- */

  const handleMoveItem = (itemId, fromModuleId, toModuleId) => {
    if (fromModuleId === toModuleId) return;

    setItems(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, moduleId: toModuleId } : item
      )
    );
  };

  const handleDropFile = (moduleId, file) => {
    const fileName = file.name;
    const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');

    const fileItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      moduleId,
      type: 'file',
      title: nameWithoutExt,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
    };

    setItems(prev => [...prev, fileItem]);
  };

  /* ---------------- SEARCH FILTERING ---------------- */

  const filteredModules = modules.filter(module => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      module.title?.toLowerCase().includes(query) ||
      items
        .filter(item => item.moduleId === module.id)
        .some(
          item =>
            item.title?.toLowerCase().includes(query) ||
            item.url?.toLowerCase().includes(query) ||
            item.fileName?.toLowerCase().includes(query)
        )
    );
  });

  /* ---------------- RENDER ---------------- */

  return (
    <div className="course-builder">
      <Header 
        onAddClick={handleAddClick} 
        onSearchChange={setSearchQuery}
        onAddLink={() => handleAddClick('link')}
        onAddUpload={() => handleAddClick('file')}
      />

      <div className="builder-content">
        {modules.length === 0 && items.length === 0 ? (
          <EmptyState />
        ) : filteredModules.length === 0 ? (
          <div className="empty-state">
            <h2 className="empty-state-title">No results found</h2>
            <p className="empty-state-description">
              Try adjusting your search query
            </p>
          </div>
        ) : (
          <div className="module-list">
            {filteredModules.map(module => (
              <ModuleCard
                key={module.id}
                module={module}
                items={items.filter(item => item.moduleId === module.id)}
                onEdit={handleEditModule}
                onDelete={handleDeleteModule}
                onAddItem={handleAddItem}
                onDeleteItem={handleDeleteItem}
                onMoveItem={handleMoveItem}
                onDropFile={handleDropFile}
              />
            ))}
          </div>
        )}
      </div>

      {/* Module Modal */}
      <ModuleModal
        isOpen={isModuleModalOpen}
        onClose={handleCloseModuleModal}
        onSave={handleSaveModule}
        module={currentModule}
      />

      {/* Link Modal */}
      <LinkModal
        isOpen={isLinkModalOpen}
        onClose={handleCloseLinkModal}
        onSave={handleSaveLink}
        moduleId={currentModuleId}
      />

      {/* Upload Modal */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={handleCloseUploadModal}
        onSave={handleSaveUpload}
        moduleId={currentModuleId}
      />

      {/* Module Selection Modal */}
      <ModuleSelectionModal
        isOpen={isModuleSelectionModalOpen}
        onClose={handleCloseModuleSelectionModal}
        modules={modules}
        onSelectModule={handleSelectModule}
        onCreateNew={handleCreateNewModuleForItem}
        itemType={pendingItemType}
        preSelectedModuleId={currentModuleId}
      />
    </div>
  );
};

export default CourseBuilder;
