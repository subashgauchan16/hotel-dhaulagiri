import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { ADVERT_CAPTIONS, ADVERT_DESCRIPTION, captionAt } from '@dhaulagiri/core';
import { T } from '@/components/ui';
import { advertFilm, media } from '@/lib/media';
import { tap } from '@/lib/state';
import { color, radius, space } from '@/lib/theme';

/** The family advert with its Nepali voice-over and timed captions. Starts on a still; tap to play. */
export function FamilyFilm() {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [cap, setCap] = useState(0);
  const player = useVideoPlayer(advertFilm, p => { p.loop = true; p.timeUpdateEventInterval = 0.25; });
  useEventListener(player, 'timeUpdate', e => setCap(captionAt(e.currentTime)));
  useEventListener(player, 'playingChange', e => setPlaying(e.isPlaying));

  const toggle = () => { tap(); if (player.playing) player.pause(); else { setStarted(true); player.play(); } };
  const mute = () => { tap(); player.muted = sound; setSound(!sound); };
  const line = ADVERT_CAPTIONS[cap];
  return (
    <View style={st.wrap}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${playing ? 'Pause' : 'Play'} the film. ${ADVERT_DESCRIPTION}`} onPress={toggle} style={st.stage}>
        <VideoView player={player} style={st.fill} contentFit="cover" nativeControls={false} />
        {!started && <Image source={media('ad.jpg')} style={st.fill} resizeMode="cover" accessibilityIgnoresInvertColors />}
        {!playing && <View style={st.play}><View style={st.tri} /></View>}
        {started && <View style={st.caps} pointerEvents="none"><T v="nepali" style={st.ne}>{line.ne}।</T><T style={st.en}>{line.en}</T></View>}
      </Pressable>
      <View style={st.bar}>
        <T v="dim" style={{ flex: 1 }}>Our family, in sixteen seconds.</T>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: sound }} accessibilityLabel="Sound" onPress={mute} hitSlop={10} style={st.snd}>
          <T v="label" style={{ color: color.gold }}>{sound ? 'Sound on' : 'Sound off'}</T>
        </Pressable>
      </View>
    </View>
  );
}
const st = StyleSheet.create({
  wrap: { borderRadius: radius.lg, overflow: 'hidden', backgroundColor: color.oxblood, borderWidth: 1, borderColor: color.burgundy },
  stage: { aspectRatio: 16 / 9, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  play: { width: 62, height: 62, borderRadius: 31, backgroundColor: 'rgba(23,6,8,0.62)', borderWidth: 1, borderColor: color.ivory, alignItems: 'center', justifyContent: 'center' },
  tri: { marginLeft: 5, width: 0, height: 0, borderTopWidth: 11, borderBottomWidth: 11, borderLeftWidth: 18, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: color.ivory },
  caps: { position: 'absolute', left: 0, right: 0, bottom: 8, alignItems: 'center', gap: 2, paddingHorizontal: space.md },
  ne: { fontSize: 17, color: '#fff', textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 6 },
  en: { fontSize: 12, color: '#fff', backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 3, overflow: 'hidden', textAlign: 'center' },
  bar: { flexDirection: 'row', alignItems: 'center', padding: space.md, gap: space.md },
  snd: { minHeight: 32, justifyContent: 'center' },
});
