import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';

export type CropRatio = '4:3' | '1:1' | '4:5';

interface PhotoCropEditorProps {
  sourceUrl: string;
  onCancel: () => void;
  onApply: (croppedDataUrl: string) => void;
}

const RATIO_DIMENSIONS: Record<CropRatio, { w: number; h: number; label: string }> = {
  '4:3': { w: 280, h: 210, label: '4:3' },
  '1:1': { w: 240, h: 240, label: '1:1' },
  '4:5': { w: 216, h: 270, label: '4:5' },
};

export const PhotoCropEditor: React.FC<PhotoCropEditorProps> = ({
  sourceUrl,
  onCancel,
  onApply,
}) => {
  const [ratio, setRatio] = useState<CropRatio>('4:3');
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState<{ w: number; h: number } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);

  const frame = RATIO_DIMENSIONS[ratio];

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImgSize({ w: img.naturalWidth || img.width, h: img.naturalHeight || img.height });
      setOffset({ x: 0, y: 0 });
      setZoom(1);
    };
    img.src = sourceUrl;
  }, [sourceUrl]);

  // Base scale so image covers the crop frame at zoom = 1
  const getCoverScale = () => {
    if (!imgSize) return 1;
    const rotated = rotation % 180 !== 0;
    const effW = rotated ? imgSize.h : imgSize.w;
    const effH = rotated ? imgSize.w : imgSize.h;
    return Math.max(frame.w / effW, frame.h / effH);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.origX + dx,
      y: dragStartRef.current.origY + dy,
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleApplyCrop = () => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const outputScale = 3; // Crisp output up to ~840px
      const outW = frame.w * outputScale;
      const outH = frame.h * outputScale;
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FAF5EF';
      ctx.fillRect(0, 0, outW, outH);

      const totalScale = getCoverScale() * zoom * outputScale;
      ctx.save();
      ctx.translate(outW / 2 + offset.x * outputScale, outH / 2 + offset.y * outputScale);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(totalScale, totalScale);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();

      onApply(canvas.toDataURL('image/jpeg', 0.86));
    };
    img.src = sourceUrl;
  };

  const coverScale = getCoverScale();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      {/* Ratio & Rotate Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 6 }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {(Object.keys(RATIO_DIMENSIONS) as CropRatio[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRatio(r);
                setOffset({ x: 0, y: 0 });
              }}
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 999,
                background:
                  ratio === r
                    ? 'var(--accent-primary)'
                    : 'color-mix(in srgb, var(--accent-secondary) 32%, transparent)',
                color: ratio === r ? 'var(--surface-card)' : 'var(--text-primary)',
              }}
            >
              {RATIO_DIMENSIONS[r].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setRotation((rot) => (rot + 90) % 360)}
          className="btn-soft"
          style={{ padding: '5px 10px', fontSize: 11.5 }}
          title="Putar 90 derajat"
        >
          <RotateCw size={13} />
          <span>Putar</span>
        </button>
      </div>

      {/* Interactive Crop Frame */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          position: 'relative',
          width: frame.w,
          height: frame.h,
          borderRadius: 12,
          overflow: 'hidden',
          background: '#1E1B18',
          border: '2px solid var(--accent-primary)',
          cursor: 'grab',
          touchAction: 'none',
          userSelect: 'none',
        }}
      >
        {imgSize && (
          <img
            src={sourceUrl}
            alt="Area crop foto"
            draggable={false}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: imgSize.w,
              height: imgSize.h,
              maxWidth: 'none',
              transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${
                coverScale * zoom
              })`,
              transformOrigin: 'center center',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Rule of thirds guide */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            border: '1px solid rgba(255,255,255,0.25)',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
            backgroundSize: '33.33% 33.33%',
          }}
        />
      </div>

      <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
        Geser foto untuk mengatur posisi crop
      </span>

      {/* Zoom Slider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
        <ZoomOut size={14} style={{ color: 'var(--text-secondary)' }} />
        <input
          type="range"
          min={1}
          max={3}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom foto"
          style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
        />
        <ZoomIn size={14} style={{ color: 'var(--text-secondary)' }} />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, width: '100%' }}>
        <button type="button" onClick={onCancel} className="btn-soft" style={{ flex: 1 }}>
          Batal
        </button>
        <button type="button" onClick={handleApplyCrop} className="btn-primary" style={{ flex: 1 }}>
          <Check size={14} />
          <span>Terapkan Crop</span>
        </button>
      </div>
    </div>
  );
};
