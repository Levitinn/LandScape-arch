export type ProjectObject = {
  id: string;
  title: string;
  status: ObjectStatus;
  address?: string;
  projectNumber?: string;
  chiefArchitectName?: string;
  contacts?: ProjectContact[];
  contracts?: ProjectContract[];
  clientId?: string;
};

export type ObjectStatus = 'PLANNING' | 'IN_PROGRESS' | 'PAUSED' | 'DONE';

export const OBJECT_STATUS_LABELS: Record<ObjectStatus, string> = {
  PLANNING: 'На подписании',
  IN_PROGRESS: 'В работе',
  PAUSED: 'На стопе',
  DONE: 'Завершен',
};

export type ContractStageType = 'Концепция' | 'Эскизный проект' | 'Рабочая документация';
export type ContractStatus = 'SIGNED' | 'NOT_SIGNED' | 'PENDING_SIGNATURE';

export const CONTRACT_STATUS_LABELS: Record<ContractStatus, string> = {
  SIGNED: 'Подписан',
  NOT_SIGNED: 'Не подписан',
  PENDING_SIGNATURE: 'На подписании',
};

export type ProjectContact = {
  id: string;
  fullName: string;
  phone: string;
  position: string;
  telegram?: string;
  whatsapp?: string;
};

export type ContractStage = {
  id: string;
  type: ContractStageType;
  cost: number;
  startDate?: string;
  endDate?: string;
};

export type ProjectContract = {
  id: string;
  number: string;
  name: string;
  amount: number;
  status: ContractStatus;
  stages: ContractStage[];
};
