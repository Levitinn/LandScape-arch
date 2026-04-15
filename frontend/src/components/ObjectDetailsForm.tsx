import type {
  ContractStatus,
  ContractStage,
  ContractStageType,
  ObjectStatus,
  ProjectContact,
  ProjectContract,
  ProjectObject,
} from '../types/projectObject';
import { CONTRACT_STATUS_LABELS, OBJECT_STATUS_LABELS } from '../types/projectObject';
import './ObjectDetailsForm.scss';

type ObjectDetailsFormProps = {
  value: ProjectObject;
  canEdit: boolean;
  isBasicSaving: boolean;
  isContactsSaving: boolean;
  isContractsSaving: boolean;
  onChange: (next: ProjectObject) => void;
  onSaveBasic: () => void;
  onSaveContacts: () => void;
  onSaveContracts: () => void;
};

const STATUS_OPTIONS: ObjectStatus[] = ['PLANNING', 'IN_PROGRESS', 'PAUSED', 'DONE'];
const STAGE_OPTIONS: ContractStageType[] = ['Концепция', 'Эскизный проект', 'Рабочая документация'];
const CONTRACT_STATUS_OPTIONS: ContractStatus[] = ['SIGNED', 'NOT_SIGNED', 'PENDING_SIGNATURE'];

function createContact(): ProjectContact {
  return {
    id: crypto.randomUUID(),
    fullName: '',
    phone: '',
    position: '',
    telegram: '',
    whatsapp: '',
  };
}

function createStage(): ContractStage {
  return {
    id: crypto.randomUUID(),
    type: 'Концепция',
    cost: 0,
    startDate: '',
    endDate: '',
  };
}

function createContract(): ProjectContract {
  return {
    id: crypto.randomUUID(),
    number: '',
    name: '',
    amount: 0,
    status: 'PENDING_SIGNATURE',
    stages: [createStage()],
  };
}

function toNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatRuPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const normalized = digits.startsWith('8') ? `7${digits.slice(1)}` : digits;
  const payload = normalized.startsWith('7') ? normalized : `7${normalized}`;
  const trimmed = payload.slice(0, 11);
  const p1 = trimmed.slice(1, 4);
  const p2 = trimmed.slice(4, 7);
  const p3 = trimmed.slice(7, 9);
  const p4 = trimmed.slice(9, 11);

  let result = '+7';
  if (p1) result += ` (${p1}`;
  if (p1.length === 3) result += ')';
  if (p2) result += ` ${p2}`;
  if (p3) result += `-${p3}`;
  if (p4) result += `-${p4}`;
  return result;
}

export function ObjectDetailsForm({
  value,
  canEdit,
  isBasicSaving,
  isContactsSaving,
  isContractsSaving,
  onChange,
  onSaveBasic,
  onSaveContacts,
  onSaveContracts,
}: ObjectDetailsFormProps) {
  const contacts = value.contacts ?? [];
  const contracts = value.contracts ?? [];

  return (
    <div className="objectDetailsForm">
      <section className="card">
        <h2>Основные поля</h2>
        <label>
          Название объекта
          <input
            value={value.title}
            onChange={(e) => onChange({ ...value, title: e.target.value })}
            disabled={!canEdit}
          />
        </label>
        <label>
          Статус
          <select
            value={value.status}
            onChange={(e) => onChange({ ...value, status: e.target.value as ObjectStatus })}
            disabled={!canEdit}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {OBJECT_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Адрес
          <input
            value={value.address ?? ''}
            onChange={(e) => onChange({ ...value, address: e.target.value })}
            disabled={!canEdit}
          />
        </label>
        <label>
          Номер проекта
          <input
            value={value.projectNumber ?? ''}
            onChange={(e) => onChange({ ...value, projectNumber: e.target.value })}
            disabled={!canEdit}
          />
        </label>
        <label>
          ГАП (ФИО)
          <input
            value={value.chiefArchitectName ?? ''}
            onChange={(e) => onChange({ ...value, chiefArchitectName: e.target.value })}
            disabled={!canEdit}
          />
        </label>
        {canEdit && (
          <button type="button" onClick={onSaveBasic} disabled={isBasicSaving || !value.title.trim()}>
            {isBasicSaving ? 'Сохранение...' : 'Сохранить основные поля'}
          </button>
        )}
      </section>

      <section className="card">
        <div className="objectDetailsForm__header">
          <h2>Контакты</h2>
          {canEdit && (
            <button
              type="button"
              onClick={() => onChange({ ...value, contacts: [...contacts, createContact()] })}
            >
              Добавить контакт
            </button>
          )}
        </div>
        {contacts.length === 0 ? (
          <p className="objectDetailsForm__empty">Контакты пока не добавлены.</p>
        ) : (
          contacts.map((contact, index) => (
            <div key={contact.id} className="objectDetailsForm__itemCard">
              <div className="objectDetailsForm__header">
                <h3>Контакт #{index + 1}</h3>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        contacts: contacts.filter((item) => item.id !== contact.id),
                      })
                    }
                  >
                    Удалить
                  </button>
                )}
              </div>
              <label>
                ФИО
                <input
                  value={contact.fullName}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contacts: contacts.map((item) =>
                        item.id === contact.id ? { ...item, fullName: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                Телефон
                <input
                  value={contact.phone}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contacts: contacts.map((item) =>
                        item.id === contact.id
                          ? { ...item, phone: formatRuPhoneInput(e.target.value) }
                          : item,
                      ),
                    })
                  }
                  placeholder="+7 (900) 000-00-00"
                  disabled={!canEdit}
                />
              </label>
              <label>
                Должность
                <input
                  value={contact.position}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contacts: contacts.map((item) =>
                        item.id === contact.id ? { ...item, position: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                Telegram
                <input
                  value={contact.telegram ?? ''}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contacts: contacts.map((item) =>
                        item.id === contact.id ? { ...item, telegram: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                WhatsApp
                <input
                  value={contact.whatsapp ?? ''}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contacts: contacts.map((item) =>
                        item.id === contact.id ? { ...item, whatsapp: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
            </div>
          ))
        )}
        {canEdit && (
          <button type="button" onClick={onSaveContacts} disabled={isContactsSaving}>
            {isContactsSaving ? 'Сохранение...' : 'Сохранить контакты'}
          </button>
        )}
      </section>

      <section className="card">
        <div className="objectDetailsForm__header">
          <h2>Договоры</h2>
          {canEdit && (
            <button
              type="button"
              onClick={() => onChange({ ...value, contracts: [...contracts, createContract()] })}
            >
              Добавить договор
            </button>
          )}
        </div>
        {contracts.length === 0 ? (
          <p className="objectDetailsForm__empty">Договоры пока не добавлены.</p>
        ) : (
          contracts.map((contract, contractIndex) => (
            <div key={contract.id} className="objectDetailsForm__itemCard">
              <div className="objectDetailsForm__header">
                <h3>Договор #{contractIndex + 1}</h3>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        contracts: contracts.filter((item) => item.id !== contract.id),
                      })
                    }
                  >
                    Удалить
                  </button>
                )}
              </div>
              <label>
                Номер
                <input
                  value={contract.number}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contracts: contracts.map((item) =>
                        item.id === contract.id ? { ...item, number: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                Имя
                <input
                  value={contract.name}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contracts: contracts.map((item) =>
                        item.id === contract.id ? { ...item, name: e.target.value } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                Сумма
                <input
                  type="number"
                  value={contract.amount}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contracts: contracts.map((item) =>
                        item.id === contract.id ? { ...item, amount: toNumber(e.target.value) } : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                />
              </label>
              <label>
                Статус
                <select
                  value={contract.status}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      contracts: contracts.map((item) =>
                        item.id === contract.id
                          ? { ...item, status: e.target.value as ContractStatus }
                          : item,
                      ),
                    })
                  }
                  disabled={!canEdit}
                >
                  {CONTRACT_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {CONTRACT_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </label>

              <div className="objectDetailsForm__header objectDetailsForm__subHeader">
                <h4>Стадии</h4>
                {canEdit && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...value,
                        contracts: contracts.map((item) =>
                          item.id === contract.id
                            ? { ...item, stages: [...item.stages, createStage()] }
                            : item,
                        ),
                      })
                    }
                  >
                    Добавить стадию
                  </button>
                )}
              </div>
              {contract.stages.length === 0 ? (
                <p className="objectDetailsForm__empty">Нет стадий.</p>
              ) : (
                contract.stages.map((stage, stageIndex) => (
                  <div key={stage.id} className="objectDetailsForm__stageCard">
                    <div className="objectDetailsForm__header objectDetailsForm__subHeader">
                      <h4>Стадия #{stageIndex + 1}</h4>
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...value,
                              contracts: contracts.map((item) =>
                                item.id === contract.id
                                  ? {
                                      ...item,
                                      stages: item.stages.filter((s) => s.id !== stage.id),
                                    }
                                  : item,
                              ),
                            })
                          }
                        >
                          Удалить
                        </button>
                      )}
                    </div>
                    <label>
                      Тип стадии
                      <select
                        value={stage.type}
                        onChange={(e) =>
                          onChange({
                            ...value,
                            contracts: contracts.map((item) =>
                              item.id === contract.id
                                ? {
                                    ...item,
                                    stages: item.stages.map((s) =>
                                      s.id === stage.id
                                        ? { ...s, type: e.target.value as ContractStageType }
                                        : s,
                                    ),
                                  }
                                : item,
                            ),
                          })
                        }
                        disabled={!canEdit}
                      >
                        {STAGE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Стоимость стадии
                      <input
                        type="number"
                        value={stage.cost}
                        onChange={(e) =>
                          onChange({
                            ...value,
                            contracts: contracts.map((item) =>
                              item.id === contract.id
                                ? {
                                    ...item,
                                    stages: item.stages.map((s) =>
                                      s.id === stage.id ? { ...s, cost: toNumber(e.target.value) } : s,
                                    ),
                                  }
                                : item,
                            ),
                          })
                        }
                        disabled={!canEdit}
                      />
                    </label>
                    <label>
                      Дата начала
                      <input
                        type="date"
                        value={stage.startDate ?? ''}
                        onChange={(e) =>
                          onChange({
                            ...value,
                            contracts: contracts.map((item) =>
                              item.id === contract.id
                                ? {
                                    ...item,
                                    stages: item.stages.map((s) =>
                                      s.id === stage.id ? { ...s, startDate: e.target.value } : s,
                                    ),
                                  }
                                : item,
                            ),
                          })
                        }
                        disabled={!canEdit}
                      />
                    </label>
                    <label>
                      Дата завершения
                      <input
                        type="date"
                        value={stage.endDate ?? ''}
                        onChange={(e) =>
                          onChange({
                            ...value,
                            contracts: contracts.map((item) =>
                              item.id === contract.id
                                ? {
                                    ...item,
                                    stages: item.stages.map((s) =>
                                      s.id === stage.id ? { ...s, endDate: e.target.value } : s,
                                    ),
                                  }
                                : item,
                            ),
                          })
                        }
                        disabled={!canEdit}
                      />
                    </label>
                  </div>
                ))
              )}
            </div>
          ))
        )}
        {canEdit && (
          <button type="button" onClick={onSaveContracts} disabled={isContractsSaving}>
            {isContractsSaving ? 'Сохранение...' : 'Сохранить договоры'}
          </button>
        )}
      </section>
    </div>
  );
}
