import React, { useState } from "react";
import { Alert, SafeAreaView, ScrollView, Text, TextInput, ToastAndroid, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import FeatherIcon from "react-native-vector-icons/Feather";
import DateTimePicker from "@react-native-community/datetimepicker";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { FONTS } from "../../../app/constants/theme";
import GradientBtn from "./components/GradientBtn";
import * as services from "../../../services/user";

const EnterBirthDate = ({ navigation, route }) => {
  const { colors } = useTheme();
  const [datePicker, setDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [birthDate, setBirthDate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function onDateSelected(event, value) {
    setDate(value);
    setDatePicker(false);
    setBirthDate(true);
  }

  const handleNext = async () => {
    try {
      const newbirthDate = new Date(date);
      const today = new Date();

      newbirthDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      const ageCutoff = new Date(today);
      ageCutoff.setFullYear(today.getFullYear() - 18);

      if (newbirthDate > ageCutoff) {
        ToastAndroid.show("You must be at least 18 years old.", ToastAndroid.SHORT);
        return;
      }

      setIsLoading(true);

      await services.updateUser({
        dob: date,
        onboardingStage: 2,
        profileStatus: ["phone-number", "name", "date-of-birth"],
      });

      setIsLoading(false);
      navigation.navigate("YourGender");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Date Of Birth Submit Error", ToastAndroid.SHORT);
    }
  };
  const eighteenYearsBack = new Date();
  eighteenYearsBack.setFullYear(eighteenYearsBack.getFullYear() - 18);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}
    >
      {datePicker && (
        <DateTimePicker
          value={date}
          mode={"date"}
          display={Platform.OS === "ios" ? "spinner" : "default"}
          is24Hour={true}
          onChange={onDateSelected}
          maximumDate={eighteenYearsBack}
        />
      )}

      <View style={{ flex: 1 }}>
        <ScrollView>
          <View style={GlobalStyleSheet.container}>
            <TouchableOpacity
              onPress={() => navigation.navigate("FirstName")}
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
            </TouchableOpacity>
            <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>Enter your Birth Date ?</Text>

            <View>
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
                value={birthDate ? date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear() : ""}
                editable={false}
                placeholder="DD/MM/YYYY"
                placeholderTextColor={colors.textLight}
              />
              <TouchableOpacity
                onPress={() => setDatePicker(true)}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                }}
              />
            </View>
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
    </SafeAreaView>
  );
};

export default EnterBirthDate;
