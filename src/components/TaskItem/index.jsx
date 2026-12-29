/*
- Ajustar contraste dos textos secundários com o fundo
*/

import { useState, useRef } from "react";
import "./task-item.css";

const MAX_LENGTH = 100;

export function TaskItem({
  item,
  isActive,
  onToggleStatus,
  onSelectTask,
  onEditTask,
  onDeleteTask,
  categories,
  showCategoryName,
  onToggleCategoryName,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const editButtonRef = useRef(null);

  const [description, setDescription] = useState(item.description);

  const category = categories.find((cat) => cat.id === item.category);
  const categoryColor = category ? category.color : "var(--color-tangerine)";
  const categoryName = category ? category.name : "Sem categoria";

  const seconds = Math.floor((item.time / 1000) % 60)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((item.time / 1000 / 60) % 60)
    .toString()
    .padStart(2, "0");
  const hours = Math.floor(item.time / 1000 / 60 / 60)
    .toString()
    .padStart(2, "0");
  const timeToString = hours + ":" + minutes + ":" + seconds;

  function formatDate(date) {
    const parsedDate = new Date(date);

    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
    }).format(parsedDate);
  }

  function endEditing() {
    setIsEditing(false);
    editButtonRef.current.focus();
  }

  return (
    <li
      className="task-item__row"
      data-task-id={item.id}
      data-status={isActive ? "active" : item.status}
    >
      <div className="task-item__item">
        <label className="task-item__checkbox">
          <input
            type="checkbox"
            onChange={() => onToggleStatus(item)}
            checked={item.status === "completed"}
            aria-label={`Concluída: ${item.description}`}
          />
          <span className="task-item__checkbox-mark"></span>
        </label>

        <div className="task-item__main">
          {isEditing ? (
            <form
              className="task-item__edit"
              action={() => {
                onEditTask(item.id, description);
                endEditing();
              }}
            >
              <input
                aria-label="Nome da tarefa"
                type="text"
                id="task-new-description"
                name="task-new-description"
                className="task-item__edit-input"
                value={description}
                maxLength={MAX_LENGTH}
                onChange={(event) => setDescription(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setDescription(item.description);
                    endEditing();
                  }
                }}
                autoFocus
                required
              />
              <small className="task-item__edit-hint">
                {description.length}/{MAX_LENGTH}
              </small>
              <button
                type="submit"
                className="btn btn--secondary task-item__edit-btn"
                aria-label="Confirmar alteração"
                title="Confirmar alteração"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="btn btn--ghost task-item__edit-btn"
                aria-label="Cancelar alteração"
                title="Cancelar alteração"
                onClick={() => {
                  setDescription(item.description);
                  endEditing();
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="task-item__name"
              onClick={() => onSelectTask(item)}
              disabled={item.status === "completed"}
              aria-pressed={isActive}
              aria-label={`Tarefa ativa: ${item.description}`}
            >
              {item.description}
            </button>
          )}

          <button
            type="button"
            aria-label={
              showCategoryName
                ? `Ocultar categoria: ${categoryName}`
                : `Mostrar categoria: ${categoryName}`
            }
            className={`task-item__category${showCategoryName ? " is-expanded" : ""}`}
            style={{ "--category-color": categoryColor }}
            onClick={() => {
              onToggleCategoryName();
            }}
          >
            {showCategoryName ? categoryName : null}
          </button>

          <div className="task-item__meta">
            <time className="task-item__date" dateTime={item.date}>
              {formatDate(item.date)}
            </time>
            <div className="task-item__time">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M12 7V12L15.5 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span>{timeToString === 0 ? "00:00:00" : timeToString}</span>
            </div>
            <div className="task-item__actions">
              <button
                aria-label={`Editar tarefa ${item.description}`}
                type="button"
                className="btn btn--ghost"
                onClick={() => setIsEditing(true)}
                ref={editButtonRef}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 20L4.7 16.6L15.2 6.1C15.6 5.7 16.2 5.7 16.6 6.1L17.9 7.4C18.3 7.8 18.3 8.4 17.9 8.8L7.4 19.3L4 20Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                aria-label={`Remover tarefa ${item.description}`}
                type="button"
                className="btn btn--ghost btn--danger"
                onClick={() => onDeleteTask(item.id)}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 7H19"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 7V5C9 4.4 9.4 4 10 4H14C14.6 4 15 4.4 15 5V7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M7 7L7.6 19C7.6 19.6 8.1 20 8.7 20H15.3C15.9 20 16.4 19.6 16.4 19L17 7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
