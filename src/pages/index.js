import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import TeamSection from '../components/TeamSection';
import Waveform from '../components/Waveform';
import {IconFlag, IconFile, IconCalendar} from '../components/Icons';
import styles from './index.module.css';


const highlights = [
  {Icon: IconFlag, title: 'Milestones', description: 'Reports and slides for each phase of the project.', to: '/milestones'},
  {Icon: IconFile, title: 'Minutes', description: 'Notes from every team meeting.', to: '/minutes'},
  {Icon: IconCalendar, title: 'Calendar', description: 'Deadlines, events and the task list.', to: '/calendar'},
];

export default function Home() {
  return (
    <Layout
      title="Home"
      description="Official Documentation Website of SynopStudio">
      

      <header className="hero hero--primary text--center" style={{ padding: '5rem 1rem' }}>
        <div className="container">
          <Waveform />
          <Heading as="h1" className={`hero__title ${styles.heroTitle}`} style={{ fontSize: '3.5rem' }}>
            Synop<span className={styles.heroTitleLight}>Studio</span>
          </Heading>
          <p style={{ fontSize: '1.5rem', fontWeight: 500, marginTop: '-0.5rem' }}>
            PEI - Universidade de Aveiro
          </p>
        </div>
      </header>

      <main>

        <section className={styles.highlightsSection}>
          <div className="container">
            <ul className={styles.highlights}>
              {highlights.map((item) => (
                <li key={item.title}>
                  <Link to={item.to} className={`card ${styles.highlight}`}>
                    <span className={styles.icon} aria-hidden="true"><item.Icon width="22" height="22" /></span>
                    <Heading as="h3" className={styles.highlightTitle}>{item.title}</Heading>
                    <span className={styles.highlightText}>{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>


        <section className={styles.aboutSection}> 
          <div className="container">
            <Heading as="h2" style={{ fontSize: '2.6rem', marginBottom: '1rem', textAlign: 'center' }}>
              About Us
            </Heading>
            <div className={styles.aboutText}>
              <p>
                We are a team of students from the University of Aveiro, working on the SynopStudio
                project as part of our PEI (Projeto de Engenharia Informática) course.
              </p>
              <p>
                Our goal is to develop an AI tool that helps edit and summarize large videos into
                short, concise summaries, making the content easier to consume.
              </p>
            </div>
          </div>
        </section>


        <section className={styles.highlightsSection}>
            <div>
              <TeamSection />
            </div>
        </section>
      </main>
    </Layout>
  );
}
