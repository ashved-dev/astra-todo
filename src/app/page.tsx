import { baselineTaskSummaries, countTasksByList } from "@/domain/tasks";

const listLabels = {
  inbox: "Inbox",
  today: "Today",
  upcoming: "Upcoming"
} as const;

export default function Home() {
  const counts = countTasksByList(baselineTaskSummaries);

  return (
    <main className="app-shell" aria-label="Todoist baseline">
      <aside className="sidebar">
        <div className="brand">Room3 Tasks</div>
        <nav className="nav-list" aria-label="Task navigation">
          {Object.entries(listLabels).map(([key, label]) => (
            <a className={key === "today" ? "nav-item active" : "nav-item"} href={`#${key}`} key={key}>
              <span>{label}</span>
              <span className="count">{counts[key as keyof typeof counts]}</span>
            </a>
          ))}
        </nav>
      </aside>

      <section className="content">
        <header className="toolbar">
          <div>
            <p className="eyebrow">Baseline scaffold</p>
            <h1>Today</h1>
          </div>
          <button type="button" disabled>
            Add task
          </button>
        </header>

        <div className="task-list" aria-label="Sample task list">
          {baselineTaskSummaries.map((task) => (
            <article className="task-row" key={task.id}>
              <span className="checkbox" aria-hidden="true" />
              <div className="task-copy">
                <h2>{task.title}</h2>
                <p>{task.project}</p>
              </div>
              <span className={`priority priority-${task.priority}`}>P{task.priority}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
