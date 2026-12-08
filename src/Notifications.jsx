
import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function Notifications({ userId }) {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  useEffect(() => {
    if (!userId) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    let isMounted = true;

    const loadNotifications = async () => {
      setLoading(true);
      setError('');

      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('recipient_id', userId)
        .order('created_at', { ascending: false });

      if (!isMounted) return;

      if (error) {
        setError('Could not load notifications.');
        console.error(error);
      } else {
        setNotifications(data || []);
      }

      setLoading(false);
    };

    loadNotifications();

    const channel = supabase
      .channel(`notifications-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `recipient_id=eq.${userId}`,
        },
        (payload) => {
          if (!isMounted) return;

          if (payload.eventType === 'INSERT') {
            setNotifications((previous) => {
              if (previous.some((item) => item.id === payload.new.id)) {
                return previous;
              }

              return [payload.new, ...previous];
            });
          }

          if (payload.eventType === 'UPDATE') {
            setNotifications((previous) =>
              previous.map((item) =>
                item.id === payload.new.id ? payload.new : item
              )
            );
          }

          if (payload.eventType === 'DELETE') {
            setNotifications((previous) =>
              previous.filter((item) => item.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [userId]);

  const markAsRead = async (notificationId) => {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
      .eq('recipient_id', userId);

    if (error) {
      console.error('Could not mark notification as read:', error);
      return;
    }

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId
          ? { ...item, is_read: true }
          : item
      )
    );
  };

  const markAllAsRead = async () => {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('recipient_id', userId)
      .eq('is_read', false);

    if (error) {
      console.error('Could not mark all notifications as read:', error);
      return;
    }

    setNotifications((previous) =>
      previous.map((item) => ({ ...item, is_read: true }))
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  const styles = {
    wrapper: {
      position: 'relative',
      display: 'inline-block',
      zIndex: 1000,
    },
    bell: {
      position: 'relative',
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      border: '1px solid #ead5df',
      background: '#fff7fa',
      color: '#681b3b',
      fontSize: '21px',
      cursor: 'pointer',
    },
    badge: {
      position: 'absolute',
      top: '-5px',
      right: '-5px',
      minWidth: '19px',
      height: '19px',
      padding: '0 4px',
      borderRadius: '20px',
      background: '#a62958',
      color: 'white',
      fontSize: '11px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    panel: {
      position: 'absolute',
      top: '54px',
      right: '0',
      width: '340px',
      maxWidth: 'calc(100vw - 32px)',
      maxHeight: '430px',
      overflowY: 'auto',
      background: '#fff',
      border: '1px solid #ead5df',
      borderRadius: '14px',
      boxShadow: '0 12px 35px rgba(53, 13, 32, 0.15)',
      padding: '16px',
      color: '#350d20',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '14px',
    },
    notification: {
      padding: '13px',
      borderRadius: '10px',
      marginBottom: '9px',
      border: '1px solid #f0e2e9',
    },
    unread: {
      background: '#fff3f7',
      borderLeft: '3px solid #a62958',
    },
    read: {
      background: '#fff',
    },
    smallButton: {
      border: 'none',
      background: 'transparent',
      color: '#9a315b',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '600',
    },
  };

  if (!userId) return null;

  return (
    <div style={styles.wrapper}>
      <button
        type="button"
        style={styles.bell}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Notifications"
        title="Notifications"
      >
        🔔

        {unreadCount > 0 && (
          <span style={styles.badge}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div style={styles.panel}>
          <div style={styles.header}>
            <strong style={{ fontSize: '17px' }}>Notifications</strong>

            {unreadCount > 0 && (
              <button
                type="button"
                style={styles.smallButton}
                onClick={markAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          {loading ? (
            <p>Loading notifications...</p>
          ) : error ? (
            <p style={{ color: '#b42345' }}>{error}</p>
          ) : notifications.length === 0 ? (
            <p style={{ color: '#887783', fontSize: '14px' }}>
              No notifications yet.
            </p>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                style={{
                  ...styles.notification,
                  ...(notification.is_read ? styles.read : styles.unread),
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <strong style={{ fontSize: '14px' }}>
                    {notification.title}
                  </strong>

                  {!notification.is_read && (
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        minWidth: '8px',
                        borderRadius: '50%',
                        background: '#a62958',
                        marginTop: '5px',
                      }}
                    />
                  )}
                </div>

                {notification.message && (
                  <p
                    style={{
                      fontSize: '13px',
                      lineHeight: '1.5',
                      margin: '7px 0',
                      color: '#725b68',
                    }}
                  >
                    {notification.message}
                  </p>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '10px', color: '#a18e99' }}>
                    {formatDate(notification.created_at)}
                  </span>

                  {!notification.is_read && (
                    <button
                      type="button"
                      style={styles.smallButton}
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Notifications;
