import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, useMock } from '../../api/client';
import { Button } from '../Button/Button';
import styles from './ProfileMenu.module.css';

export function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const simulation = useMutation({
    mutationFn: api.simulation,
    onSuccess: () => queryClient.invalidateQueries(),
  });

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button className={styles.avatar} aria-label="Account menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        U
      </button>

      {open && (
        <div className={styles.menu}>
          {useMock ? (
            <p className={styles.note}>Demo data is on</p>
          ) : (
            <>
              <Button variant="ghost" fullWidth loading={simulation.isPending} onClick={() => simulation.mutate('start')}>
                Start simulation
              </Button>
              <Button variant="ghost" fullWidth disabled={simulation.isPending} onClick={() => simulation.mutate('stop')}>
                Stop simulation
              </Button>
              <p className={styles.note} role="status">
                {simulation.error?.message ?? (simulation.data as { message?: string } | undefined)?.message}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
