import "./TechnologyCard.css";
import TechnologyNotes from "./TechnologyNotes";


function TechologyCard({ title, description, status, setTechnologies, id, notes, updateTechnologyNotes}) {


    const handleClick = () => {
      const statusOrder = ["not-started", "in-progress", "completed"]
      const ind = statusOrder.indexOf(status)
      const nextInd = (ind + 1) % statusOrder.length
      const newStatus = statusOrder[nextInd]

      setTechnologies(prevTechnologies => prevTechnologies.map(tech => tech.id === id ? {...tech, status: newStatus} : tech))
    }
    const statuses = {
      "completed": "Выполнено ✅",
      "in-progress": "В процессе 🛠",
      "not-started": "Не начато❌"
    }

    const checkStatus = {
      "completed": "card-completed",
      "in-progress": "card-in-progress",
      "not-started": "card-not-started"
    }
    return (
        <div 
        className={`technology-card ${checkStatus[status]}`} 
        onClick={handleClick} 
        style={{cursor: "pointer"}}>
          <span className="card__title">{title}</span>
          <span className="card__description">{description}</span>
          <span>{statuses[status]}</span>
          <TechnologyNotes 
                notes={notes}
                techId={id}
                onNotesChange={updateTechnologyNotes}
            />
        </div>
    )
}

export default TechologyCard