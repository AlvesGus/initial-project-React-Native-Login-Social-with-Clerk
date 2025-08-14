import { useEffect } from "react";
import { useAuth } from "@clerk/clerk-expo";
import { router } from "expo-router";
import { View, ActivityIndicator } from "react-native";

export default function RootRedirect() {
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;

    setTimeout(() => {
      if (isSignedIn) router.replace("/(auth)/home");
    else router.replace("/(public)/get-started");
    }, 1000)
  }, [isLoaded, isSignedIn]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
