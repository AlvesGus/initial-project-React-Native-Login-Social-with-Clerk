import { Tabs, Redirect } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import {Feather } from '@expo/vector-icons'

export default function AuthLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <Redirect href="/" />;
  }

  return <Tabs>
    <Tabs.Screen name="home" options={{title: 'Início', tabBarIcon: () => <Feather name="home"/>}}/>
    <Tabs.Screen name="profile" options={{title: 'Perfil'}}/>
  </Tabs>;
}
