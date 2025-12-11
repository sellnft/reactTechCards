
import React from 'react';

function ImportExport({ technologies, setTechnologies }) {
  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(technologies, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `tech-tracker-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      alert('Данные успешно экспортированы в JSON файл!');
    } catch (error) {
      console.error('Export error:', error);
      alert('Ошибка при экспорте данных');
    }
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        if (!Array.isArray(importedData)) {
          throw new Error('Файл должен содержать массив технологий');
        }

        const isValid = importedData.every(item => 
          item && 
          typeof item === 'object' &&
          item.title !== undefined
        );

        if (!isValid) {
          throw new Error('Некорректная структура данных в файле');
        }

        if (window.confirm(`Импортировать ${importedData.length} технологий? Существующие данные будут заменены.`)) {
          setTechnologies(importedData);
          alert('Данные успешно импортированы!');
        }
      } catch (error) {
        console.error('Import error:', error);
        alert(`Ошибка при импорте: ${error.message}`);
      }
    };
    
    reader.onerror = () => {
      alert('Ошибка чтения файла');
    };
    
    reader.readAsText(file);
    
    event.target.value = '';
  };

  return (
    <div style={{
      margin: '30px 0',
      padding: '20px',
      backgroundColor: 'rgba(40, 44, 52, 0.7)',
      borderRadius: '10px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      width: '500px',
      color: 'white'
    }}>
      <h3 style={{ marginTop: '0', marginBottom: '15px', textAlign: 'center' }}>
        Импорт/Экспорт данных
      </h3>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '15px' }}>
        <button 
          onClick={handleExport}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            padding: '12px 24px',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          title="Экспортировать все данные в JSON файл"
        >
          📥 Экспорт в JSON
        </button>
        
        <label style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          padding: '12px 24px',
          fontSize: '16px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}>
          📤 Импорт из JSON
          <input
            type="file"
            accept=".json,application/json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>
      </div>
      
      <div style={{
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderRadius: '6px',
        padding: '10px',
        fontSize: '12px',
        color: 'rgba(255, 255, 255, 0.7)'
      }}>
        <p style={{ margin: '5px 0' }}>
        Экспорт: сохраняет все ваши технологии в JSON файл
        </p>
        <p style={{ margin: '5px 0' }}>
        Импорт: загружает данные из JSON файла (заменяет текущие)
        </p>
      </div>
    </div>
  );
}

export default ImportExport;