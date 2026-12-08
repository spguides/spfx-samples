import * as React from 'react';
import { DisplayMode } from '@microsoft/sp-core-library';
import { MessageBar, MessageBarType, PrimaryButton } from '@fluentui/react';
import styles from './ScriptEditor.module.scss';
import type { IScriptEditorProps } from './IScriptEditorProps';
import { runScripts } from '../utils/runScripts';

const ScriptEditor: React.FC<IScriptEditorProps> = (props) => {
  const { script, title, displayMode, onConfigure } = props;
  const hostRef = React.useRef<HTMLDivElement>(null);
  const [errors, setErrors] = React.useState<string[]>([]);
  const isEditMode: boolean = displayMode === DisplayMode.Edit;

  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }

    let cancelled = false;
    host.innerHTML = script || ''; // HTML and <style> blocks show up right away

    runScripts(host)
      .then((result) => { if (!cancelled) { setErrors(result); } })
      .catch((error: Error) => { if (!cancelled) { setErrors([error.message]); } });

    return () => {
      cancelled = true;
      host.innerHTML = ''; // clear the old output before the next run
    };
  }, [script]);

  return (
    <section className={styles.scriptEditor}>
      {title && <h2 className={styles.title}>{title}</h2>}

      {!script && isEditMode && (
        <div className={styles.placeholder}>
          <p>Paste your HTML, CSS and JavaScript in the property pane.</p>
          <PrimaryButton text="Edit code" iconProps={{ iconName: 'Code' }} onClick={onConfigure} />
        </div>
      )}

      {isEditMode && errors.map((message) => (
        <MessageBar key={message} messageBarType={MessageBarType.error} isMultiline={true}>
          {message}
        </MessageBar>
      ))}

      <div ref={hostRef} />
    </section>
  );
};

export default ScriptEditor;
