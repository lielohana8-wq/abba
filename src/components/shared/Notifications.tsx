'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { Snackbar, Alert, type AlertColor, Slide, type SlideProps } from '@mui/material';

interface Notification {
  id: string;
  message: string;
  severity: AlertColor;
  duration?: number;
}

interface NotificationContextValue {
  notify: (message: string, severity?: AlertColor, duration?: number) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextValue>({
  notify: () => {},
  success: () => {},
  error: () => {},
  warning: () => {},
  info: () => {},
});

export function useNotification() {
  return useContext(NotificationContext);
}

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, severity: AlertColor = 'info', duration = 4000) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setNotifications((prev) => [...prev, { id, message, severity, duration }]);
    },
    []
  );

  const success = useCallback((msg: string) => notify(msg, 'success'), [notify]);
  const error = useCallback((msg: string) => notify(msg, 'error', 6000), [notify]);
  const warning = useCallback((msg: string) => notify(msg, 'warning', 5000), [notify]);
  const info = useCallback((msg: string) => notify(msg, 'info'), [notify]);

  const current = notifications[0];

  return (
    <NotificationContext.Provider value={{ notify, success, error, warning, info }}>
      {children}
      {current && (
        <Snackbar
          key={current.id}
          open
          autoHideDuration={current.duration}
          onClose={() => removeNotification(current.id)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          TransitionComponent={SlideTransition}
          sx={{ maxWidth: 480 }}
        >
          <Alert
            onClose={() => removeNotification(current.id)}
            severity={current.severity}
            variant="filled"
            sx={{
              width: '100%',
              borderRadius: 3,
              fontWeight: 500,
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            }}
          >
            {current.message}
          </Alert>
        </Snackbar>
      )}
    </NotificationContext.Provider>
  );
}
