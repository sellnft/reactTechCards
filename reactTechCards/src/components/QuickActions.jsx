function QuickActions({ onBtnClickAllDone, onBtnClickDeleteAllStatuses }) {
    return(
        <div className="active-buttons">
            <button onClick={onBtnClickAllDone} className="button-allDone">Сделать всё</button>
            <button onClick = {onBtnClickDeleteAllStatuses} className="button-deleteAll">Сбросить всё</button>
        </div>
    )
}

export default QuickActions