"use client";

import { useRef, useState } from "react";

const TALLAS = ["S", "M", "L"];
const COLORES = [
  "Blanco",
  "Beige",
  "Cafe",
  "Verde Oscuro",
  "Azul Marino",
  "Negro",
  "Rojo",
  "Amarillo Pastel",
  "Rosado",
  "Verde Olivo",
  "Vino",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-400">
      {children}
    </h2>
  );
}

export function ErrorMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="h-5 w-5 shrink-0"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m0 3.75h.007v.008H12v-.008ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
      <span>{children}</span>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-brand-50/40 px-4 py-2.5 text-stone-900 placeholder:text-stone-400 transition-colors focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

const labelClasses = "text-sm font-medium text-stone-700";

const CamisaFields = ({ numero, onEliminar, id, puedeEliminar }: { numero: number, onEliminar: (id: string) => void, id: string, puedeEliminar: boolean }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const camisaRef = useRef<HTMLDivElement>(null);
    const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [colorError, setColorError] = useState<string | null>(null);
  const [tallaError, setTallaError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function processFile(file: File | undefined) {
    if (!file) {
      setFileName(null);
      setFileError(null);
      return;
    }

    if (file.type !== "image/png" && file.type !== "image/jpeg") {
      setFileError("Solo se permiten archivos en formato PNG o JPG.");
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const maxImageSize = 5 * 1024 * 1024

    if (file.size > maxImageSize) {
      setFileError("La imagen debe pesar menos de 5mb.");
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFileError(null);
    setFileName(file.name);
    setPreviewUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl);
      return URL.createObjectURL(file);
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    processFile(e.target.files?.[0]);
  }

  function handleRemoveFile() {
    if (fileInputRef.current) fileInputRef.current.value = "";
    setFileName(null);
    setFileError(null);
    setPreviewUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl);
      return null;
    });
  }


    function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && fileInputRef.current) {
            fileInputRef.current.files = e.dataTransfer.files;
        }
        processFile(file);
    }

  return (
    <div ref={camisaRef} className="flex flex-col gap-5 rounded-2xl border border-brand-100 bg-brand-50/20 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold text-white">
            {numero}
          </span>
          <p className="text-base font-semibold text-stone-900">Camisa {numero}</p>
        </div>

        {puedeEliminar && (
            <button
            type="button"
            aria-label={`Eliminar camisa ${numero}`}
            className="flex items-center justify-center rounded-full p-1.5 text-stone-400 transition-colors hover:bg-brand-100 hover:text-brand-500"
            onClick={() => onEliminar(id)}
            >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="h-6 w-6"
            >
                <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7h12M9.5 7V5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7m-8 0 .6 12.1a1.5 1.5 0 0 0 1.5 1.4h5.8a1.5 1.5 0 0 0 1.5-1.4L18 7"
                />
            </svg>
            </button>
        )}


      </div>

      <div className="flex flex-col gap-5">
        <SectionTitle>Detalles de la prenda</SectionTitle>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div className="flex flex-col gap-1.5">

            <label htmlFor={`color-${id}`} className={labelClasses}>
              Color de camisa <span className="text-brand-500">*</span>
            </label>

            <select
              id={`color-${id}`}
              name="color"
              required
              defaultValue=""
              className={`${inputClasses} appearance-none`}
              onChange={() => setColorError(null)}
              onInvalid={(e) => {
                e.preventDefault();
                setColorError("Selecciona un color para esta camisa.");
                camisaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              <option value="" disabled>
                Selecciona un color
              </option>
              {COLORES.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
            {colorError && <ErrorMessage>{colorError}</ErrorMessage>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`talla-${id}`} className={labelClasses}>
              Talla de camisa <span className="text-brand-500">*</span>
            </label>
            <select
              id={`talla-${id}`}
              name="talla"
              required
              defaultValue=""
              className={`${inputClasses} appearance-none`}
              onChange={() => setTallaError(null)}
              onInvalid={(e) => {
                e.preventDefault();
                setTallaError("Selecciona una talla para esta camisa.");
                camisaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            >
              <option value="" disabled>
                Selecciona una talla
              </option>
              {TALLAS.map((talla) => (
                <option key={talla} value={talla}>
                  {talla}
                </option>
              ))}
            </select>
            {tallaError && <ErrorMessage>{tallaError}</ErrorMessage>}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`detalles-${id}`} className={labelClasses}>
            Detalles o especificaciones
          </label>
          <textarea
            id={`detalles-${id}`}
            name="detalles"
            rows={3}
            placeholder="Ej: quiero el diseño centrado, letras en negro, etc."
            className={`${inputClasses} resize-none`}
          />
        </div>
      </div>

    <div className="h-px w-full bg-brand-50" />

<div className="flex flex-col gap-3">
        <SectionTitle>Diseño</SectionTitle>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`imagen-${id}`} className={labelClasses}>
            Imagen del diseño <span className="text-brand-500">*</span>
          </label>
          <p className="text-xs text-stone-400">
            Se imprimirá tal como la subas, exactamente como se verá en la camisa. Solo se
            aceptan archivos PNG y JPG.
          </p>
        </div>

        {previewUrl ? (
          <div className="relative overflow-hidden rounded-xl border border-brand-100 bg-white">
            <img
              src={previewUrl}
              alt="Vista previa del diseño"
              className="h-48 w-full object-contain"
            />
            <button
              type="button"
              onClick={handleRemoveFile}
              aria-label="Quitar imagen"
              className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-stone-900/70 text-white transition-colors hover:bg-brand-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : null}
        {fileName && (
          <p className="truncate text-xs text-stone-400">{fileName}</p>
        )}
        {!previewUrl && (
          <label
            htmlFor={`imagen-${id}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
              isDragging
                ? "border-brand-400 bg-brand-50"
                : "border-brand-200 bg-brand-50/40 hover:border-brand-300 hover:bg-brand-50"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-8 w-8 text-brand-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16.5V9m0 0 3.5 3.5M12 9 8.5 12.5M20.25 16.5v2.25A2.25 2.25 0 0 1 18 21H6a2.25 2.25 0 0 1-2.25-2.25V16.5"
              />
            </svg>
            <p className="text-sm text-stone-600">
              <span className="font-medium text-brand-500">Sube tu diseño</span> o arrástralo aquí
            </p>
            <p className="text-xs text-stone-400">Solo PNG y JPG</p>
          </label>
        )}
        <input
          ref={fileInputRef}
          id={`imagen-${id}`}
          name="imagen"
          type="file"
          accept="image/png, image/jpeg"
          required
          onChange={handleFileChange}
          className="sr-only"
          onInvalid={(e) => {
            e.preventDefault()
            setFileError("Debes subir la imagen del diseño para esta camisa (formato PNG o JPG).")
            camisaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
          }}
        />
        {fileError && <ErrorMessage>{fileError}</ErrorMessage>}
      </div>
    </div>
  )
}

export default CamisaFields
