import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { BaseDialog } from '@microsoft/sp-dialog';
import { DialogContent, DialogFooter, TextField, PrimaryButton, DefaultButton } from '@fluentui/react';

interface INoteDialogContentProps {
  employeeName: string;
  onSave: (note: string) => void;
  onClose: () => void;
}

const NoteDialogContent: React.FC<INoteDialogContentProps> = ({ employeeName, onSave, onClose }) => {
  const [note, setNote] = React.useState<string>('');
  return (
    <DialogContent
      title={`Add a note for ${employeeName}`}
      subText="Opened with BaseDialog from @microsoft/sp-dialog."
      onDismiss={onClose}
      showCloseButton={true}
    >
      <TextField label="Note" multiline rows={3} value={note} onChange={(_e, v) => setNote(v || '')} />
      <DialogFooter>
        <DefaultButton text="Cancel" onClick={onClose} />
        <PrimaryButton text="Save note" disabled={!note.trim()} onClick={() => onSave(note.trim())} />
      </DialogFooter>
    </DialogContent>
  );
};

export default class NoteDialog extends BaseDialog {
  public note: string = '';

  constructor(private _employeeName: string) {
    super({ isBlocking: true });
  }

  public render(): void {
    ReactDOM.render(
      <NoteDialogContent
        employeeName={this._employeeName}
        onSave={this._save}
        onClose={this._close}
      />,
      this.domElement
    );
  }

  protected onAfterClose(): void {
    super.onAfterClose();
    ReactDOM.unmountComponentAtNode(this.domElement);
  }

  private _save = (note: string): void => {
    this.note = note;
    this.close().catch(() => { /* already closed */ });
  };

  private _close = (): void => {
    this.close().catch(() => { /* already closed */ });
  };
}
