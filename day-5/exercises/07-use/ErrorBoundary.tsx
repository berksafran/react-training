import { Component, type ReactNode } from 'react';

type ErrorBoundaryProps = { fallback: ReactNode; children: ReactNode };

/**
 * Altındaki bir bileşen hata fırlatırsa children yerine fallback'i gösterir. React'te hata sınırı hâlâ
 * yalnızca sınıf bileşeniyle yazılabiliyor; hazır veriyoruz. Bu dosyayı değiştirmenize gerek yok.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
