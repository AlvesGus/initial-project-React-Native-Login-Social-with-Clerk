import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import * as Linking from "expo-linking";
import { useOAuth } from "@clerk/clerk-expo";

export default function GetStarted() {
  const [isLoading, setIsLoading] = useState(false);
  const googleOAuth = useOAuth({ strategy: "oauth_google" });

  async function onGoogleSignIn() {
     try {
      setIsLoading(true);

      const redirectUrl = Linking.createURL("/(auth)/home");

      const oAuthFlow = await googleOAuth.startOAuthFlow({ redirectUrl });

      if (oAuthFlow.authSessionResult?.type === "success") {
        if (oAuthFlow.setActive) {
          await oAuthFlow.setActive({ session: oAuthFlow.createdSessionId });
        }
      } else setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Login com Google</Text>
      <Button title="Continuar com Google" onPress={onGoogleSignIn} disabled={isLoading} />
    </View>
  );
}
