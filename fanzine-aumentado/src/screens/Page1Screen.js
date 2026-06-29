import React, { useState } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { Video } from "expo-av";

export default function Page1Screen() {
  const [status, setStatus] = useState({});

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      <Video
        source={require("../../assets/ocean.mp4")}
        style={{ flex: 1 }}
        resizeMode="cover"
        shouldPlay
        isLooping
        onPlaybackStatusUpdate={setStatus}
      />

      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: 50,
          alignSelf: "center",
          backgroundColor: "white",
          padding: 10,
        }}
        onPress={() =>
          status.isPlaying
            ? status.pauseAsync()
            : status.playAsync()
        }
      >
        <Text>Play / Pause</Text>
      </TouchableOpacity>
    </View>
  );
}