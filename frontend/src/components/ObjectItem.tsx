import type { ProjectObject } from '../types/projectObject';
import { OBJECT_STATUS_LABELS } from '../types/projectObject';
import './ObjectItem.scss';

type ObjectItemProps = {
  item: ProjectObject;
  onOpen: (id: string) => void;
};

export function ObjectItem({ item, onOpen }: ObjectItemProps) {
  return (
    <li className="objectItem">
      <button
        className="objectItem__button"
        onClick={() => {
          onOpen(item.id);
        }}
      >
        <span className="objectItem__title">{item.title}</span>
        <span className="objectItem__status">{OBJECT_STATUS_LABELS[item.status] ?? item.status}</span>
      </button>
    </li>
  );
}
