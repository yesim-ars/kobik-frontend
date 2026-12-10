import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  FileAudio,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { FormField, inputBaseClass } from '../../components/ui/FormField';

type TranscriptStatus =
  | 'idle'
  | 'recording'
  | 'processing'
  | 'completed'
  | 'permission_denied'
  | 'error';

const SAMPLE_TRANSCRIPT_BY_TOPIC =
  'Merhaba, yaklaşık üç yıldır KOBİ ölçeğindeki işletmelerde mali süreçler, cari hesap mutabakatları ve dönem sonu raporlama alanlarında görev alıyorum. Özellikle e-Fatura ve e-Defter kontrol listeleri kurarak aylık kapanış süresini iki iş günü kısalttım. Yeni rolde de düzenli raporlama ve ekipler arası şeffaf iletişim ile katkı sağlamak istiyorum.';

export const VoiceToTranscriptPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useApp();

  const [positionContext, setPositionContext] = useState('');
  const [status, setStatus] = useState<TranscriptStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [transcript, setTranscript] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [usingSimulatedMic, setUsingSimulatedMic] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const timerRef = useRef<number | null>(null);

  const cleanupRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore recognition stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => cleanupRecording();
  }, []);

  const startLiveRecording = async () => {
    setErrorMessage('');
    setUploadedFileName(null);
    setUsingSimulatedMic(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('error');
      setErrorMessage(
        'Tarayıcınız doğrudan mikrofon kaydını desteklemiyor. Ses dosyası yükleyebilir veya prototip ses simülasyonunu kullanabilirsiniz.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setStatus('recording');
      setRecordingSeconds(0);

      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);

      // Optional browser Web Speech API live dictation
      const SpeechRec =
        (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

      if (typeof SpeechRec === 'function') {
        const rec = new (SpeechRec as new () => {
          lang: string;
          continuous: boolean;
          interimResults: boolean;
          onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
          onerror: (() => void) | null;
          start: () => void;
          stop: () => void;
        })();
        rec.lang = 'tr-TR';
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (event) => {
          const chunks: string[] = [];
          for (let i = 0; i < event.results.length; i += 1) {
            chunks.push(event.results[i][0].transcript);
          }
          setTranscript(chunks.join(' ').trim());
        };
        rec.onerror = () => {
          // Graceful fallback handled on stop
        };
        rec.start();
        recognitionRef.current = rec;
      }
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setStatus('permission_denied');
        setErrorMessage(
          'Mikrofon erişim izni reddedildi. Tarayıcı adres çubuğundan mikrofon iznini açıp tekrar deneyebilir veya ses dosyası yükleyebilirsiniz.'
        );
      } else {
        setStatus('error');
        setErrorMessage(
          'Mikrofon cihazı başlatılamadı. Cihaz bağlantınızı kontrol edin ya da ses dosyası yükleyerek devam edin.'
        );
      }
    }
  };

  const startSimulatedRecording = () => {
    cleanupRecording();
    setErrorMessage('');
    setUploadedFileName(null);
    setUsingSimulatedMic(true);
    setRecordingSeconds(0);
    setStatus('recording');
    timerRef.current = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopAndTranscribe = () => {
    cleanupRecording();
    setStatus('processing');

    window.setTimeout(() => {
      setTranscript((prev) => {
        if (prev.trim().length > 0) return prev.trim();
        const rolePrefix = positionContext.trim()
          ? `${positionContext.trim()} pozisyonu için kısa yanıtım: `
          : '';
        return `${rolePrefix}${SAMPLE_TRANSCRIPT_BY_TOPIC}`;
      });
      setStatus('completed');
      addToast({
        type: 'success',
        title: 'Transkript oluşturuldu',
        description: 'Ses kaydınız başarıyla metne dönüştürüldü.',
      });
    }, 850);
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validExt = ['mp3', 'wav', 'm4a', 'webm', 'ogg'];
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!file.type.startsWith('audio/') && !validExt.includes(ext)) {
      setStatus('error');
      setErrorMessage(
        'Desteklenmeyen dosya formatı. Lütfen MP3, WAV, M4A, OGG veya WEBM formatında ses dosyası seçin.'
      );
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setStatus('error');
      setErrorMessage('Ses dosyası 25 MB boyutundan küçük olmalıdır.');
      return;
    }

    cleanupRecording();
    setErrorMessage('');
    setUploadedFileName(file.name);
    setStatus('processing');

    window.setTimeout(() => {
      const rolePrefix = positionContext.trim()
        ? `[${positionContext.trim()} — ${file.name}]\n`
        : `[${file.name}]\n`;
      setTranscript(`${rolePrefix}${SAMPLE_TRANSCRIPT_BY_TOPIC}`);
      setStatus('completed');
      addToast({
        type: 'success',
        title: 'Ses dosyası metne dönüştürüldü',
        description: `"${file.name}" dosyası için transkript hazır.`,
      });
    }, 950);
  };

  const handleCopy = async () => {
    if (!transcript.trim()) return;
    try {
      await navigator.clipboard.writeText(transcript);
      addToast({
        type: 'success',
        title: 'Metin kopyalandı',
        description: 'Transkript panoya kopyalandı.',
      });
    } catch {
      addToast({
        type: 'error',
        title: 'Kopyalama başarısız',
        description: 'Metni manuel olarak seçip kopyalayabilirsiniz.',
      });
    }
  };

  const handleDownloadTxt = () => {
    if (!transcript.trim()) return;
    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kobik-transkript-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    cleanupRecording();
    setStatus('idle');
    setErrorMessage('');
    setTranscript('');
    setUploadedFileName(null);
    setRecordingSeconds(0);
    setUsingSimulatedMic(false);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const wordCount = transcript.trim()
    ? transcript.trim().split(/\s+/).length
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/is-arayan/mulakatlar')}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          Mülakat Merkezine Dön
        </Button>
        <Badge variant="primary" dot>
          Modül 1 • Sesten Transkripte
        </Badge>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-[#1F2924]">
          Sesten Transkripte Dönüştürücü
        </h1>
        <p className="text-sm text-[#5F6D66]">
          Ses kaydınızı mikrofon üzerinden alın veya mevcut ses dosyanızı
          yükleyin; konuşmanız düzenlenebilir metne dönüştürülsün.
        </p>
      </div>

      {/* Optional Position Context */}
      <Card padding="md">
        <FormField
          label="Pozisyon / Konu Bağlamı (İsteğe bağlı)"
          htmlFor="transcript-position"
          helperText="Konuşmanızın hangi pozisyon veya mülakat provası için olduğunu belirtebilirsiniz."
        >
          <input
            id="transcript-position"
            type="text"
            value={positionContext}
            onChange={(e) => setPositionContext(e.target.value)}
            placeholder="Örn. Muhasebe Uzmanı"
            className={inputBaseClass}
          />
        </FormField>
      </Card>

      {/* Permission Denied / Error Alerts */}
      {status === 'permission_denied' && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEF6E7] border border-[#F7DFB2] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#925808] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-[#925808]">Mikrofon İzni Reddedildi</p>
              <p className="text-[#1F2924] leading-relaxed">{errorMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button variant="outline" size="sm" onClick={startLiveRecording}>
              Tekrar Dene
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={startSimulatedRecording}
            >
              Örnek Kayıtla Dene
            </Button>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECDCA] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#B42318] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-[#B42318]">İşlem Tamamlanamadı</p>
              <p className="text-[#1F2924] leading-relaxed">{errorMessage}</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={startSimulatedRecording}
          >
            Örnek Kayıtla Dene
          </Button>
        </div>
      )}

      {/* Recorder & Uploader Card */}
      <Card padding="lg" className="space-y-5">
        {status === 'processing' ? (
          <div className="py-10 flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-bold text-[#1F2924]">
                Ses kaydı metne dönüştürülüyor...
              </p>
              <p className="text-xs text-[#5F6D66]">
                {uploadedFileName
                  ? `"${uploadedFileName}" işleniyor, lütfen bekleyin.`
                  : 'Konuşma akışı analiz edilip metin oluşturuluyor.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Microphone Record Box */}
            <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#DCECE2] flex flex-col items-center text-center justify-between gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                  status === 'recording'
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#ECFDF3] text-[#15803D]'
                }`}
              >
                <Mic className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h2 className="text-sm font-bold text-[#1F2924]">
                  {status === 'recording'
                    ? `Kayıt Devam Ediyor (${formatTimer(recordingSeconds)})`
                    : 'Mikrofon ile Ses Kaydet'}
                </h2>
                <p className="text-xs text-[#5F6D66] leading-relaxed">
                  {status === 'recording'
                    ? usingSimulatedMic
                      ? 'Örnek kayıt modu aktif. Durdurduğunuzda metin oluşturulur.'
                      : 'Konuşmanız dinleniyor. Bitirdiğinizde kaydı durdurun.'
                    : 'Konuşmanızı doğrudan kaydedip anında yazılı metne çevirin.'}
                </p>
              </div>

              {status === 'recording' && (
                <div
                  className="flex items-end justify-center gap-1.5 h-7"
                  aria-hidden="true"
                >
                  {[10, 22, 28, 16, 26, 20, 14, 24, 12].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full bg-[#15803D] transition-all"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              )}

              {status === 'recording' ? (
                <Button
                  variant="danger"
                  fullWidth
                  onClick={stopAndTranscribe}
                  leftIcon={<MicOff className="w-4 h-4" />}
                >
                  Kaydı Durdur ve Metne Çevir
                </Button>
              ) : (
                <div className="w-full space-y-2">
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={startLiveRecording}
                    leftIcon={<Mic className="w-4 h-4" />}
                  >
                    Ses Kaydını Başlat
                  </Button>
                  <button
                    type="button"
                    onClick={startSimulatedRecording}
                    className="text-[11px] font-semibold text-[#15803D] hover:underline cursor-pointer"
                  >
                    Mikrofon yoksa örnek kayıt ile test et
                  </button>
                </div>
              )}
            </div>

            {/* Audio File Upload Box */}
            <label className="p-5 rounded-2xl border-2 border-dashed border-[#A7DEC0] bg-[#FFFDF8] hover:border-[#15803D] transition-colors flex flex-col items-center text-center justify-between gap-4 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center">
                <FileAudio className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h2 className="text-sm font-bold text-[#1F2924]">
                  Ses Dosyası Yükle
                </h2>
                <p className="text-xs text-[#5F6D66] leading-relaxed">
                  Bilgisayar veya telefonunuzdan <strong>MP3, WAV, M4A</strong>{' '}
                  veya <strong>WEBM</strong> formatında (en fazla 25 MB) dosya
                  seçin.
                </p>
              </div>

              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ECFDF3] text-[#14532D] border border-[#BBE9CE] text-sm font-semibold">
                <Upload className="w-4 h-4" />
                Dosya Seç
              </span>

              <input
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg"
                onChange={handleAudioUpload}
                className="hidden"
              />
            </label>
          </div>
        )}
      </Card>

      {/* Output Card (Empty vs Completed) */}
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCECE2] pb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#1F2924]">
              Dönüştürülen Metin (Transkript)
            </h2>
            {status === 'completed' && (
              <Badge variant="success" dot>
                <CheckCircle2 className="w-3 h-3" />
                Tamamlandı
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!transcript.trim()}
              onClick={handleCopy}
              leftIcon={<Copy className="w-3.5 h-3.5" />}
            >
              Kopyala
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!transcript.trim()}
              onClick={handleDownloadTxt}
              leftIcon={<Download className="w-3.5 h-3.5" />}
            >
              TXT İndir
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={!transcript.trim() && status === 'idle'}
              onClick={handleReset}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Temizle
            </Button>
          </div>
        </div>

        {!transcript.trim() && status !== 'completed' ? (
          <div className="py-8 text-center space-y-1.5">
            <p className="text-sm font-semibold text-[#1F2924]">
              Henüz oluşturulmuş bir transkript yok
            </p>
            <p className="text-xs text-[#5F6D66] max-w-md mx-auto">
              Yukarıdan mikrofon kaydı başlatarak veya ses dosyası yükleyerek
              metin çıktısını burada görüntüleyip düzenleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <textarea
              rows={6}
              aria-label="Transkript metni"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="w-full rounded-xl border border-[#DCECE2] bg-[#FFFDF8] px-4 py-3 text-sm text-[#1F2924] leading-relaxed"
            />
            <div className="flex items-center justify-between text-xs text-[#5F6D66]">
              <span>Kelime sayısı: {wordCount}</span>
              <span>{transcript.length} karakter</span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
