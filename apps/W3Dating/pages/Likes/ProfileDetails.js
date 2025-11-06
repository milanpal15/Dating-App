import React from "react";
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useNavigation, useTheme } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import FeatherIcon from "react-native-vector-icons/Feather";
import Header from "../../../../app/layout/Header";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import { COLORS, FONTS, IMAGES, SIZES } from "../../../../app/constants/theme";

const ProfileDetails = ({ route }) => {
  const { colors } = useTheme();
  const { item } = route.params;

  const navigation = useNavigation();

  const intrestData = [
    {
      icon: "camera",
      title: "Photography",
    },
    {
      icon: "music",
      title: "Music",
    },
    {
      icon: "book",
      title: "Study",
    },
    {
      icon: "film",
      title: "Movies",
    },
    {
      icon: "instagram",
      title: "Instagram",
    },
    {
      icon: "map-pin",
      title: "Travelling",
    },
  ];

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}
    >
      <Header leftIcon={"back"} title={"Recommendation"} titleLeft />
      <ScrollView>
        <View style={GlobalStyleSheet.container}>
          <View style={{ marginBottom: 15, marginHorizontal: -5 }}>
            <Image
              style={{
                width: "100%",
                height: undefined,
                aspectRatio: 1 / 1.3,
                borderRadius: SIZES.radius,
              }}
              source={{ uri: item.profilePhoto || item?.profilePhotos?.[0]?.url }}
            />
            <LinearGradient
              colors={["rgba(0,0,0,0)", "rgba(0,0,0,0)", "rgba(0,0,0,.7)"]}
              style={{
                position: "absolute",
                height: "100%",
                width: "100%",
                top: 0,
                borderRadius: 10,
                paddingHorizontal: 18,
                paddingVertical: 25,
                justifyContent: "flex-end",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ ...FONTS.h6, color: COLORS.white }}>
                    {item.name}, {item.age}
                  </Text>
                  {/* <Text style={{ ...FONTS.font, color: COLORS.white, opacity: 0.75 }} numberOfLines={1}>
                    {item.about}
                  </Text> */}
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 }}>
                    <Image
                      style={{
                        height: 14,
                        width: 12,
                        resizeMode: "contain",
                        tintColor: COLORS.primary,
                      }}
                      source={IMAGES.pin2}
                    />
                    <Text style={{ ...FONTS.font, color: COLORS.white, opacity: 0.75 }} numberOfLines={1}>
                      {item?.permanentAddress?.city},{item?.permanentAddress?.country}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => navigation.navigate("SingleChat", { data: item })}
                  style={{
                    height: 50,
                    width: 50,
                    borderRadius: 50,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: COLORS.primary,
                  }}
                >
                  <Image style={{ height: 28, width: 28, top: 1, tintColor: COLORS.white }} source={IMAGES.chat3} />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View
              style={{
                position: "absolute",
                top: 15,
                left: 15,
                backgroundColor: "rgba(0,0,0,.8)",
                borderRadius: 20,
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 10,
                paddingVertical: 3,
              }}
            >
              <View
                style={{
                  height: 8,
                  width: 8,
                  backgroundColor: COLORS.success,
                  borderRadius: 8,
                  marginRight: 6,
                }}
              />
              <Text style={{ ...FONTS.fontSm, color: COLORS.white, top: -1 }}>Recently active</Text>
            </View>
            <View
              style={{
                position: "absolute",
                top: 15,
                right: 6,
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 10,
                paddingVertical: 3,
              }}
            >
              <TouchableOpacity>
                <Image style={{ height: 28, width: 28, top: 1, tintColor: COLORS.primary }} source={IMAGES.save} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ paddingHorizontal: 8 }}>
            <Text style={{ ...FONTS.h6, fontSize: 15, color: colors.title, marginBottom: 2 }}>About Me</Text>
            <Text style={{ ...FONTS.font, color: colors.textLight, lineHeight: 18, marginBottom: 15 }}>
              {item?.about}
            </Text>
            <Text style={{ ...FONTS.h6, fontSize: 15, color: colors.title, marginBottom: 4 }}>My basics</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 8,
              }}
            >
              {intrestData.map((data, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={{
                      backgroundColor: "rgba(0,0,0,0.03)",
                      marginRight: 8,
                      marginBottom: 8,
                      flexDirection: "row",
                      alignItems: "center",
                      borderWidth: 1,
                      borderColor: colors.borderColor,
                      borderRadius: 30,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                    }}
                  >
                    <FeatherIcon color={colors.textLight} size={14} style={{ marginRight: 6 }} name={data.icon} />
                    <Text style={{ ...FONTS.font, color: colors.title, top: -1 }}>{data.title}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={{ ...FONTS.h6, fontSize: 15, color: colors.title, marginBottom: 4 }}>My Interests</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 8,
              }}
            >
              {item?.interests?.map((data, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={{
                      backgroundColor: "rgba(0,0,0,0.03)",
                      marginRight: 8,
                      marginBottom: 8,
                      flexDirection: "row",
                      alignItems: "center",
                      borderWidth: 1,
                      borderColor: colors.borderColor,
                      borderRadius: 30,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                    }}
                  >
                    <FeatherIcon color={colors.textLight} size={14} style={{ marginRight: 6 }} name={data.icon} />
                    <Text style={{ ...FONTS.font, color: colors.title, top: -1 }}>{data.title}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={{ ...FONTS.h6, fontSize: 15, color: colors.title, marginBottom: 4 }}>Languages</Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginBottom: 8,
              }}
            >
              {item?.languagesSpoken?.map((data, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={{
                      backgroundColor: "rgba(0,0,0,0.03)",
                      marginRight: 8,
                      marginBottom: 8,
                      flexDirection: "row",
                      alignItems: "center",
                      borderWidth: 1,
                      borderColor: colors.borderColor,
                      borderRadius: 30,
                      paddingHorizontal: 12,
                      paddingVertical: 4,
                    }}
                  >
                    <Image
                      style={{ height: 14, width: 14, resizeMode: "contain", marginRight: 6 }}
                      source={IMAGES.messages}
                      tintColor={colors.textLight}
                    />
                    <Text style={{ ...FONTS.font, color: colors.title, top: -1 }}>{data}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileDetails;
