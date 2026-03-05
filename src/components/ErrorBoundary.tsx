import { Component, type ReactNode, type ErrorInfo } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary — Componente proporcionado para el examen.
 *
 * Uso basico:
 *   <ErrorBoundary fallback={<p>Algo ha fallado</p>}>
 *     <ComponenteQuePuedeFallar />
 *   </ErrorBoundary>
 *
 * Si no pasas fallback, muestra un mensaje de error por defecto.
 * Incluye un boton "Reintentar" que resetea el error.
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="error-boundary">
          <h3>Algo ha salido mal</h3>
          <p>{this.state.error?.message || "Error desconocido"}</p>
          <button className="btn btn-primary" onClick={this.handleRetry}>
            Reintentar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
