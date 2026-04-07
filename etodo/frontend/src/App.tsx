import React, { useEffect, useState } from "react";
import "./App.css";
import {
  DndContext,
  useDraggable,
  useDroppable,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import type { DragStartEvent, DragOverEvent, DragEndEvent } from "@dnd-kit/core";
import { Link } from "react-router-dom";

const idFor = (prefix: string, index: number) => `${prefix}-${index}`;

const App: React.FC = () => {
  const [todos, setTodos] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [newTodo, setNewTodo] = useState<string>("");
  const [dark, setDark] = useState<boolean>(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const addTodo = () => {
    const text = newTodo.trim();
    if (!text) return;
    setTodos((p) => [...p, text]);
    setNewTodo("");
  };

  const removeFrom = (index: number, list: string[], setter: (l: string[]) => void) => {
    setter(list.filter((_, i) => i !== index));
  };

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const findTaskFromId = (id: string) => {
    if (id.startsWith("t-")) {
      const idx = Number(id.split("-")[1]);
      return { list: "todos" as const, index: idx, task: todos[idx] ?? null };
    }
    if (id.startsWith("d-")) {
      const idx = Number(id.split("-")[1]);
      return { list: "done" as const, index: idx, task: done[idx] ?? null };
    }
    return { list: null as null, index: -1, task: null as null };
  };

  const handleDragStart = (_e: DragStartEvent) => {};
  const handleDragOver = (_e: DragOverEvent) => {};

  const handleDragEnd = (event: DragEndEvent) => {
    const activeId = String(event.active.id);
    const overId = event.over ? String(event.over.id) : null;
    if (!overId) return;

    const zoneIds = ["todos-zone", "done-zone"];
    let targetZone: "todos-zone" | "done-zone" | null = null;

    if (zoneIds.includes(overId)) targetZone = overId as "todos-zone" | "done-zone";
    else {
      const info = findTaskFromId(overId);
      if (info.list === "todos") targetZone = "todos-zone";
      else if (info.list === "done") targetZone = "done-zone";
    }

    if (!targetZone) return;

    const activeInfo = findTaskFromId(activeId);
    if (activeInfo.task == null) return;

    if (activeInfo.list === "todos" && targetZone === "done-zone") {
      setTodos((prev) => prev.filter((_, i) => idFor("t", i) !== activeId));
      setDone((prev) => [...prev, activeInfo.task as string]);
      return;
    }
    if (activeInfo.list === "done" && targetZone === "todos-zone") {
      setDone((prev) => prev.filter((_, i) => idFor("d", i) !== activeId));
      setTodos((prev) => [...prev, activeInfo.task as string]);
      return;
    }
  };

  const DraggableTodo: React.FC<{
    id: string;
    task: string;
    listType: "todos" | "done";
    index: number;
  }> = ({ id, task, listType, index }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

    const style: React.CSSProperties = {
      transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
      boxShadow: isDragging ? "0 8px 30px rgba(0,0,0,0.18)" : undefined,
      cursor: isDragging ? "grabbing" : "grab",
    };

    return (
      <li
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        id={id}
        className={`card${isDragging ? " dragging" : ""}`}
        style={style}
      >
        <div className="card-content">
          <div className="task-wrap">
            <span className="task-text">{task}</span>
          </div>

          <div className="card-actions">
            <button
              className="removeItem small-btn"
              onClick={() => {
                if (listType === "todos") removeFrom(index, todos, setTodos);
                else removeFrom(index, done, setDone);
              }}
            >
              Supprimer
            </button>
          </div>
        </div>
      </li>
    );
  };

  const DroppableZone: React.FC<{ id: string; title?: string; children?: React.ReactNode }> = ({
    id,
    title,
    children,
  }) => {
    const { setNodeRef, isOver } = useDroppable({ id });
    return (
      <div ref={setNodeRef} id={id} className={`dropzone${isOver ? " dropzone--over" : ""}`}>
        {title && <div className="zone-title">{title}</div>}
        <ul className="zone-list">
          {children}
          {isOver && <li className="placeholder">(Dépose ici)</li>}
        </ul>
      </div>
    );
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <main className="container" style={{ alignItems: "flex-start" }}>
        <div className="left-col">
          <p style={{ margin: 0, fontWeight: 700 }}>EN COURS</p>
          <DroppableZone id="todos-zone" title="À faire">
            {todos.map((task, i) => {
              const id = idFor("t", i);
              return <DraggableTodo key={id} id={id} task={task} listType="todos" index={i} />;
            })}
          </DroppableZone>
        </div>

        <div className="main-col">
          <div className="login-box">
            <button onClick={() => setDark((d) => !d)} style={{ float: "right", padding: 8, borderRadius: 8 }}>
              {dark ? "Mode clair" : "Mode sombre"}
            </button>

            <h1>To Do List</h1>
            <h2 style={{ marginTop: 6 }}>Organise tes tâches</h2>

            <div style={{ marginTop: 12 }}>
              <input type="text" placeholder="Écris une nouvelle tâche" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
              <div className="addBtnWrapper" style={{ marginTop: 10 }}>
                <button id="addBtn" onClick={addTodo}>
                  Ajouter
                </button>
              </div>
            </div>

            <div className="hint" style={{ marginTop: 12 }}>
              Astuce : glisse une carte vers la colonne de droite pour marquer comme "Fini".
            </div>
          </div>
        </div>

        <div className="right-col">
          <p style={{ margin: 0, fontWeight: 700 }}>FINI</p>
          <DroppableZone id="done-zone" title="Terminé">
            {done.map((task, i) => {
              const id = idFor("d", i);
              return <DraggableTodo key={id} id={id} task={task} listType="done" index={i} />;
            })}
          </DroppableZone>
        </div>
      <div className="button">
        <Link to="/user" className="btn-link">
          to do list
        </Link>
      </div>
      </main>
    </DndContext>
  );
};

export default App;