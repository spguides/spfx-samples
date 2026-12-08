import * as React from 'react';
import { Modal, ContextualMenu, IconButton, PrimaryButton, mergeStyleSets, FontWeights } from '@fluentui/react';
import { IEmployee } from './IEmployee';

export interface IEmployeeModalProps {
  employee: IEmployee | undefined;
  onDismiss: () => void;
}

const css = mergeStyleSets({
  container: { width: 480, maxWidth: '90vw' },
  header: {
    display: 'flex', alignItems: 'center', padding: '12px 12px 12px 24px',
    fontSize: 20, fontWeight: FontWeights.semibold, borderTop: '4px solid #0078d4', cursor: 'move'
  },
  body: { padding: '0 24px 8px' },
  row: { display: 'flex', padding: '8px 0', borderBottom: '1px solid #edebe9' },
  label: { width: 140, fontWeight: FontWeights.semibold, color: '#605e5c' },
  footer: { display: 'flex', justifyContent: 'flex-end', gap: 8, padding: '16px 24px 24px' }
});

const EmployeeModal: React.FC<IEmployeeModalProps> = ({ employee, onDismiss }) => {
  const titleId = 'employee-modal-title';
  return (
    <Modal
      titleAriaId={titleId}
      isOpen={!!employee}
      onDismiss={onDismiss}
      isBlocking={false}
      containerClassName={css.container}
      dragOptions={{ moveMenuItemText: 'Move', closeMenuItemText: 'Close', menu: ContextualMenu, dragHandleSelector: '.ms-Modal-dragHandle' }}
    >
      <div className={`${css.header} ms-Modal-dragHandle`}>
        <span id={titleId}>{employee?.name}</span>
        <IconButton
          iconProps={{ iconName: 'Cancel' }}
          ariaLabel="Close popup"
          onClick={onDismiss}
          styles={{ root: { marginLeft: 'auto' } }}
        />
      </div>
      <div className={css.body}>
        <div className={css.row}><span className={css.label}>Job title</span><span>{employee?.jobTitle}</span></div>
        <div className={css.row}><span className={css.label}>Department</span><span>{employee?.department}</span></div>
        <div className={css.row}><span className={css.label}>Office</span><span>{employee?.office}</span></div>
      </div>
      <div className={css.footer}>
        <PrimaryButton text="Close" onClick={onDismiss} />
      </div>
    </Modal>
  );
};

export default EmployeeModal;
