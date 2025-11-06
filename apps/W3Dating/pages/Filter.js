import React, { useState } from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import FeatherIcon from "react-native-vector-icons/Feather";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import CheckBox from "@react-native-community/checkbox";
import { List } from "react-native-paper";
import { COLORS, FONTS, SIZES } from "../../../app/constants/theme";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import GradientBtn from "./components/GradientBtn";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../../redux/Actions";

const Filter = ({ navigation }) => {
  const currentUser = useSelector((state) => state?.user?.currentUser);
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [toggleCheckBox, setToggleCheckBox] = useState(currentUser?.preferences?.genderPreference === 1 ? true : false);
  const [toggleCheckBox2, setToggleCheckBox2] = useState(
    currentUser?.preferences?.genderPreference === 0 ? true : false,
  );
  const [toggleCheckBox3, setToggleCheckBox3] = useState(
    currentUser?.preferences?.genderPreference === 2 ? true : false,
  );

  const [ageValue, setAgeValue] = useState([18, currentUser?.preferences?.ageRange?.max || 30]);
  const [distanceVal, setDistanceVal] = useState([currentUser?.preferences?.maxDistance || 50]);

  const handleApplyFilters = async () => {
    setIsLoading(true);
    let genderPreference = null;
    if (toggleCheckBox) genderPreference = 1;
    else if (toggleCheckBox2) genderPreference = 0;
    else if (toggleCheckBox3) genderPreference = 2;
    await dispatch(
      Actions?.updateCurrentUser({
        preferences: {
          ageRange: { min: ageValue[0], max: ageValue[1] },
          maxDistance: distanceVal[0],
          genderPreference,
        },
      }),
    );
    setIsLoading(false);
    ToastAndroid.show("Filters Updated Successfully", ToastAndroid.SHORT);
    navigation.navigate("DrawerNavigation");
  };

  const handleCheckbox = async (check) => {
    if (check === "toggleCheckBox") {
      setToggleCheckBox(true);
      setToggleCheckBox2(false);
      setToggleCheckBox3(false);
    } else if (check === "toggleCheckBox2") {
      setToggleCheckBox(false);
      setToggleCheckBox2(true);
      setToggleCheckBox3(false);
    } else {
      setToggleCheckBox(false);
      setToggleCheckBox2(false);
      setToggleCheckBox3(true);
    }
  };
  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 10,
            paddingVertical: 10,
          }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              padding: 10,
              top: -1,
              marginRight: 10,
            }}>
            <FeatherIcon size={24} color={colors.title} name="arrow-left" />
          </TouchableOpacity>
          <Text style={{ ...FONTS.h5, color: colors.title }}>Date filter</Text>
        </View>
        <View style={{ flex: 1 }}>
          <ScrollView>
            <View style={GlobalStyleSheet.container}>
              <View
                style={[
                  styles.infoCard,
                  GlobalStyleSheet.shadow,
                  {
                    backgroundColor: colors.cardBg,
                  },
                ]}>
                <Text
                  style={[
                    styles.cardtitle,
                    {
                      color: colors.text,
                      borderColor: colors.borderColor,
                    },
                  ]}>
                  Who you want to date
                </Text>

                <List.Item
                  onPress={() => handleCheckbox("toggleCheckBox")}
                  title={"Men"}
                  titleStyle={{
                    color: colors.title,
                  }}
                  rippleColor={colors.borderColor}
                  style={{
                    paddingVertical: 2,
                    marginHorizontal: -15,
                  }}
                  right={() => (
                    <View
                      style={[
                        Platform.OS === "ios" && {
                          transform: [{ scale: 0.75 }],
                        },
                      ]}>
                      <CheckBox
                        tintColors={{ true: COLORS.primary, false: colors.text }}
                        style={{ left: 10 }}
                        boxType="square"
                        tintColor={colors.borderColor}
                        onTintColor={COLORS.primary}
                        onCheckColor={COLORS.white}
                        onFillColor={COLORS.primary}
                        value={toggleCheckBox}
                        onValueChange={() => handleCheckbox("toggleCheckBox")}
                      />
                    </View>
                  )}
                />
                <List.Item
                  onPress={() => handleCheckbox("toggleCheckBox2")}
                  title={"Women"}
                  titleStyle={{
                    color: colors.title,
                  }}
                  rippleColor={colors.borderColor}
                  style={{
                    paddingVertical: 2,
                    marginHorizontal: -15,
                  }}
                  right={() => (
                    <View
                      style={[
                        Platform.OS === "ios" && {
                          transform: [{ scale: 0.75 }],
                        },
                      ]}>
                      <CheckBox
                        tintColors={{ true: COLORS.primary, false: colors.text }}
                        style={{ left: 10 }}
                        boxType="square"
                        tintColor={colors.borderColor}
                        onTintColor={COLORS.primary}
                        onCheckColor={COLORS.white}
                        onFillColor={COLORS.primary}
                        value={toggleCheckBox2}
                        onValueChange={() => handleCheckbox("toggleCheckBox2")}
                      />
                    </View>
                  )}
                />
                <List.Item
                  onPress={() => handleCheckbox("toggleCheckBox3")}
                  title={"Everyone"}
                  titleStyle={{
                    color: colors.title,
                  }}
                  rippleColor={colors.borderColor}
                  style={{
                    paddingVertical: 2,
                    marginHorizontal: -15,
                  }}
                  right={() => (
                    <View
                      style={[
                        Platform.OS === "ios" && {
                          transform: [{ scale: 0.75 }],
                        },
                      ]}>
                      <CheckBox
                        tintColors={{ true: COLORS.primary, false: colors.text }}
                        style={{ left: 10 }}
                        boxType="square"
                        tintColor={colors.borderColor}
                        onTintColor={COLORS.primary}
                        onCheckColor={COLORS.white}
                        onFillColor={COLORS.primary}
                        value={toggleCheckBox3}
                        onValueChange={() => handleCheckbox("toggleCheckBox3")}
                      />
                    </View>
                  )}
                />
              </View>

              <View
                style={[
                  styles.infoCard,
                  GlobalStyleSheet.shadow,
                  {
                    backgroundColor: colors.cardBg,
                  },
                ]}>
                <Text
                  style={[
                    styles.cardtitle,
                    {
                      color: colors.text,
                      borderColor: colors.borderColor,
                    },
                  ]}>
                  Age
                </Text>
                <Text style={{ ...FONTS.h6, color: colors.title }}>
                  Between {ageValue[0]} and {ageValue[1]}
                </Text>
                <View>
                  <MultiSlider
                    trackStyle={{
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: "rgba(142,165,200,.3)",
                    }}
                    selectedStyle={{
                      backgroundColor: COLORS.primary,
                    }}
                    values={ageValue}
                    markerStyle={{
                      backgroundColor: COLORS.white,
                      top: 1,
                      height: 16,
                      width: 16,
                      borderWidth: 3,
                      borderColor: COLORS.primary,
                    }}
                    onValuesChange={(val) => setAgeValue(val)}
                    min={18}
                    sliderLength={SIZES.width - 60}
                    max={100}
                  />
                </View>
              </View>

              <View
                style={[
                  styles.infoCard,
                  GlobalStyleSheet.shadow,
                  {
                    backgroundColor: colors.cardBg,
                  },
                ]}>
                <Text
                  style={[
                    styles.cardtitle,
                    {
                      color: colors.text,
                      borderColor: colors.borderColor,
                    },
                  ]}>
                  Distance
                </Text>
                <Text style={{ ...FONTS.h6, color: colors.title }}>Up to {distanceVal[0]} kilometers away</Text>
                <View>
                  <MultiSlider
                    trackStyle={{
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: "rgba(142,165,200,.3)",
                    }}
                    selectedStyle={{
                      backgroundColor: COLORS.primary,
                    }}
                    markerStyle={{
                      backgroundColor: COLORS.white,
                      top: 1,
                      height: 16,
                      width: 16,
                      borderWidth: 3,
                      borderColor: COLORS.primary,
                    }}
                    values={distanceVal}
                    onValuesChange={(val) => setDistanceVal(val)}
                    min={1}
                    sliderLength={SIZES.width - 60}
                    max={100}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
        <View
          style={{
            paddingHorizontal: 45,
            paddingVertical: 35,
          }}>
          <GradientBtn onPress={handleApplyFilters} title={"Apply"} isLoading={isLoading} />
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  infoCard: {
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 15,
  },
  cardtitle: {
    ...FONTS.fontBold,
    ...FONTS.font,
    borderBottomWidth: 1,
    paddingBottom: 8,
    marginBottom: 10,
  },
});

export default Filter;
