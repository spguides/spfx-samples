import { DisplayMode } from '@microsoft/sp-core-library';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IPropertyFieldGroupOrPerson } from '@pnp/spfx-property-controls/lib/PropertyFieldPeoplePicker';

export interface IPnpControlsDemoProps {
  context: WebPartContext;
  displayMode: DisplayMode;
  title: string;
  listId: string;
  defaultOwner: IPropertyFieldGroupOrPerson[];
  updateTitle: (value: string) => void;
  onConfigure: () => void;
}
