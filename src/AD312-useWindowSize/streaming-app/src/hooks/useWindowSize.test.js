
import { renderHook, act } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import useWindowSize from "./useWindowSize";

describe("useWindowSize", () => {

  test("returns initial window size", () => {
    window.innerWidth = 1200;
    window.innerHeight = 800;

    const { result } = renderHook(() => useWindowSize());

    expect(result.current.width).toBe(1200);
    expect(result.current.height).toBe(800);
  });

  test("updates on window resize", () => {
    const { result } = renderHook(() => useWindowSize());

    act(() => {
      window.innerWidth = 600;
      window.innerHeight = 400;
      window.dispatchEvent(new Event("resize"));
    });

    expect(result.current.width).toBe(600);
    expect(result.current.height).toBe(400);
  });

  test("handles multiple resize events", () => {
    const { result } = renderHook(() => useWindowSize());

    act(() => {
      window.innerWidth = 500;
      window.dispatchEvent(new Event("resize"));

      window.innerWidth = 900;
      window.dispatchEvent(new Event("resize"));
    });

    expect(result.current.width).toBe(900);
  });

  test("handles zero window size", () => {
    const { result } = renderHook(() => useWindowSize());

    act(() => {
      window.innerWidth = 0;
      window.innerHeight = 0;
      window.dispatchEvent(new Event("resize"));
    });

    expect(result.current.width).toBe(0);
    expect(result.current.height).toBe(0);
  });

  test("handles extremely large screen size", () => {
    const { result } = renderHook(() => useWindowSize());

    act(() => {
      window.innerWidth = 10000;
      window.innerHeight = 8000;
      window.dispatchEvent(new Event("resize"));
    });

    expect(result.current.width).toBe(10000);
    expect(result.current.height).toBe(8000);
  });

  test("handles rapid resize events", () => {
    const { result } = renderHook(() => useWindowSize());

    act(() => {
      for (let i = 0; i < 10; i++) {
        window.innerWidth = 300 + i;
        window.innerHeight = 400 + i;
        window.dispatchEvent(new Event("resize"));
      }
    });

    expect(result.current.width).toBe(309);
    expect(result.current.height).toBe(409);
  });

});

