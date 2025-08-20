export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  qualifications: string[];
  created_at?: string;
  updated_at?: string;
}

export type JobApplication = {
  id?: string;
  job_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  resume_url: string;
  cover_letter_url?: string;
  linkedin?: string;
  website?: string;
  how_heard?: string;
  status: 'submitted' | 'in_review' | 'interviewed' | 'rejected' | 'accepted';
  created_at?: string;
} 