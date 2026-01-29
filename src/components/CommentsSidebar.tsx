import type { CommentItem } from '../types/comments';

type Props = {
  comments: CommentItem[];
};

export default function CommentsSidebar({ comments }: Props) {
  return (
    <div className="comments">
      <h3 className="comments__title">Comments</h3>

      {comments.length === 0 ? (
        <p className="comments__empty">No comments yet.</p>
      ) : (
        <ul className="comments__list">
          {comments.map((c) => (
            <li key={c.id} className="comments__item">
              <p className="comments__text">{c.text}</p>
              <time className="comments__date" dateTime={c.createdAt}>
                {new Date(c.createdAt).toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
