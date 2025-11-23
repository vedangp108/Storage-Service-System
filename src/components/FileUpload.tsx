import { useState } from 'react';
import { Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

interface FileUploadProps {
  onUploadComplete: () => void;
}

export function FileUpload({ onUploadComplete }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const { user } = useAuth();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    setProgress(0);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('user-files')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { error: dbError } = await supabase.from('files').insert({
        user_id: user.id,
        filename: file.name,
        file_path: filePath,
        file_size: file.size,
        mime_type: file.type,
      });

      if (dbError) throw dbError;

      setProgress(100);
      onUploadComplete();
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file');
    } finally {
      setUploading(false);
      setProgress(0);
      e.target.value = '';
    }
  };

  return (
    <div className="mb-6">
      <label className="flex items-center justify-center w-full h-40 px-4 transition bg-slate-700/20 border-2 border-dashed border-slate-600 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-500/5">
        <div className="flex flex-col items-center space-y-3">
          <div className="p-3 bg-blue-500/20 rounded-lg">
            <Upload className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-center">
            <span className="text-sm font-medium text-white block">
              {uploading ? `Uploading ${progress}%` : 'Drop files here or click'}
            </span>
            <span className="text-xs text-slate-400">
              {uploading ? '' : 'Supports any file type'}
            </span>
          </div>
        </div>
        <input
          type="file"
          className="hidden"
          onChange={handleFileUpload}
          disabled={uploading}
        />
      </label>
    </div>
  );
}
