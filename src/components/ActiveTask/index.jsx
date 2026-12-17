import './active-task.css'
import { Timer } from '../Timer';

export function ActiveTask({ activeTask, categories, isRunning, initialTime, onPlayTimer }) {

  if (!activeTask) {
    return (
      <section className="active-task" id="active-task">
        <div className="active-task__top">
          <h2 className="active-task__name">Nenhuma tarefa ativa</h2>
        </div>
        <p className="active-task__hint">Selecione ou adicione uma tarefa para iniciar.</p>
      </section>
    );
  }

  const categoryColor = categories?.find(
    (cat) => cat.id === activeTask.category
  )?.color || "var(--color-tangerine)";

  const categoryName = categories?.find(
    (cat) => cat.id === activeTask.category
  )?.name || "Sem categoria";


  return (
    <section className="active-task" id="active-task">
      <div className="active-task__top">
        <span className="active-task__category" style={{ backgroundColor: categoryColor }}>{categoryName}</span>
        <h2 className="active-task__name">{activeTask.description}</h2>
      </div>

      <Timer activeTask={activeTask} isRunning={isRunning} initialTime={initialTime} onPlayTimer={onPlayTimer}/>

    </section>
  )
}