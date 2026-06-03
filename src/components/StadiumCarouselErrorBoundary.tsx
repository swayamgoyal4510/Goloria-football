import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class StadiumCarouselErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (import.meta.env.DEV) {
      console.error("[StadiumCarousel] SVG render error:", error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col gap-1.5">
          {/* Minimal text-only fallback — no SVG dependency */}
          {["Estádio do Maracanã", "Estadio Azteca", "Wembley Stadium", "Lusail Stadium"].map(
            (name) => (
              <div
                key={name}
                className="bg-[var(--card)] border border-border-subtle rounded-lg px-3 py-2 text-[12px] font-semibold text-foreground"
              >
                {name}
              </div>
            )
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
