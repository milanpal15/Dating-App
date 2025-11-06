import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, ToastAndroid, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import FeatherIcon from "react-native-vector-icons/Feather";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { FONTS } from "../../../app/constants/theme";
import CheckList from "./components/CheckList";
import GradientBtn from "./components/GradientBtn";
import * as services from "../../../services/user";

const YourGender = ({ navigation }) => {
  const { colors } = useTheme();

  const genderData = ["Women", "Men", "Other"];
  const [activeGender, setGender] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    try {
      setIsLoading(true);
      await services.updateUser({
        gender: activeGender,
        onboardingStage: 3,
        profileStatus: ["phone-number", "name", "date-of-birth", "gender"],
      });
      setIsLoading(false);
      navigation.navigate("Intrested");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Gender Submit Error", ToastAndroid.SHORT);
    }
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}
    >
      <View style={{ flex: 1 }}>
        <ScrollView>
          <View style={GlobalStyleSheet.container}>
            <TouchableOpacity
              onPress={() => navigation.navigate("EnterBirthDate")}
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
            <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>What's your gender ?</Text>

            <View>
              {genderData?.map((data, index) => {
                return (
                  <CheckList
                    onPress={() => setGender(index)}
                    item={data}
                    checked={data == genderData[activeGender] ? true : false}
                    key={index}
                  />
                );
              })}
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

export default YourGender;
