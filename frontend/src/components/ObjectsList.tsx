import type { ProjectObject } from '../types/projectObject';
import { ObjectItem } from './ObjectItem';
import './ObjectsList.scss';

type ObjectsListProps = {
  objects: ProjectObject[];
  onOpen: (id: string) => void;
};

export function ObjectsList({ objects, onOpen }: ObjectsListProps) {
  return (
    <ul className="objectsList">
      {objects.map((item) => (
        <ObjectItem key={item.id} item={item} onOpen={onOpen} />
      ))}
    </ul>
  );
}
