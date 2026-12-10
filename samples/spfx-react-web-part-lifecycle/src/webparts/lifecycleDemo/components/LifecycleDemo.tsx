import * as React from 'react';
import styles from './LifecycleDemo.module.scss';
import type { ILifecycleDemoProps } from './ILifecycleDemoProps';
import { ILifecycleEntry, clearEntries, getEntries, logEvent, subscribe } from '../lifecycleLog';

const LifecycleDemo: React.FC<ILifecycleDemoProps> = ({ title, isDarkTheme, width, renderId, onRendered }) => {
  const [entries, setEntries] = React.useState<ILifecycleEntry[]>(getEntries());

  // Runs once after the first render (mount). The returned function runs on unmount.
  React.useEffect(() => {
    const unsubscribe = subscribe(setEntries);
    logEvent('React', 'useEffect mount');
    return () => {
      unsubscribe();
      logEvent('React', 'useEffect cleanup (unmount)');
    };
  }, []);

  // Runs after the first render and again whenever the title prop changes.
  React.useEffect(() => {
    logEvent('React', 'useEffect [title]', `title = "${title}"`);
  }, [title]);

  // Runs after every render() call of the web part: rendering is finished now.
  React.useEffect(() => {
    onRendered();
  }, [renderId]);

  return (
    <section className={`${styles.lifecycleDemo} ${isDarkTheme ? styles.dark : ''}`}>
      <div className={styles.header}>
        <h2>{title}</h2>
        <span>Width: {width}px</span>
        <button type="button" onClick={clearEntries}>Clear log</button>
      </div>
      <table className={styles.log}>
        <thead>
          <tr><th>#</th><th>Time</th><th>Source</th><th>Event</th><th>Detail</th></tr>
        </thead>
        <tbody>
          {entries.map(e => (
            <tr key={e.step} className={e.source === 'React' ? styles.react : ''}>
              <td>{e.step}</td>
              <td>{e.time}</td>
              <td>{e.source}</td>
              <td>{e.name}</td>
              <td>{e.detail ?? ''}{e.repeat ? ` (x${e.repeat})` : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default LifecycleDemo;
