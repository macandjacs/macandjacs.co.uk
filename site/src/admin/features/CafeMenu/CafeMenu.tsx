import React, { useCallback, useContext } from 'react';
import { useMutation } from 'react-query';
import { useDropzone } from 'react-dropzone';
import { NetlifyContext } from '../../contexts/netlify';
import { InfoAlert } from '@/admin/components/Alert/Info';
import { NotificationContext } from '@/admin/contexts/notification';

interface UploadMenuProps {
  data: string;
  jwt: string;
}

async function uploadMenu({ data, jwt }: UploadMenuProps) {
  const response = await fetch('/api/menu', {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${jwt}`
    },
    body: data
  });
  return response.ok;
}

export function CafeMenu() {
  const { jwt } = useContext(NetlifyContext);
  const { setNotificationMessage } = useContext(NotificationContext);
  const { mutateAsync, isLoading } = useMutation(uploadMenu);

  const onDrop = useCallback(
    ([menu]) => {
      if (!jwt) return;

      const reader = new FileReader();

      reader.onload = async function (e: ProgressEvent<FileReader>) {
        const contents = e.target?.result as string;
        const isSuccess = await mutateAsync({ jwt, data: contents });

        if (isSuccess) {
          setNotificationMessage('Menu uploaded');
        }

        console.log({ isSuccess });
      };

      reader.readAsBinaryString(menu);
    },
    [jwt]
  );

  const { getRootProps, getInputProps } = useDropzone({
    accept: '.pdf',
    maxFiles: 1,
    onDrop
  });

  const content = isLoading ? (
    <InfoAlert>Menu is uploading</InfoAlert>
  ) : (
    <div
      {...getRootProps()}
      className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md"
    >
      <div className="space-y-1 text-center">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="flex text-sm text-gray-600">
          <label
            htmlFor="file-upload"
            className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
          >
            <span>Upload a PDF</span>
            <input {...getInputProps()} className="sr-only" />
          </label>
          <p className="pl-1">or drag and drop</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Caf&eacute; Menu</h3>
        <div className="mt-5">{content}</div>
      </div>
    </div>
  );
}
