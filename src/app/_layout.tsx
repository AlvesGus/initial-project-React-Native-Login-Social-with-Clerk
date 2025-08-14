import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Redirect, Slot, router } from "expo-router";
import Constants from "expo-constants";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

function InitialLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      router.replace("/(auth)/home");
    } else {
      router.replace("/(public)/get-started");
    }
  }, [isLoaded, isSignedIn]); 

  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <ClerkProvider
      publishableKey={Constants.expoConfig?.extra?.clerkPublishableKey as string}
      tokenCache={tokenCache}
    >
      <InitialLayout />
    </ClerkProvider>
  );
}