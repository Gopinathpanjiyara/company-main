import { supabase } from './supabase';
import { v4 as uuidv4 } from 'uuid';

export async function uploadFile(file: File, bucket: string = 'applications'): Promise<{ url: string | null; error: any }> {
  try {
    if (!file) {
      return { url: null, error: 'No file provided' };
    }

    // Create a unique file name to avoid collisions
    const fileExt = file.name.split('.').pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const filePath = `${fileName}`;

    // Upload the file to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (uploadError) {
      return { url: null, error: uploadError };
    }

    // Get the public URL for the file
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return { url: data.publicUrl, error: null };
  } catch (error) {
    console.error('Error uploading file:', error);
    return { url: null, error };
  }
} 