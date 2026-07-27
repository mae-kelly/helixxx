"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, FileText, X, Check, AlertCircle, Loader2, User, Calendar, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  status: "uploading" | "processing" | "complete" | "error"
  progress: number
  vendor?: string
}

const VENDORS = [
  { id: "prodrome", name: "ProdromeScan", types: ["Lipids", "Metabolomics"] },
  { id: "diagnostic-solutions", name: "Diagnostic Solutions", types: ["GI-MAP"] },
  { id: "oxford", name: "Oxford Biomedical", types: ["MRT Food Sensitivity"] },
  { id: "vibrant", name: "Vibrant Wellness", types: ["Micronutrients", "Gut Zoomer"] },
  { id: "cyrex", name: "Cyrex Labs", types: ["Autoimmunity Panels"] },
  { id: "genova", name: "Genova Diagnostics", types: ["DUTCH", "Organic Acids"] },
  { id: "quest", name: "Quest Diagnostics", types: ["Standard Labs"] },
  { id: "labcorp", name: "Labcorp", types: ["Standard Labs"] },
  { id: "custom", name: "Other / Manual Entry", types: ["Custom"] },
]

const PATIENTS = [
  { id: "1", name: "Sarah Chen" },
  { id: "2", name: "Michael Roberts" },
  { id: "3", name: "Emily Johnson" },
  { id: "4", name: "David Kim" },
]

export default function UploadResultsPage() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [selectedPatient, setSelectedPatient] = useState("")
  const [selectedVendor, setSelectedVendor] = useState("")
  const [testDate, setTestDate] = useState("")

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      status: "uploading",
      progress: 0,
    }))

    setFiles((prev) => [...prev, ...newFiles])

    // Simulate upload progress
    newFiles.forEach((file) => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)

          setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, status: "processing", progress: 100 } : f)))

          // Simulate processing
          setTimeout(() => {
            setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, status: "complete" } : f)))
          }, 2000)
        } else {
          setFiles((prev) => prev.map((f) => (f.id === file.id ? { ...f, progress } : f)))
        }
      }, 200)
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "text/csv": [".csv"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
  })

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Module / Ingest"
        title="Result Ingest"
        description="Import panels from connected vendors or upload files manually."
      />

      {/* Selection Form */}
      <div className="border border-border bg-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground flex items-center gap-2">
              <User className="w-4 h-4" />
              Patient
            </Label>
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger className="bg-input border-border h-12">
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                {PATIENTS.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Lab Vendor
            </Label>
            <Select value={selectedVendor} onValueChange={setSelectedVendor}>
              <SelectTrigger className="bg-input border-border h-12">
                <SelectValue placeholder="Select vendor" />
              </SelectTrigger>
              <SelectContent>
                {VENDORS.map((vendor) => (
                  <SelectItem key={vendor.id} value={vendor.id}>
                    <div>
                      <div>{vendor.name}</div>
                      <div className="text-xs text-muted-foreground">{vendor.types.join(", ")}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Test Date
            </Label>
            <Input
              type="date"
              value={testDate}
              onChange={(e) => setTestDate(e.target.value)}
              className="bg-input border-border h-12"
            />
          </div>
        </div>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          "grid-bg cursor-pointer border border-dashed p-12 transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center text-center">
          <div
            className={cn(
              "mb-4 flex h-12 w-12 items-center justify-center border transition-colors",
              isDragActive ? "border-primary/50 bg-primary/10" : "border-border bg-secondary",
            )}
          >
            <Upload
              className={cn("w-5 h-5 transition-colors", isDragActive ? "text-primary" : "text-muted-foreground")}
              strokeWidth={1.75}
            />
          </div>
          <h3 className="text-sm font-medium text-foreground mb-1.5">
            {isDragActive ? "Release to queue files" : "Drag panel files here"}
          </h3>
          <p className="text-xs text-muted-foreground mb-3">or click to browse</p>
          <p className="mono-label">PDF · CSV · XLS · XLSX — max 50MB</p>
        </div>
      </div>

      {/* Uploaded Files */}
      {files.length > 0 && (
        <div className="border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="mono-label">Ingest Queue</p>
            <span className="font-mono text-xs text-muted-foreground">{files.length} file(s)</span>
          </div>
          <div className="flex flex-col">
            {files.map((file) => (
              <div key={file.id} className="flex items-center gap-3 border-b border-border/60 px-4 py-3 last:border-b-0">
                {file.status === "complete" ? (
                  <Check className="h-4 w-4 flex-shrink-0 text-success" strokeWidth={1.75} />
                ) : file.status === "error" ? (
                  <AlertCircle className="h-4 w-4 flex-shrink-0 text-destructive" strokeWidth={1.75} />
                ) : (
                  <FileText className="h-4 w-4 flex-shrink-0 text-primary" strokeWidth={1.75} />
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-foreground">{file.name}</p>
                  <p className="mono-label mt-1">
                    {formatFileSize(file.size)}
                    {file.status === "processing" && " · Parsing"}
                    {file.status === "uploading" && " · Transferring"}
                    {file.status === "complete" && " · Ready"}
                  </p>

                  {(file.status === "uploading" || file.status === "processing") && (
                    <div className="mt-2 h-0.5 overflow-hidden bg-secondary">
                      <div
                        className={cn("h-full transition-all", file.status === "processing" ? "bg-accent" : "bg-primary")}
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  )}
                </div>

                {file.status === "uploading" || file.status === "processing" ? (
                  <Loader2 className="h-4 w-4 flex-shrink-0 animate-spin text-primary" strokeWidth={1.75} />
                ) : (
                  <button
                    onClick={() => removeFile(file.id)}
                    aria-label={`Remove ${file.name}`}
                    className="flex-shrink-0 p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 border-t border-border px-4 py-3">
            <Button variant="outline" size="sm" onClick={() => setFiles([])} className="bg-transparent">
              Clear
            </Button>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={files.some((f) => f.status !== "complete")}
            >
              Process Panel
            </Button>
          </div>
        </div>
      )}

      {/* Auto-import Info */}
      <div className="border border-border bg-card p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center border border-accent/40 bg-accent/10">
            <Building2 className="w-4 h-4 text-accent" strokeWidth={1.75} />
          </div>
          <div>
            <p className="mono-label text-accent">Automatic Ingest</p>
            <p className="mt-2 mb-3 text-sm leading-relaxed text-muted-foreground">
              Connect vendor accounts to ingest panels automatically as soon as they are released.
            </p>
            <Button variant="outline" size="sm" className="text-accent border-accent/50 bg-transparent">
              Manage Vendor Connections
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
