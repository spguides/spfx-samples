import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { BaseFormCustomizer } from '@microsoft/sp-listview-extensibility';

import EquipmentRequestForm, { IEquipmentRequestFormProps } from './components/EquipmentRequestForm';
import { HardwareRequestService } from '../../common/HardwareRequestService';

export interface IEquipmentRequestFormFormCustomizerProperties {
  // Optional heading from ClientSideComponentProperties / serve.json "properties".
  heading?: string;
}

export default class EquipmentRequestFormFormCustomizer
  extends BaseFormCustomizer<IEquipmentRequestFormFormCustomizerProperties> {

  private _root: Root | undefined;
  private _service!: HardwareRequestService;

  public onInit(): Promise<void> {
    // this.context.list.title is the list the form was opened from.
    this._service = new HardwareRequestService(this.context, this.context.list.title);
    return Promise.resolve();
  }

  public render(): void {
    const form: React.ReactElement<IEquipmentRequestFormProps> = React.createElement(EquipmentRequestForm, {
      service: this._service,
      displayMode: this.displayMode,
      itemId: this.context.itemId,
      heading: this.properties.heading || 'Hardware request',
      onSave: this._onSave,
      onClose: this._onClose
    });

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(form);
  }

  public onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
    super.onDispose();
  }

  private _onSave = (): void => {
    // You MUST call this.formSaved() after you save the form.
    this.formSaved();
  }

  private _onClose = (): void => {
    // You MUST call this.formClosed() after you close the form.
    this.formClosed();
  }
}
