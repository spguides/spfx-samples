declare interface IScriptEditorWebPartStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  TitleFieldLabel: string;
  ScriptFieldLabel: string;
  ScriptPanelTitle: string;
}

declare module 'ScriptEditorWebPartStrings' {
  const strings: IScriptEditorWebPartStrings;
  export = strings;
}
