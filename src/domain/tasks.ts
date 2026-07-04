export type TaskPriority = 1 | 2 | 3 | 4;

export type TaskListKey = "inbox" | "today" | "upcoming";

export type TaskSummary = {
  id: string;
  title: string;
  list: TaskListKey;
  project: string;
  priority: TaskPriority;
};

export const baselineTaskSummaries: TaskSummary[] = [
  {
    id: "baseline-plan",
    title: "Plan local-first task model",
    list: "today",
    project: "Room3",
    priority: 2
  },
  {
    id: "baseline-e2e",
    title: "Keep browser checks CI-safe",
    list: "inbox",
    project: "Quality",
    priority: 3
  }
];

export function countTasksByList(tasks: TaskSummary[]): Record<TaskListKey, number> {
  return tasks.reduce<Record<TaskListKey, number>>(
    (counts, task) => ({
      ...counts,
      [task.list]: counts[task.list] + 1
    }),
    {
      inbox: 0,
      today: 0,
      upcoming: 0
    }
  );
}
