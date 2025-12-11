import TechologyCard from "./TechologyCard"

function RoadMap({ technologies, setTechnologies, activeFilter, updateTechnologyNotes }) {
    
    return (
        <div className={`roadmap ${activeFilter}`}>
            {technologies.length === 0 ? (
                <div className="no-items-message">
                    <p>
                        {activeFilter === "all" 
                            ? "Нет технологий для отображения" 
                            : `Нет технологий со статусом "${getFilterLabel(activeFilter)}"`}
                    </p>
                </div>
            ) : (
                technologies.map(technology => (
                    <div key={technology.id}>
                        <TechologyCard 
                            title={technology.title}
                            description={technology.description}
                            status={technology.status}
                            setTechnologies={setTechnologies}
                            id={technology.id}
                            notes={technology.notes} // Передаём заметки
                            updateTechnologyNotes={updateTechnologyNotes}
                        />
                    </div>
                ))
            )}
        </div>
    );
}

function getFilterLabel(filterId) {
    const labels = {
        "all": "все",
        "completed": "выполненные",
        "not-started": "не начатые",
        "in-progress": "в процессе"
    };
    return labels[filterId] || filterId;
}

export default RoadMap;