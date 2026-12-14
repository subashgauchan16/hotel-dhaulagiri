import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { t } from '@dhaulagiri/core';
import { useApp } from '@/lib/state';
import { color, fonts, h } from '@/lib/theme';

type Sym = React.ComponentProps<typeof SymbolView>['name'];
const TABS: { name: string; key: 'home' | 'dining' | 'stay' | 'rewards' | 'profile'; icon: Sym }[] = [
  { name: 'index', key: 'home', icon: { ios: 'house', android: 'home', web: 'home' } },
  { name: 'dining', key: 'dining', icon: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' } },
  { name: 'stay', key: 'stay', icon: { ios: 'bed.double', android: 'bed', web: 'bed' } },
  { name: 'rewards', key: 'rewards', icon: { ios: 'creditcard', android: 'card_membership', web: 'card_membership' } },
  { name: 'profile', key: 'profile', icon: { ios: 'person', android: 'person', web: 'person' } },
];

export default function TabLayout() {
  const { lang } = useApp();
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: color.gold, tabBarInactiveTintColor: color.ivoryDim,
      tabBarStyle: { backgroundColor: color.oxblood, borderTopColor: color.burgundy }, tabBarLabelStyle: { fontFamily: fonts.label, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' } }}>
      {TABS.map(tab => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{ title: t(tab.key, lang), ...(tab.name === 'rewards' ? { tabBarStyle: { backgroundColor: h.ivory, borderTopColor: h.ivoryDeep }, tabBarActiveTintColor: h.crimson, tabBarInactiveTintColor: h.mute } : null), tabBarIcon: ({ color: c }) => <SymbolView name={tab.icon} tintColor={c} size={24} /> }} />
      ))}
    </Tabs>
  );
}
