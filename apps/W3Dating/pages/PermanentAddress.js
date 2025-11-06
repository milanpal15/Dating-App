import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import FeatherIcon from "react-native-vector-icons/Feather";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { FONTS } from "../../../app/constants/theme";
import GradientBtn from "./components/GradientBtn";
import userServices from "../../../services/user";

const PermanentAddress = ({ navigation }) => {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    try {
      const trimmedCountry = country?.trim() || "";
      const trimmedCity = city?.trim() || "";

      if (!trimmedCountry || trimmedCountry?.length === 0 || !trimmedCity || trimmedCity?.length === 0) {
        ToastAndroid.show("Invalid Address : Address cannot be empty or spaces only.", ToastAndroid.SHORT);
        return;
      }

      if (trimmedCountry.length < 3 || trimmedCity.length < 3) {
        ToastAndroid.show("Invalid Address : Address must be at least 3 letters long.", ToastAndroid.SHORT);
        return;
      }

      const isValidCountry = /^[a-zA-Z\s]+$/.test(trimmedCountry);
      const isValidCity = /^[a-zA-Z\s]+$/.test(trimmedCity);
      if (!isValidCountry || !isValidCity) {
        ToastAndroid.show("Error: Address can only contain letters and spaces", ToastAndroid.SHORT);

        return;
      }
      setIsLoading(true);
      await userServices.updateUser({
        permanentAddress: { country: trimmedCountry, city: trimmedCity },
        onboardingStage: 6,
        profileStatus: [
          "phone-number",
          "name",
          "date-of-birth",
          "gender",
          "preference-gender",
          "relationship-goals",
          "permanent-address",
        ],
      });
      setIsLoading(false);
      navigation.navigate("CurrentAddress");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Error: Address Submit Error", ToastAndroid.SHORT);
    }
  };
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : ""}>
        <View style={{ flex: 1 }}>
          <ScrollView>
            <View style={GlobalStyleSheet.container}>
              <TouchableOpacity
                onPress={() => navigation.navigate("LookingFor")}
                style={{
                  height: 48,
                  width: 48,
                  borderRadius: 48,
                  backgroundColor: colors.bgLight,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 15,
                }}>
                <FeatherIcon size={26} color={colors.title} name={"chevron-left"} />
              </TouchableOpacity>
              <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>Permannent Address</Text>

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
                onChangeText={(input) => setCountry(input)}
                autoFocus
                placeholder="Enter country"
                placeholderTextColor={colors.textLight}
              />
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
                onChangeText={(input) => setCity(input)}
                autoFocus
                placeholder="Enter city"
                placeholderTextColor={colors.textLight}
              />
            </View>
          </ScrollView>
        </View>
        <View
          style={{
            paddingHorizontal: 45,
            paddingVertical: 35,
          }}>
          <GradientBtn isLoading={isLoading} onPress={handleNext} title={"Next"} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PermanentAddress;
