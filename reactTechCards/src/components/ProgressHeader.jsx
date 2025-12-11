function ProgressHeader( {technologies} ) {
  const progressbarState = {
    "completed": "progressbar__completed",
    "in-progress": "progressbar__in-progress",
    "not-started": "progressbar__not-started"
  }

  const progressbarcommonState = {
    "completed": "progressbarcommon__completed",
    "in-progress": "progressbarcommon__in-progress",
    "not-started": "progressbarcommon__not-started"
  }
  const counter = technologies.filter(technology => technology.status === "completed").length
    return (
        <div className="progressheader">
            <h1>Общая статистика</h1>
            <p className="progressheader__text">Всего технологий: {technologies.length}</p>
            <p className="progressheader__text">Всего изученных технологий: {counter}</p>
            <div className="progressheader__progressb">
                <h1>Общие сведения</h1>
                {technologies.map((technology) => (
                    <div className="com">
                        <span className="progressbar__title">{technology.title}</span>
                    <div className={progressbarcommonState[technology.status]}
                    key={technology.id}>
                        <div className={progressbarState[technology.status]}>
                        </div>
                    </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProgressHeader