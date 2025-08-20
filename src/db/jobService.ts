import { supabase } from './supabase';
import type { Job, JobApplication } from '@/types/job';

export async function getAllJobs(): Promise<Job[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }

  return data as Job[];
}

export async function getJobById(id: string): Promise<Job | null> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`Error fetching job with id ${id}:`, error);
    return null;
  }

  return data as Job;
}

export async function getJobDepartments(): Promise<string[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('department')
    .order('department');

  if (error) {
    console.error('Error fetching job departments:', error);
    return [];
  }

  // Extract unique departments
  const departments = [...new Set(data.map(item => item.department))];
  return ['All', ...departments];
}

export async function getJobLocations(): Promise<string[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('location')
    .order('location');

  if (error) {
    console.error('Error fetching job locations:', error);
    return [];
  }

  // Extract unique locations
  const locations = [...new Set(data.map(item => item.location))];
  return ['All', ...locations];
}

export async function getJobTypes(): Promise<string[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('type')
    .order('type');

  if (error) {
    console.error('Error fetching job types:', error);
    return [];
  }

  // Extract unique types
  const types = [...new Set(data.map(item => item.type))];
  return ['All', ...types];
}

export async function submitJobApplication(application: JobApplication): Promise<{ success: boolean; id?: string; error?: any }> {
  const { data, error } = await supabase
    .from('job_applications')
    .insert(application)
    .select('id')
    .single();

  if (error) {
    console.error('Error submitting job application:', error);
    return { success: false, error };
  }

  return { success: true, id: data.id };
} 