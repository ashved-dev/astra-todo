import { describe, expect, it } from "vitest";
import { baselineTaskSummaries, countTasksByList } from "../../src/domain/tasks";

describe("countTasksByList", () => {
  it("counts baseline task summaries by navigation list", () => {
    expect(countTasksByList(baselineTaskSummaries)).toEqual({
      inbox: 1,
      today: 1,
      upcoming: 0
    });
  });

  it("returns zero counts when no tasks are provided", () => {
    expect(countTasksByList([])).toEqual({
      inbox: 0,
      today: 0,
      upcoming: 0
    });
  });
});
