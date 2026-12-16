import { Button } from '../Button/Button';
import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  error: Error | null;
  onRetry: () => unknown;
}

export function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className={styles.box}>
      <p>{error?.message ?? 'Something went wrong'}</p>
      <Button variant="secondary" onClick={() => onRetry()}>
        Try again
      </Button>
    </div>
  );
}
