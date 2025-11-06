import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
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
import SelectDropdown from "react-native-select-dropdown";

const CurrentAddress = ({ navigation }) => {
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState([]);
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    try {
      if (!(country >= 0)) {
        return ToastAndroid.show("Invalid Address : Country cannot be empty.", ToastAndroid.SHORT);
      } else if (!(city >= 0)) {
        return ToastAndroid.show("Invalid Address : Country cannot be empty.", ToastAndroid.SHORT);
      }
      setIsLoading(true);
      await userServices.updateUser({
        onboardingStage: 7,
        permanentAddress: {
          country: countries[country].country,
          city: countries[country].cities[city],
        },
      });
      setIsLoading(false);
      navigation.navigate("RecentPics");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Error: Address Submit Error", ToastAndroid.SHORT);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      const countriesData = await userServices?.getCountries();
      setCountries(countriesData);
    };
    fetchData();
  }, []);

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
              <TouchableOpacity
                onPress={() => navigation.navigate("PermanentAddress")}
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
              <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>Current Address</Text>

              <SelectDropdown
                data={countries?.map(({ iso2, country: title }) => ({ title: `${title} (${iso2})` }))}
                onSelect={(selectedItem, index) => setCountry(index)}
                renderButton={(selectedItem) => {
                  return (
                    <View
                      style={{
                        borderBottomWidth: 1,
                        borderBottomColor: colors.borderColor,
                        paddingHorizontal: 15,
                        paddingVertical: 15,
                      }}
                    >
                      <Text
                        style={{
                          ...FONTS.font,
                          fontSize: 18,
                          lineHeight: 24,
                          color: colors.title,
                        }}
                      >
                        {selectedItem?.title || "Select country"}
                      </Text>
                      {/* <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={{}} /> */}
                    </View>
                  );
                }}
                renderItem={(item, index, isSelected) => {
                  return (
                    <View
                      style={{
                        margin: 2,
                        paddingHorizontal: 9,
                        paddingVertical: 4,
                        borderRadius: 6,
                        ...(isSelected && { backgroundColor: "#f74587" }),
                      }}
                    >
                      <Text
                        style={{
                          ...FONTS.font,
                          fontSize: 18,
                          lineHeight: 24,
                          color: isSelected ? "white" : colors.title,
                        }}
                      >
                        {item.title}
                      </Text>
                    </View>
                  );
                }}
              />
              <SelectDropdown
                data={(countries?.[country]?.cities || [])?.map((title) => ({ title }))}
                onSelect={(selectedItem, index) => setCity(index)}
                renderButton={(selectedItem) => {
                  return (
                    <View
                      style={{
                        borderBottomWidth: 1,
                        borderBottomColor: colors.borderColor,
                        paddingHorizontal: 15,
                        paddingVertical: 15,
                      }}
                    >
                      <Text
                        style={{
                          ...FONTS.font,
                          fontSize: 18,
                          lineHeight: 24,
                          color: colors.title,
                        }}
                      >
                        {selectedItem?.title || "Select city"}
                      </Text>
                      {/* <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={{}} /> */}
                    </View>
                  );
                }}
                renderItem={(item, index, isSelected) => {
                  return (
                    <View
                      style={{
                        margin: 2,
                        paddingHorizontal: 9,
                        paddingVertical: 4,
                        borderRadius: 6,
                        ...(isSelected && { backgroundColor: "#f74587" }),
                      }}
                    >
                      <Text
                        style={{
                          ...FONTS.font,
                          fontSize: 18,
                          lineHeight: 24,
                          color: isSelected ? "white" : colors.title,
                        }}
                      >
                        {item.title}
                      </Text>
                    </View>
                  );
                }}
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

export default CurrentAddress;
