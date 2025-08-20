import { supabase } from './supabase';

export interface ContactFormData {
  id?: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  status?: 'new' | 'in_progress' | 'completed';
  created_at?: string;
}

export async function submitContactForm(formData: ContactFormData): Promise<{ success: boolean; id?: string; error?: any }> {
  try {
    // Set default status if not provided
    if (!formData.status) {
      formData.status = 'new';
    }

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert(formData)
      .select('id')
      .single();

    if (error) {
      console.error('Error submitting contact form:', error);
      return { success: false, error };
    }

    return { success: true, id: data.id };
  } catch (error) {
    console.error('Exception submitting contact form:', error);
    return { success: false, error };
  }
} 