import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { useModal } from "@/context/ModalContext";
import { useUser } from "@clerk/expo";
import { Image, Pressable, Text, View } from "react-native";

import React from "react";

export default function Header() {
  const { setIsModalVisible } = useModal();
  const { user } = useUser();

  return (
    <View className="home-header">
      <View className="home-user">
        <Image source={images.avatar} className="home-avatar" />
        <Text className="home-user-name">
          {user?.firstName} {user?.lastName}
        </Text>
      </View>

      <Pressable
        className="home-add-button"
        onPress={() => setIsModalVisible(true)}
      >
        <Image source={icons.add} className="home-add-icon" />
      </Pressable>
    </View>
  );
}
