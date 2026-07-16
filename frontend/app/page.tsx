"use client";

import { ChangeEvent, useMemo, useState } from "react";

type CsvRow = Record<string, any>;

type ImportResponse = {
  success: boolean;
  imported: number;
  skipped: number;
  records: any[];
};

type UploadResponse = {
  success: boolean;
  message: string;
  totalRows: number;
  rows: CsvRow[];
};

export default function Page() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [rows, setRows] = useState<CsvRow[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingImport, setLoadingImport] = useState(false);
  const [error, setError] = useState("");
  const [imported, setImported] = useState(0);
  const [skipped, setSkipped] = useState(0);

  const columns = useMemo(() => {
    if (rows.length === 0) return [];
    return Object.keys(rows[0]);
  }, [rows]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setSelectedFile(e.target.files[0]);
    setRows([]);
    setRecords([]);
    setImported(0);
    setSkipped(0);
    setError("");
  };

  const uploadCSV = async () => {
    if (!selectedFile) {
      setError("Please select a CSV file.");
      return;
    }

    try {
      setLoadingUpload(true);
      setError("");

      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("https://ai-csv-importer-sx3b.onrender.com/api/upload", {
        method: "POST",
        body: formData,
      });

      const data: UploadResponse = await response.json();

      if (!data.success) {
        setError(data.message);
        return;
      }

      setRows(data.rows);
    } catch {
      setError("Failed to upload CSV.");
    } finally {
      setLoadingUpload(false);
    }
  };

  const importCSV = async () => {
    try {
      setLoadingImport(true);

      const response = await fetch("https://ai-csv-importer-sx3b.onrender.com/api/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rows,
        }),
      });

      const data: ImportResponse = await response.json();

      if (!data.success) {
        setError("Import failed.");
        return;
      }

      setRecords(data.records);
      setImported(data.imported);
      setSkipped(data.skipped);
    } catch {
      setError("Import failed.");
    } finally {
      setLoadingImport(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-6 text-3xl font-bold">
          AI CSV Importer
        </h1>

        <div className="flex flex-col gap-4 md:flex-row">

          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="rounded border p-2"
          />

          <button
            onClick={uploadCSV}
            disabled={loadingUpload}
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            {loadingUpload ? "Uploading..." : "Upload CSV"}
          </button>

          <button
            onClick={importCSV}
            disabled={!rows.length || loadingImport}
            className="rounded bg-green-600 px-5 py-2 text-white hover:bg-green-700"
          >
            {loadingImport ? "Importing..." : "Confirm Import"}
          </button>

        </div>

        {error && (
          <div className="mt-5 rounded bg-red-100 p-3 text-red-600">
            {error}
          </div>
        )}

        {rows.length > 0 && (
          <>
            <h2 className="mt-8 mb-4 text-2xl font-semibold">
              CSV Preview
            </h2>

            <div className="overflow-auto rounded border">
              <table className="min-w-full border-collapse">
                <thead className="bg-gray-200">
                  <tr>
                    {columns.map((column) => (
                      <th
                        key={column}
                        className="border p-2 text-left"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                {rows.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50">
                      {columns.map((column) => (
                        <td
                          key={column}
                          className="border p-2"
                        >
                          {String(row[column] ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {(imported > 0 || skipped > 0) && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-green-100 p-6">
              <h3 className="text-lg font-semibold text-green-700">
                Total Imported
              </h3>

              <p className="mt-2 text-3xl font-bold text-green-900">
                {imported}
              </p>
            </div>

            <div className="rounded-lg bg-red-100 p-6">
              <h3 className="text-lg font-semibold text-red-700">
                Total Skipped
              </h3>

              <p className="mt-2 text-3xl font-bold text-red-900">
                {skipped}
              </p>
            </div>
          </div>
        )}

        {records.length > 0 && (
          <>
            <h2 className="mt-10 mb-4 text-2xl font-semibold">
              AI Extracted CRM Records
            </h2>

            <div className="overflow-auto rounded border">
              <table className="min-w-full border-collapse">
                <thead className="bg-blue-100">
                  <tr>
                    {Object.keys(records[0]).map((key) => (
                      <th
                        key={key}
                        className="border p-2 text-left"
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {records.map((record, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50"
                    >
                      {Object.values(record).map((value, i) => (
                        <td
                          key={i}
                          className="border p-2"
                        >
                          {String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
           {records.length === 0 &&
          !loadingUpload &&
          !loadingImport &&
          rows.length > 0 && (
            <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
              Click <strong>Confirm Import</strong> to extract CRM records using AI.
            </div>
          
          )}
          

        {rows.length === 0 &&
          !loadingUpload && (
            <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
              Upload a CSV file to preview and import data.
            </div>
          )}
          </>
        )}
      </div>
   </main> );
} 