import { describe, expect, it } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderLesson } from "./renderLesson";
import { getCourse, getLesson, flattenLessons } from "@/content/registry";

describe("game-development course", () => {
  it("is registered as available with all 10 lessons", () => {
    const course = getCourse("game-development");
    expect(course).toBeTruthy();
    expect(course?.status).toBe("available");
    expect(flattenLessons(course!).length).toBe(10);
  });

  it("renders the opening lesson with its epigraph and GameLoopStepper", async () => {
    await renderLesson(getLesson("game-development", "the-game-loop-and-unity-model")!.lesson);
    expect(screen.getByRole("heading", { level: 1, name: /The Game Loop and Unity/i })).toBeTruthy();
    expect(screen.getByText(/Sid Meier/i)).toBeTruthy();
    const nextBtn = screen.getByRole("button", { name: /Next step/i });
    fireEvent.click(nextBtn);
    expect(screen.getByText(/RabbitMovement checks isGrounded/i)).toBeTruthy();
  });

  it("renders the AnimatorControllerLab interactively", async () => {
    await renderLesson(getLesson("game-development", "animator-audio-and-camera")!.lesson);
    const runBtn = screen.getByRole("button", { name: /Start Running/i });
    fireEvent.click(runBtn);
    expect(screen.getByText(/animator\.SetBool\("IsRunning", true\);/)).toBeTruthy();
  });

  it("renders the ScriptTraceExplorer interactively", async () => {
    await renderLesson(getLesson("game-development", "reading-and-debugging-scripts")!.lesson);
    const coinTab = screen.getByRole("button", { name: "Coin.cs" });
    fireEvent.click(coinTab);
    expect(screen.getByText(/Attached to each Coin GameObject/i)).toBeTruthy();
  });
});
