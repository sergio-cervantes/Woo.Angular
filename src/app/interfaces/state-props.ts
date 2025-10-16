export interface StateProps {
  title?: string,
  message: string,
  state: 'info' | 'success' | 'warning' | 'error',
  styleClasses?: string
}
