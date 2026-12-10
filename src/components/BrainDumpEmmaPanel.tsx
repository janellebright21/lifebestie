import { lazy, Suspense, useEffect, useState } from 'react';
import EmmaBoardCompanion from './EmmaBoardCompanion';
import { loadEmmaModel } from '../lib/emmaModelAsset';
import type { AvatarExpression } from '../lib/supabase';
import type { EmmaActivity } from './besties/emmaMasterController';

const ModelViewer = lazy(() => import('./besties/EmmaModelViewer'));

interface Props {
  expression?: AvatarExpression;
  activity?: EmmaActivity;
  /** Increments to request a wave; the viewer's own throttle keeps it to first open. */
  waveRequest: number;
  typing?: boolean;
  ariaLabel: string;
}

/**
 * Compact lavender Emma panel for the Brain Dump modal. Shows the existing 3D
 * Emma viewer; if WebGL or the model is unavailable, falls back to the seated
 * board artwork so the flow never depends on 3D succeeding.
 */
export default function BrainDumpEmmaPanel({ expression = 'calm', activity = 'idle', waveRequest, typing = false, ariaLabel }: Props) {
  const [modelUrl, setModelUrl] = useState<string | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    loadEmmaModel().then((probe) => {
      if (!active) return;
      if (probe.state === 'ready') setModelUrl(probe.url);
      else setFailed(true);
    });
    return () => { active = false; };
  }, []);

  const show3d = Boolean(modelUrl) && !failed;

  return (
    <div
      className="shrink-0 rounded-3xl overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #ede9fe 0%, #f5f3ff 55%, #faf5ff 100%)', border: '1px solid #ddd6fe' }}
    >
      <div className="relative" style={{ height: 180 }} role="img" aria-label={ariaLabel}>
        {show3d ? (
          <Suspense fallback={null}>
            <div style={{ position: 'absolute', inset: 0, opacity: ready ? 1 : 0, transition: 'opacity .32s ease' }}>
              <ModelViewer
                modelSrc={modelUrl!}
                waveRequest={waveRequest}
                expression={expression}
                activity={activity}
                framing="full"
                onReady={() => setReady(true)}
                onFailure={() => { setFailed(true); setReady(false); }}
              />
            </div>
          </Suspense>
        ) : null}
        {!ready && (
          <div style={{ position: 'absolute', inset: 0, opacity: show3d && !ready ? 0 : 1 }} aria-hidden={show3d && !ready}>
            <EmmaBoardCompanion typing={typing} morning={new Date().getHours() < 12} noteCount={0} />
          </div>
        )}
      </div>
    </div>
  );
}
