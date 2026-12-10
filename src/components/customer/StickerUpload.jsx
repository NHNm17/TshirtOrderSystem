
import React, { useEffect, useState } from 'react'
import { ImagePlus, Upload, X } from 'lucide-react'

export default function StickerUpload({ file, onChange }) {
  const [preview, setPreview] = useState('')

  useEffect(() => {
    if (!file) {
      setPreview('')
      return
    }

    const url = URL.createObjectURL(file)
    setPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [file])

  function handleFile(event) {
    const selectedFile = event.target.files?.[0]

    if (!selectedFile) return

    const allowedTypes = [
      'image/png',
      'image/jpeg',
      'image/webp'
    ]

    if (!allowedTypes.includes(selectedFile.type)) {
      alert('Please upload PNG, JPG or WEBP images.')
      event.target.value = ''
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert('Image size must not exceed 5 MB.')
      event.target.value = ''
      return
    }

    onChange(selectedFile)
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">
          Custom Sticker Design <br/>
          ඔබ කැමති ස්ටිකර් නිර්මාණය
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Upload the image you want to use for your customised T-shirts.
          <br/>
          ඔබ කැමති ටී-ෂර්ට් (T-shirts) සඳහා භාවිතා කිරීමට අවශ්‍ය ස්ටිකරය උඩුගත කරන්න.
        </p>
      </div>

      {!file ? (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center transition hover:border-gray-500 hover:bg-gray-100">
          <div className="mb-4 rounded-full bg-white p-4 shadow-sm">
            <ImagePlus size={30} className="text-gray-700" />
          </div>

          <span className="text-sm font-semibold text-gray-800">
            Choose your sticker image
          </span>

          <span className="mt-2 text-xs text-gray-500">
            PNG, JPG or WEBP · Maximum 5 MB
          </span>

          <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white">
            <Upload size={16} />
            Upload Image
          </span>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFile}
            className="hidden"
          />
        </label>
      ) : (
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              onClick={() => onChange(null)}
              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              aria-label="Remove image"
            >
              <X size={20} />
            </button>
          </div>

          {preview && (
            <img
              src={preview}
              alt="Sticker preview"
              className="mx-auto max-h-64 max-w-full rounded-lg object-contain"
            />
          )}
        </div>
      )}
    </section>
  )
}
