export interface StateProps {
  state: 'none' | 'info' | 'success' | 'warning' | 'error';
  message?: string;
  styleClasses?: string;
}
