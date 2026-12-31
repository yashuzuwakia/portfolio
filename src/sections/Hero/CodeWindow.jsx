import React from 'react';
import { profile } from 'data';
import styles from './CodeWindow.module.css';

export default function CodeWindow() {
  return (
    <div className={styles.window}>
      <div className={styles.bar}>
        <span />
        <span />
        <span />
        <p>developer.js</p>
      </div>
      <pre className={styles.code}>
        <code>
          <span className={styles.kw}>const</span> <span className={styles.var}>developer</span> ={' '}
          {'{'}
          {'\n'} name: <span className={styles.str}>'{profile.name}'</span>,{'\n'} role:{' '}
          <span className={styles.str}>'{profile.roles[0]}'</span>,{'\n'} experience:{' '}
          <span className={styles.str}>'7+ years'</span>,{'\n'}expertise: [<span className={styles.str}>'React'</span>,{' '}
          <span className={styles.str}>'TypeScript'</span>,{' '}
          <span className={styles.str}>'JavaScript'</span>],{'\n'}
          backend: [<span className={styles.str}>'Node.js'</span>,{' '}
          <span className={styles.str}>'Express.js'</span>,{' '}
          <span className={styles.str}>'PostgreSQL'</span>],{'\n'}
          ai: [<span className={styles.str}>'RAG'</span>,{' '}
          <span className={styles.str}>'LLM Integration'</span>],{'\n'}
          interests: [<span className={styles.str}>'Travel'</span>,{' '}
          <span className={styles.str}>'Food'</span>,{' '}
          <span className={styles.str}>'Technology'</span>],{'\n'}
          {'}'};
        </code>
      </pre>
    </div>
  );
}
