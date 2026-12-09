"use client";

import { Component, type ReactNode } from "react";

/**
 * Keeps the page usable if the browser cannot create a WebGL context at all
 * (e.g. hardware acceleration disabled): the hero text and navigation stay intact.
 */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("[villa] 3D scene could not start:", error instanceof Error ? error.message : error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
