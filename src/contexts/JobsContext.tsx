import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { MOCK_JOBS } from '../lib/mockData';

interface Job {
  id: string;
  [key: string]: any;
}

interface JobsContextType {
  jobs: Job[];
  loading: boolean;
  addLocalJob: (job: Job) => void;
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export function useJobs() {
  const context = useContext(JobsContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobsProvider');
  }
  return context;
}

export function JobsProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [localJobs, setLocalJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'jobs'),
      where('status', '==', 'active')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching jobs in context:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addLocalJob = (job: Job) => {
    setLocalJobs(prev => [job, ...prev]);
  };

  // Combine mock jobs, local jobs (optimistic UI), and firestore jobs
  // Remove duplicates by ID
  const allJobs = [...localJobs, ...MOCK_JOBS, ...jobs];
  const uniqueJobs = Array.from(new Map(allJobs.map(job => [job.id, job])).values());

  const sortedJobs = uniqueJobs.sort((a, b) => {
    const timeA = a.createdAt && typeof a.createdAt.toMillis === 'function' ? a.createdAt.toMillis() : (a.createdAt || Date.now());
    const timeB = b.createdAt && typeof b.createdAt.toMillis === 'function' ? b.createdAt.toMillis() : (b.createdAt || Date.now());
    return timeB - timeA;
  });

  return (
    <JobsContext.Provider value={{ jobs: sortedJobs, loading, addLocalJob }}>
      {children}
    </JobsContext.Provider>
  );
}
