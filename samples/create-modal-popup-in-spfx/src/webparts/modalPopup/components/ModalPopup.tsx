import * as React from 'react';
import {
  DefaultButton, PrimaryButton, ActionButton, Dialog, DialogType, DialogFooter, Panel, PanelType, TextField
} from '@fluentui/react';
import { Dialog as SPDialog } from '@microsoft/sp-dialog';
import styles from './ModalPopup.module.scss';
import type { IModalPopupProps } from './IModalPopupProps';
import { IEmployee, EMPLOYEES } from './IEmployee';
import EmployeeModal from './EmployeeModal';
import NoteDialog from './NoteDialog';

const ModalPopup: React.FC<IModalPopupProps> = () => {
  const [employees, setEmployees] = React.useState<IEmployee[]>(EMPLOYEES);
  const [viewing, setViewing] = React.useState<IEmployee | undefined>(undefined);
  const [removing, setRemoving] = React.useState<IEmployee | undefined>(undefined);
  const [editing, setEditing] = React.useState<IEmployee | undefined>(undefined);

  const confirmRemove = (): void => {
    setEmployees(employees.filter(e => e.id !== removing?.id));
    setRemoving(undefined);
  };

  const saveEdit = (): void => {
    setEmployees(employees.map(e => (e.id === editing?.id ? editing : e)));
    setEditing(undefined);
  };

  const addNote = async (employee: IEmployee): Promise<void> => {
    const dialog = new NoteDialog(employee.name);
    await dialog.show();
    if (dialog.note) {
      await SPDialog.alert(`Note saved for ${employee.name}: "${dialog.note}"`);
    }
  };

  return (
    <section className={styles.modalPopup}>
      <h2>Team Directory</h2>
      <table className={styles.grid}>
        <thead>
          <tr><th>Name</th><th>Job title</th><th>Office</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.jobTitle}</td>
              <td>{e.office}</td>
              <td>
                <ActionButton iconProps={{ iconName: 'ContactCard' }} text="View" onClick={() => setViewing(e)} />
                <ActionButton iconProps={{ iconName: 'Edit' }} text="Edit" onClick={() => setEditing({ ...e })} />
                <ActionButton iconProps={{ iconName: 'QuickNote' }} text="Note" onClick={() => { addNote(e).catch(console.error); }} />
                <ActionButton iconProps={{ iconName: 'Delete' }} text="Remove" onClick={() => setRemoving(e)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <EmployeeModal employee={viewing} onDismiss={() => setViewing(undefined)} />

      <Dialog
        hidden={!removing}
        onDismiss={() => setRemoving(undefined)}
        dialogContentProps={{
          type: DialogType.normal,
          title: 'Remove team member?',
          subText: `${removing?.name} will be removed from this directory view. You can't undo this.`
        }}
        modalProps={{ isBlocking: true }}
      >
        <DialogFooter>
          <PrimaryButton text="Remove" onClick={confirmRemove} />
          <DefaultButton text="Cancel" onClick={() => setRemoving(undefined)} />
        </DialogFooter>
      </Dialog>

      <Panel
        isOpen={!!editing}
        type={PanelType.medium}
        headerText={`Edit ${editing?.name || ''}`}
        onDismiss={() => setEditing(undefined)}
        closeButtonAriaLabel="Close"
        isFooterAtBottom={true}
        onRenderFooterContent={() => (
          <div style={{ display: 'flex', gap: 8 }}>
            <PrimaryButton text="Save" onClick={saveEdit} />
            <DefaultButton text="Cancel" onClick={() => setEditing(undefined)} />
          </div>
        )}
      >
        <TextField label="Job title" value={editing?.jobTitle}
          onChange={(_ev, v) => editing && setEditing({ ...editing, jobTitle: v || '' })} />
        <TextField label="Office" value={editing?.office}
          onChange={(_ev, v) => editing && setEditing({ ...editing, office: v || '' })} />
      </Panel>
    </section>
  );
};

export default ModalPopup;
