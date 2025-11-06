import React, { useState } from "react";
import { SafeAreaView, ScrollView, Text, ToastAndroid, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import FeatherIcon from "react-native-vector-icons/Feather";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { FONTS } from "../../../app/constants/theme";
import CheckList from "./components/CheckList";
import GradientBtn from "./components/GradientBtn";
import * as services from "../../../services/user";

const LookingFor = ({ navigation, route }) => {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const genderData = [
    "Long-term partner",
    "Long-term, open to short",
    "Short-term, open to long",
    "Short-term fun",
    "New friends",
    "Stil figuring it out",
  ];
  const [activeGender, setGender] = useState(1);

  const handleNext = async () => {
    try {
      setIsLoading(true);
      await services.updateUser({
        preferences: { lookingFor: activeGender },
        onboardingStage: 5,
        profileStatus: ["phone-number", "name", "date-of-birth", "gender", "preference-gender", "relationship-goals"],
      });
      setIsLoading(false);
      navigation.navigate("CurrentAddress");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Looking For Preference Submit Error", ToastAndroid.SHORT);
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
              onPress={() => navigation.navigate("Intrested")}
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
            <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>
              What are you looking for right now ?
            </Text>

            <View>
              {genderData?.map((data, index) => {
                return (
                  <CheckList
                    onPress={() => setGender(index)}
                    item={data}
                    checked={data === genderData[activeGender] ? true : false}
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

export default LookingFor;
