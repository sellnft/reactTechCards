import "./App.css";
import ProgressHeader from "./components/ProgressHeader";
import QuickActions from "./components/QuickActions";
import RoadMap from "./components/RoadMap";
import { useState, useEffect } from "react";
import Filters from "./components/Filters";
import useLocalStorage from "./hooks/useLocal"; 
import SearchBar from "./components/Search";
import ImportExport from "./components/ImportExport";



function App() {

  const [technologies, setTechnologies] = useLocalStorage('techTrackerData', [
    {  
      id: 1,  
      title: 'React Components',  
      description: 'Изучение базовых компонентов',  
      status: 'not-started',
      notes: ""
    }, 
    {  
      id: 2,  
      title: 'JSX Syntax',  
      description: 'Освоение синтаксиса JSX',  
      status: 'not-started',
      notes: ""  
    },
    {
      id: 3, 
      title: "State Managment",
      description: "Работа с состояниями компонентов",
      status: "not-started",
      notes: ""
    }
  ]);

  const deleteAllStatuses = () => {
    setTechnologies(prevTechnologies => 
      prevTechnologies.map(tech => ({ ...tech, status: "not-started"}))
    )
    return true
  }

  const markAllAsCompleted = () => {
    setTechnologies(prevTechnologies => 
      prevTechnologies.map(tech => ({ ...tech, status: "completed" }))
    );
    return true;
  };

  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

const updateTechnologyNotes = (techId, newNotes) => { 
  console.log('Обновляем заметки:', techId, newNotes);
  setTechnologies(prevTech =>  
    prevTech.map(tech =>  
      tech.id === techId ? { ...tech, notes: newNotes } : tech 
    ) 
  ); 
};

  const getTechno = () => {
  if (activeFilter == "all") {
    let filtered = technologies;
    
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tech => 
        tech.title.toLowerCase().includes(query)
      );
    }
    return filtered;
  }
  
  if (activeFilter == "completed") {
    let filtered = technologies.filter(tech => tech.status == "completed");
    
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tech => 
        tech.title.toLowerCase().includes(query)
      );
    }
    return filtered;
  }
  
  if (activeFilter == "in-progress") {
    let filtered = technologies.filter(tech => tech.status == "in-progress");
    
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tech => 
        tech.title.toLowerCase().includes(query)
      );
    }
    return filtered;
  }
  
  if (activeFilter == "not-started") {
    let filtered = technologies.filter(tech => tech.status == "not-started");
    
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tech => 
        tech.title.toLowerCase().includes(query)
      );
    }
    return filtered;
  }
  
  return technologies;
};
  const filteredTechnologies = getTechno();
  return (
    <div className="App">
      <SearchBar
      searchQuery={searchQuery} 
      setSearchQuery={setSearchQuery} 
      />
      {searchQuery && (
        <div className="search-results-info">
          <p>
            Найдено технологий: {filteredTechnologies.length}
            {filteredTechnologies.length === 0 && " (ничего не найдено)"}
          </p>
        </div>
      )}
      <RoadMap 
      technologies={filteredTechnologies}
      setTechnologies={setTechnologies}
      activeFilter={activeFilter}
      updateTechnologyNotes={updateTechnologyNotes}
      />
      <ProgressHeader
      technologies={technologies} />
      <QuickActions 
      onBtnClickAllDone={markAllAsCompleted}
      onBtnClickDeleteAllStatuses={deleteAllStatuses} 
      />
      <Filters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <ImportExport
      technologies={technologies}
      setTechnologies={setTechnologies}
      />
    </div>
  )
}

export default App