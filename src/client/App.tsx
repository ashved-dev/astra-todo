import { useEffect, useState } from "react";

type HealthState = "loading" | "ok" | "error";

const tasks = [
  { title: "Plan Room3 task capture", meta: "Inbox · P2 · Today" },
  { title: "Define project board sections", meta: "Product · P3 · Tomorrow" },
  { title: "Wire Prisma models", meta: "Backend · P1 · Upcoming" }
];

const navItems = ["Inbox", "Today", "Upcoming", "Filters & Labels"];
const projects = ["Product", "Backend", "Design"];

export function App() {
  const [health, setHealth] = useState<HealthState>("loading");

  useEffect(() => {
    let active = true;

    fetch("/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Health check failed: ${response.status}`);
        }
        return response.json() as Promise<{ status: string }>;
      })
      .then((payload) => {
        if (active) {
          setHealth(payload.status === "ok" ? "ok" : "error");
        }
      })
      .catch(() => {
        if (active) {
          setHealth("error");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            T2
          </span>
          <span>Todoist2</span>
        </div>
        <button className="quick-add" type="button">
          + Add task
        </button>
        <nav>
          {navItems.map((item) => (
            <a className={item === "Inbox" ? "active" : undefined} href="/" key={item}>
              {item}
            </a>
          ))}
        </nav>
        <section className="sidebar-section" aria-labelledby="project-heading">
          <h2 id="project-heading">Projects</h2>
          {projects.map((project) => (
            <a href="/" key={project}>
              # {project}
            </a>
          ))}
        </section>
      </aside>

      <section className="workspace" aria-label="Inbox task list">
        <header className="topbar">
          <div>
            <p className="eyebrow">Inbox</p>
            <h1>Capture and organize work</h1>
          </div>
          <span className={`status status-${health}`} role="status">
            API {health}
          </span>
        </header>

        <form className="composer" aria-label="Quick add task">
          <input
            aria-label="Task title"
            placeholder='Try "Draft launch notes tomorrow #Product @writing p2"'
          />
          <button type="submit">Add</button>
        </form>

        <div className="content-grid">
          <section className="task-panel" aria-labelledby="today-heading">
            <div className="panel-header">
              <h2 id="today-heading">Today</h2>
              <span>{tasks.length} tasks</span>
            </div>
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task.title}>
                  <button className="complete-button" aria-label={`Complete ${task.title}`} />
                  <div>
                    <strong>{task.title}</strong>
                    <p>{task.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="board-preview" aria-labelledby="board-heading">
            <div className="panel-header">
              <h2 id="board-heading">Project board</h2>
              <span>Preview</span>
            </div>
            <div className="columns">
              {["Todo", "Doing", "Done"].map((column) => (
                <div className="column" key={column}>
                  <h3>{column}</h3>
                  <p>No synced tasks yet.</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
