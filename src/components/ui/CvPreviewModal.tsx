import React from 'react';
import { FileText, Calendar, HardDrive, Upload } from 'lucide-react';
import { UploadedFile } from '../../types';
import { Modal } from './Modal';
import { Badge } from './Badge';
import { Button } from './Button';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerName: string;
  cvFile?: UploadedFile;
  canReplace?: boolean;
  onReplaceFile?: (file: UploadedFile) => void;
}

export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({
  isOpen,
  onClose,
  ownerName,
  cvFile,
  canReplace = false,
  onReplaceFile,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onReplaceFile) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx') return;

    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    onReplaceFile({
      name: file.name,
      sizeLabel,
      type: ext,
      uploadedAt: new Date().toISOString().slice(0, 10),
      previewText: `${ownerName} için yüklenen "${file.name}" (${ext.toUpperCase()}) belgesi prototip ortamında kaydedildi. Gerçek PDF/DOCX metin ayrıştırma işlemi backend entegrasyonu ile aktif edilecektir.`,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${ownerName} — Özgeçmiş (CV) Önizleme`}
      subtitle="Prototip dosya görüntüleyici (PDF / DOCX)"
      maxWidth="lg"
      footer={
        <>
          {canReplace && (
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ECFDF3] text-[#14532D] hover:bg-[#DDF7E8] border border-[#BBE9CE] text-sm font-semibold cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              <span>Yeni CV Yükle (PDF/DOCX)</span>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}
          <Button variant="primary" onClick={onClose}>
            Kapat
          </Button>
        </>
      }
    >
      {!cvFile ? (
        <div className="py-8 text-center text-sm text-[#5F6D66]">
          Henüz yüklenmiş bir CV belgesi bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFDF8] border border-[#DCECE2]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1F2924] truncate">
                  {cvFile.name}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#5F6D66] mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <HardDrive className="w-3.5 h-3.5" />
                    {cvFile.sizeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Yüklenme: {cvFile.uploadedAt}
                  </span>
                </div>
              </div>
            </div>
            <Badge variant="primary">{cvFile.type.toUpperCase()}</Badge>
          </div>

          <div className="rounded-xl border border-[#DCECE2] bg-[#FFFDF8] p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#DCECE2] pb-3">
              <div>
                <h4 className="text-base font-bold text-[#1F2924]">
                  {ownerName}
                </h4>
                <p className="text-xs text-[#5F6D66]">
                  Özgeçmiş Belgesi — Prototip Metin Önizlemesi
                </p>
              </div>
              <Badge variant="accent">Önizleme Modu</Badge>
            </div>
            <p className="text-sm text-[#292633] leading-relaxed whitespace-pre-line">
              {cvFile.previewText ||
                'Belge başarıyla yüklendi. Gerçek belge görüntüleyici ve otomatik CV çözümleyici sonraki aşamada bağlanacaktır.'}
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
};
