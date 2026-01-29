import { useEffect, useRef, useState } from 'react';

type Props = {
  onClose: () => void;
  onSave: (text: string) => void;
};

export default function ReviewModal({ onClose, onSave }: Props) {
  const [text, setText] = useState('');
  const [hasError, setHasError] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSave = () => {
    if (text.trim().length === 0) {
      setHasError(true);
      return;
    }

    onSave(text);
    setHasError(false);
  };

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Review">
      <div className="modal__backdrop" onClick={onClose} />

      <div className="modal__content">
        <h3 className="modal__title">Add a comment</h3>

        <textarea
          ref={textareaRef}
          className={`modal__textarea ${hasError ? 'modal__textarea--error' : ''}`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (hasError) setHasError(false);
          }}
          placeholder="Write your feedback..."
          rows={6}
        />

        <div className="modal__actions">
          <div className="modal__actions-left">
            {hasError && (
              <span className="modal__error">Please enter a comment before saving.</span>
            )}
          </div>

          <div className="modal__actions-right">
            <button type="button" className="modal__btn modal__btn--secondary" onClick={onClose}>
              Cancel
            </button>

            <button type="button" className="modal__btn modal__btn--primary" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
