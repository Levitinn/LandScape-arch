import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ObjectDetailsForm } from './components/ObjectDetailsForm';
import { ObjectsList } from './components/ObjectsList';
import { OBJECT_STATUS_LABELS } from './types/projectObject';
import type {
  ContractStatus,
  ContractStage,
  ObjectStatus,
  ProjectContact,
  ProjectContract,
  ProjectObject,
} from './types/projectObject';

const apiBaseUrl =
  (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';
const api = axios.create({ baseURL: apiBaseUrl });
const OBJECT_STATUSES: ObjectStatus[] = ['PLANNING', 'IN_PROGRESS', 'PAUSED', 'DONE'];
const CONTRACT_STATUSES: ContractStatus[] = ['SIGNED', 'NOT_SIGNED', 'PENDING_SIGNATURE'];
const LEGACY_STATUS_MAP: Record<string, ObjectStatus> = {
  'На подписании': 'PLANNING',
  'В работе': 'IN_PROGRESS',
  'На стопе': 'PAUSED',
  Завершен: 'DONE',
};
const LEGACY_CONTRACT_STATUS_MAP: Record<string, ContractStatus> = {
  Подписан: 'SIGNED',
  'Не подписан': 'NOT_SIGNED',
  'На подписании': 'PENDING_SIGNATURE',
};

function isObjectStatus(value: string): value is ObjectStatus {
  return OBJECT_STATUSES.includes(value as ObjectStatus);
}

function isContractStatus(value: string): value is ContractStatus {
  return CONTRACT_STATUSES.includes(value as ContractStatus);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function getStringOrEmpty(value: unknown): string {
  return getString(value) ?? '';
}

function toPhoneE164Ru(value: string): string {
  const digits = value.replace(/\D/g, '');
  const normalized = digits.startsWith('8') ? `7${digits.slice(1)}` : digits;
  if (normalized.length === 10) {
    return `+7${normalized}`;
  }
  if (normalized.startsWith('7') && normalized.length === 11) {
    return `+${normalized}`;
  }
  return `+${normalized}`;
}

function formatRuPhoneInput(value: string): string {
  const e164 = toPhoneE164Ru(value);
  const digits = e164.replace(/\D/g, '').slice(0, 11);
  const p1 = digits.slice(1, 4);
  const p2 = digits.slice(4, 7);
  const p3 = digits.slice(7, 9);
  const p4 = digits.slice(9, 11);
  let result = '+7';
  if (p1) result += ` (${p1}`;
  if (p1.length === 3) result += ')';
  if (p2) result += ` ${p2}`;
  if (p3) result += `-${p3}`;
  if (p4) result += `-${p4}`;
  return result;
}

function isValidRuPhoneE164(value: string): boolean {
  return /^\+7\d{10}$/.test(value);
}

function normalizeContact(value: unknown): ProjectContact | null {
  if (!isRecord(value)) return null;
  return {
    id: getStringOrEmpty(value.id),
    fullName: getStringOrEmpty(value.fullName),
    phone: formatRuPhoneInput(getStringOrEmpty(value.phone)),
    position: getStringOrEmpty(value.position),
    telegram: getString(value.telegram),
    whatsapp: getString(value.whatsapp),
  };
}

function normalizeContract(value: unknown): ProjectContract | null {
  if (!isRecord(value)) return null;
  const stages: ContractStage[] = Array.isArray(value.stages)
    ? value.stages
        .filter((stage): stage is Record<string, unknown> => isRecord(stage))
        .map((stage) => ({
          id: getStringOrEmpty(stage.id),
          type: getStringOrEmpty(stage.type) as ContractStage['type'],
          cost: typeof stage.cost === 'number' ? stage.cost : 0,
          startDate: getString(stage.startDate),
          endDate: getString(stage.endDate),
        }))
    : [];

  const rawStatus = getStringOrEmpty(value.status);
  const normalizedStatus: ContractStatus = isContractStatus(rawStatus)
    ? rawStatus
    : LEGACY_CONTRACT_STATUS_MAP[rawStatus] ?? 'PENDING_SIGNATURE';

  return {
    id: getStringOrEmpty(value.id),
    number: getStringOrEmpty(value.number),
    name: getStringOrEmpty(value.name),
    amount: typeof value.amount === 'number' ? value.amount : 0,
    status: normalizedStatus,
    stages,
  };
}

function normalizeObject(data: unknown): ProjectObject {
  const source: Record<string, unknown> = isRecord(data) ? data : {};
  const rawStatus = typeof source.status === 'string' ? source.status : '';
  const status: ObjectStatus = isObjectStatus(rawStatus)
    ? rawStatus
    : LEGACY_STATUS_MAP[rawStatus] ?? 'PLANNING';
  const contacts = (Array.isArray(source.contacts) ? source.contacts : [])
    .map((contact) => normalizeContact(contact))
    .filter((contact): contact is ProjectContact => contact !== null);
  const contracts = (Array.isArray(source.contracts) ? source.contracts : [])
    .map((contract) => normalizeContract(contract))
    .filter((contract): contract is ProjectContract => contract !== null);

  return {
    id: getStringOrEmpty(source.id),
    title: getStringOrEmpty(source.title),
    status,
    address: getString(source.address),
    clientId: getString(source.clientId),
    projectNumber: getStringOrEmpty(source.projectNumber),
    chiefArchitectName: getStringOrEmpty(source.chiefArchitectName),
    contacts,
    contracts,
  };
}

function prepareObjectForSave(object: ProjectObject): ProjectObject {
  return {
    ...object,
    contacts: (object.contacts ?? []).map((contact) => ({
      ...contact,
      phone: toPhoneE164Ru(contact.phone),
    })),
  };
}

function validateContactsForSave(object: ProjectObject): string | null {
  for (const [index, contact] of (object.contacts ?? []).entries()) {
    if (!isValidRuPhoneE164(contact.phone)) {
      return `Контакт #${index + 1}: телефон должен быть в формате +7XXXXXXXXXX`;
    }
  }

  return null;
}

function validateContractsForSave(object: ProjectObject): string | null {
  for (const [contractIndex, contract] of (object.contracts ?? []).entries()) {
    if (!isContractStatus(contract.status)) {
      return `Договор #${contractIndex + 1}: некорректный статус`;
    }
    if (!Number.isFinite(contract.amount)) {
      return `Договор #${contractIndex + 1}: сумма должна быть числом`;
    }
    for (const [stageIndex, stage] of contract.stages.entries()) {
      if (!Number.isFinite(stage.cost)) {
        return `Договор #${contractIndex + 1}, стадия #${stageIndex + 1}: стоимость должна быть числом`;
      }
    }
  }

  return null;
}

function ObjectsPage() {
  const qc = useQueryClient();
  const [objectForm, setObjectForm] = useState({ title: '' });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const navigate = useNavigate();

  const objectsQuery = useQuery<ProjectObject[]>({
    queryKey: ['objects'],
    queryFn: async () => (await api.get<ProjectObject[]>('/project-objects')).data,
  });

  const createObject = useMutation({
    mutationFn: async () => api.post('/project-objects', { title: objectForm.title }),
    onSuccess: async () => {
      setObjectForm({ title: '' });
      setIsCreateModalOpen(false);
      await qc.invalidateQueries({ queryKey: ['objects'] });
    },
  });

  return (
    <main className="container">
      <div className="pageHeader">
        <div>
          <h1>Объекты</h1>
        </div>
        <button className="headerButton" onClick={() => setIsCreateModalOpen(true)}>
          Добавить объект
        </button>
      </div>

      <section className="card">
        <h2>Список объектов</h2>
        <ObjectsList
          objects={objectsQuery.data ?? []}
          onOpen={(id) => {
            void navigate(`/objects/${id}`);
          }}
        />
      </section>

      {isCreateModalOpen && (
        <div className="modalOverlay" onClick={() => setIsCreateModalOpen(false)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <h3>Новый объект</h3>
            <input
              placeholder="Название объекта"
              value={objectForm.title}
              onChange={(e) => setObjectForm({ title: e.target.value })}
            />
            <div className="modalActions">
              <button onClick={() => setIsCreateModalOpen(false)}>Отмена</button>
              <button onClick={() => createObject.mutate()} disabled={!objectForm.title.trim()}>
                Создать
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ObjectDetailsPage() {
  const qc = useQueryClient();
  const { objectId } = useParams<{ objectId: string }>();
  const [editableObject, setEditableObject] = useState<ProjectObject | null>(null);
  const canEdit = true;

  const objectQuery = useQuery<ProjectObject>({
    queryKey: ['object', objectId],
    queryFn: async () => {
      if (!objectId) throw new Error('Object id is required');
      return normalizeObject((await api.get<ProjectObject>(`/project-objects/${objectId}`)).data);
    },
    enabled: Boolean(objectId),
  });

  useEffect(() => {
    if (objectQuery.data) {
      setEditableObject(objectQuery.data);
    }
  }, [objectQuery.data]);

  const updateBasic = useMutation({
    mutationFn: async (payload: Pick<ProjectObject, 'title' | 'address' | 'projectNumber' | 'chiefArchitectName' | 'status'>) => {
      if (!objectId) throw new Error('Object id is required');
      return api.patch(`/project-objects/${objectId}/basic`, payload);
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['object', objectId] });
      await qc.invalidateQueries({ queryKey: ['objects'] });
    },
  });

  const updateContacts = useMutation({
    mutationFn: async (payload: { contacts: ProjectContact[] }) => {
      if (!objectId) throw new Error('Object id is required');
      return api.patch(`/project-objects/${objectId}/contacts`, payload);
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['object', objectId] });
      await qc.invalidateQueries({ queryKey: ['objects'] });
    },
  });

  const updateContracts = useMutation({
    mutationFn: async (payload: { contracts: ProjectContract[] }) => {
      if (!objectId) throw new Error('Object id is required');
      return api.patch(`/project-objects/${objectId}/contracts`, payload);
    },
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['object', objectId] });
      await qc.invalidateQueries({ queryKey: ['objects'] });
    },
  });

  if (!objectId) return <Navigate to="/" replace />;

  return (
    <main className="container">
      <div className="pageHeader">
        <div>
          <h1>Объект</h1>
          <p>Основная информация по выбранному объекту.</p>
        </div>
        <Link to="/" className="headerButton linkButton">
          Назад к списку
        </Link>
      </div>

      <section className="card">
        {!editableObject ? (
          <p>Загрузка...</p>
        ) : (
          <>
            <h2>{editableObject.title}</h2>
            <p>Статус: {OBJECT_STATUS_LABELS[editableObject.status]}</p>
            <a
              href={`${apiBaseUrl}/project-objects/${editableObject.id}/report/csv`}
              target="_blank"
              rel="noreferrer"
            >
              Скачать CSV-отчет
            </a>
          </>
        )}
      </section>

      {editableObject && (
        <ObjectDetailsForm
          value={editableObject}
          canEdit={canEdit}
          isBasicSaving={updateBasic.isPending}
          isContactsSaving={updateContacts.isPending}
          isContractsSaving={updateContracts.isPending}
          onChange={setEditableObject}
          onSaveBasic={() => {
            updateBasic.mutate({
              title: editableObject.title,
              address: editableObject.address,
              projectNumber: editableObject.projectNumber,
              chiefArchitectName: editableObject.chiefArchitectName,
              status: editableObject.status,
            });
          }}
          onSaveContacts={() => {
            const payload = prepareObjectForSave(editableObject);
            const validationError = validateContactsForSave(payload);
            if (validationError) {
              window.alert(validationError);
              return;
            }
            updateContacts.mutate({ contacts: payload.contacts ?? [] });
          }}
          onSaveContracts={() => {
            const payload = prepareObjectForSave(editableObject);
            const validationError = validateContractsForSave(payload);
            if (validationError) {
              window.alert(validationError);
              return;
            }
            updateContracts.mutate({ contracts: payload.contracts ?? [] });
          }}
        />
      )}
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ObjectsPage />} />
        <Route path="/objects/:objectId" element={<ObjectDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
