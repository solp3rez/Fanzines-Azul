import React, { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";
import { Camera } from "expo-camera";

export default function ScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  if (hasPermission === null) {
    return <Text>Solicitando permisos...</Text>;
  }

  if (hasPermission === false) {
    return <Text>No hay acceso a la cámara</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera style={{ flex: 1 }} />

      <View style={{ position: "absolute", bottom: 40, width: "100%" }}>
        <Button
          title="Simular Página 1"
          onPress={() => navigation.navigate("Page1")}
        />
        <Button
          title="Simular Página 2"
          onPress={() => navigation.navigate("Page2")}
        />
        <Button
          title="Simular Página 3"
          onPress={() => navigation.navigate("Page3")}
        />
      </View>
    </View>
  );
}