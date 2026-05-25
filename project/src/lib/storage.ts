import { supabase } from './supabase';

export async function uploadAvatar(file: File, userId: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `${userId}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  return publicUrl;
}

export async function deleteAvatar(url: string): Promise<void> {
  const parts = url.split('/');
  const userId = parts[parts.length - 2];
  const fileName = parts[parts.length - 1];
  if (!userId || !fileName) return;

  await supabase.storage.from('avatars').remove([`${userId}/${fileName}`]);
}
