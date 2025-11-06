import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { FONTS } from "../../../app/constants/theme";
import GradientBtn from "./components/GradientBtn";
import userServices from "../../../services/user";

const FirstName = ({ navigation, route }) => {
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    try {
      const trimmedName = name?.trim() || "";
      if (!trimmedName || trimmedName?.length === 0) {
        ToastAndroid.show("Invalid Name : Name cannot be empty or spaces only.", ToastAndroid.SHORT);
        return;
      }

      if (trimmedName.length < 3) {
        ToastAndroid.show("Invalid Name : Name must be at least 3 letters long.", ToastAndroid.SHORT);
        return;
      }

      const isValidName = /^[a-zA-Z\s]+$/.test(trimmedName);
      if (!isValidName) {
        ToastAndroid.show("Error: Name can only contain letters and spaces", ToastAndroid.SHORT);

        return;
      }
      setIsLoading(true);
      await userServices.updateUser({
        name: trimmedName,
        onboardingStage: 1,
        profileStatus: ["phone-number", "name"],
      });
      setIsLoading(false);
      navigation.navigate("EnterBirthDate");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Error: Name Submit Error", ToastAndroid.SHORT);
    }
  };
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}
    >
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : ""}>
        <View style={{ flex: 1 }}>
          <ScrollView>
            <View style={GlobalStyleSheet.container}>
              {/* <TouchableOpacity
                onPress={() => navigation.navigate("PhoneNumber")}
                style={{
                  height: 48,
                  width: 48,
                  borderRadius: 48,
                  backgroundColor: colors.bgLight,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 15,
                }}
              >
                <FeatherIcon size={26} color={colors.title} name={"chevron-left"} />
              </TouchableOpacity> */}
              <View style={{ height: 63 }} />
              <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>Enter your first name ?</Text>

              <TextInput
                style={{
                  ...FONTS.font,
                  fontSize: 18,
                  lineHeight: 24,
                  color: colors.title,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderColor,
                  paddingHorizontal: 15,
                  paddingVertical: 15,
                }}
                onChangeText={(input) => setName(input)}
                autoFocus
                placeholder="Enter first name"
                placeholderTextColor={colors.textLight}
              />
            </View>
          </ScrollView>
        </View>
        <View
          style={{
            paddingHorizontal: 45,
            paddingVertical: 35,
          }}
        >
          <GradientBtn isLoading={isLoading} onPress={handleNext} title={"Next"} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default FirstName;
