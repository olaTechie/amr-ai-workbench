"use client";

export default function PdfViewer({ url }: { url: string | null }) {
  if (!url) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-800 text-gray-400">
        <div className="text-center">
          <div className="text-4xl mb-3">PDF</div>
          <p className="text-sm">No PDF linked</p>
          <p className="text-xs mt-1 text-gray-500">Upload PDFs to Google Drive and update pdf_index.json</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-800">
      <div className="px-3 py-2 bg-gray-700 text-white text-xs flex justify-between">
        <span>PDF Viewer</span>
        <a href={url.replace("/preview", "/view")} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">
          Open in new tab
        </a>
      </div>
      <iframe src={url} className="flex-1 w-full border-0" allow="autoplay" />
    </div>
  );
}
