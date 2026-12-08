import { DisplayMode } from '@microsoft/sp-core-library';

export interface IScriptEditorProps {
  /** HTML, CSS and JavaScript pasted by the page author */
  script: string;
  /** Optional heading shown above the output */
  title: string;
  /** Read or Edit mode of the page */
  displayMode: DisplayMode;
  /** Opens the property pane from the placeholder button */
  onConfigure: () => void;
}
