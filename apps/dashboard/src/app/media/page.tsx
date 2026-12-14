import type { Metadata } from 'next';
import { APPROVAL_LABEL, FOOD_ASSETS, MEDIA, MEDIA_STATUS_LABEL, itemBySlug, type MediaCategory, type MediaSlot } from '@dhaulagiri/core';
import { PageHead, Stat, Status } from '@/components/ui';

export const metadata: Metadata = { title: 'Media library' };

const GROUPS: [MediaCategory, string][] = [['homepage', 'Homepage'], ['hotel', 'Hotel'], ['food', 'Food'], ['beverages', 'Beverages'], ['accommodation', 'Accommodation'], ['rewards', 'Rewards'], ['heritage', 'Heritage'], ['brand', 'Brand and textile']];
const tone = (m: MediaSlot) => m.status === 'provisional-ai' || m.status === 'owner-generated' ? 'warn' : 'good';

export default function Media() {
  const toReplace = MEDIA.filter(m => m.status === 'provisional-ai' || m.status === 'owner-generated').length;
  return (
    <>
      <PageHead title="Media library" sub="Every picture slot on the website: what is shown now, the words a screen reader hears, where the picture is centred when cropped, and what the real photograph should show." />
      <div className="note" role="note"><strong>Read-only for now.</strong> Uploading, replacing, cropping and archiving need picture storage and staff sign-in, and neither is connected yet. Until then pictures are changed in the project files, and this page shows the result.</div>
      <div className="stats">
        <Stat label="Picture slots" value={String(MEDIA.length)} />
        <Stat label="Waiting for a real photograph" value={String(toReplace)} tone="warn" note="AI or generated pictures in use" />
        <Stat label="Photographs and drawings in place" value={String(MEDIA.length - toReplace)} tone="good" />
      </div>
      <section className="panel scroll"><h2>Food and drink: one set of pictures per menu item</h2>
        <p className="panel-note">The website's food showcase, menu cards and dish pages all read these fields. Replacing a file here changes the picture everywhere; layout and animation are not touched. Empty fields are optional and not yet made.</p>
        <table className="media">
          <thead><tr><th>Picture</th><th>Menu item</th><th>Original</th><th>Isolated (cut-out)</th><th>Hero</th><th>Thumbnail</th><th>Depth map</th><th>Film</th><th>3D model</th><th>Focal point</th><th>Description for screen readers</th><th>Approval</th><th>Notes</th><th>Actions</th></tr></thead>
          <tbody>{FOOD_ASSETS.map(a => { const none = <em>none</em>; return (
            <tr key={a.slug}>
              <td><span className={`thumb${a.isolated ? ' cut' : ''}`}>{a.thumbnail ? <img src={`/media/${a.thumbnail}`} alt="" loading="lazy" /> : null}</span></td>
              <td><b>{itemBySlug(a.slug)?.name ?? a.slug}</b><br /><code>{a.slug}</code></td>
              <td>{a.original ? <code>{a.original}</code> : none}</td>
              <td>{a.isolated ? <code>{a.isolated}</code> : none}</td>
              <td>{a.hero ? <code>{a.hero}</code> : none}</td>
              <td>{a.thumbnail ? <code>{a.thumbnail}</code> : none}</td>
              <td>{a.depthMap ?? none}</td><td>{a.video ?? none}</td><td>{a.model ?? none}</td>
              <td>{a.focus[0]}% / {a.focus[1]}%</td>
              <td>{a.alt || none}</td>
              <td><Status tone={a.approval === 'approved' ? 'good' : 'warn'}>{APPROVAL_LABEL[a.approval]}</Status></td>
              <td>{a.note}</td>
              <td><button type="button" disabled title="Needs storage and sign-in">Replace</button></td>
            </tr>); })}</tbody>
        </table>
      </section>
      {GROUPS.map(([id, name]) => {
        const rows = MEDIA.filter(m => m.category === id); if (!rows.length) return null;
        return (
          <section key={id} className="panel scroll"><h2>{name}</h2><table className="media">
            <thead><tr><th>Picture</th><th>Slot and file</th><th>Description for screen readers</th><th>Shape (phone / desktop)</th><th>Smallest width</th><th>Status</th><th>Used on</th><th>What the real photo should show</th><th>Actions</th></tr></thead>
            <tbody>{rows.map(m => (
              <tr key={m.id}>
                <td><span className="thumb"><img src={`/media/${m.file}`} alt="" loading="lazy" style={{ objectPosition: `${m.focus[0]}% ${m.focus[1]}%` }} /><i style={{ left: `${m.focus[0]}%`, top: `${m.focus[1]}%` }} title={`Focal point ${m.focus[0]}% across, ${m.focus[1]}% down`} /></span></td>
                <td><b>{m.id}</b><br /><code>{m.file}</code></td>
                <td>{m.alt || <em>Decoration: read as nothing</em>}</td>
                <td>{m.aspect.mobile} / {m.aspect.desktop}</td>
                <td className="r">{m.minWidth} px</td>
                <td><Status tone={tone(m)}>{MEDIA_STATUS_LABEL[m.status]}</Status></td>
                <td>{m.usedOn.join(', ')}</td>
                <td>{m.brief}</td>
                <td><button type="button" disabled title="Needs storage and sign-in">Replace</button></td>
              </tr>))}</tbody>
          </table></section>
        );
      })}
    </>
  );
}
