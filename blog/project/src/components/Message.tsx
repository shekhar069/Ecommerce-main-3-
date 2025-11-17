import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface MessageProps {
  type: 'success' | 'error';
  message: string;
  onClose?: () => void;
}

export const Message = ({ type, message, onClose }: MessageProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  if (!visible) return null;

  return (
    <div className={`message message-${type}`}>
      <span>{message}</span>
      <button
        onClick={() => {
          setVisible(false);
          onClose?.();
        }}
        style={{ background: 'none', border: 'none', color: 'inherit' }}
      >
        <X size={18} />
      </button>
    </div>
  );
};
