import { router } from 'expo-router';
import { Pill, Screen, T } from '@/components/ui';

export default function NotFound() {
  return (
    <Screen>
      <T v="display">That page is not here.</T>
      <T v="dim">The link may be old. Head back to the start.</T>
      <Pill kind="fill" label="Go home" onPress={() => router.replace('/')} style={{ marginTop: 16, alignSelf: 'flex-start' }} />
    </Screen>
  );
}
