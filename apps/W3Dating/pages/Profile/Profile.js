import React from "react";
import {
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import * as Progress from "react-native-progress";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import FeatherIcon from "react-native-vector-icons/Feather";
import DropShadow from "react-native-drop-shadow";
import { COLORS, FONTS, IMAGES } from "../../../../app/constants/theme";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import GradientBtn from "../components/GradientBtn";
import Divider from "../../../../app/components/Dividers/Divider";
import { useSelector } from "react-redux";
import themeContext from "../../../../app/constants/themeContext";
import ToggleStyle5 from "../../../../app/components/Toggles/ToggleStyle5";

const Profile = ({ navigation }) => {
  const user = useSelector((state) => state?.user?.currentUser);
  const [profileStatus, setProfileStatus] = React.useState(40);
  const [profileCircle, setProfileCircle] = React.useState(0.4);
  const [age, setAge] = React.useState(18);
  const theme = useTheme();
  // const { colors } = theme;
  const { colors } = useTheme();
  const { setDarkTheme, setLightTheme } = React.useContext(themeContext);

  const Features = [
    "Unlimited likes",
    "Beeline",
    "Advanced filters",
    "Incognito mode",
    "Travel mode",
    "5 SuperSwipes a week",
    "1 Spotlight a week",
    "Unlimited Extends",
    "Unlimited Rematch",
    "Unlimited Backtrack",
  ];

  const profileData = [
    {
      id: "0",
      title: "Dark Mode",
    },
    {
      id: "1",
      title: "Notifications",
    },
    {
      id: "2",
      title: "Language",
      subtitle: "English - (US)",
    },
    {
      id: "3",
      title: "Location",
    },
    {
      id: "4",
      title: "Terms of Service",
    },
    {
      id: "5",
      title: "Privacy Policy",
    },
  ];

  function calculateAge(dobString) {
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const hasBirthdayPassed =
      today.getMonth() > dob.getMonth() || (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());
    if (!hasBirthdayPassed) {
      age--;
    }

    setAge(age);
  }

  const calculateProfileCompletion = async (profileStatus, totalFields = 12) => {
    if (!Array.isArray(profileStatus)) return 0;
    const uniqueFields = await new Set(profileStatus);
    const completedFields = uniqueFields.size;

    const percentage = await Math.min((completedFields / totalFields) * 100, 100);

    setProfileStatus(Math.round(percentage));
  };

  const calculateProfileCompletionProgress = (profileStatus, totalFields = 12) => {
    if (!Array.isArray(profileStatus) || profileStatus.length === 0) {
      return 0.4;
    }
    const uniqueFields = new Set(profileStatus);
    const completedFields = uniqueFields.size;

    const progress = Math.min(completedFields / totalFields, 1);

    setProfileCircle(Number(progress.toFixed(2)));
  };

  React.useEffect(() => {
    calculateProfileCompletion(user?.profileStatus);
    calculateProfileCompletionProgress(user?.profileStatus);
  }, [user?.profileStatus]);

  React.useEffect(() => {
    calculateAge(user?.dob);
  }, [user?.dob]);
  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.card }}>
        <View style={[GlobalStyleSheet.homeHeader, { backgroundColor: colors.card }]}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={[GlobalStyleSheet.headerBtn, { borderColor: colors.borderColor }]}
          >
            <FeatherIcon color={colors.title} size={22} name={"grid"} />
          </TouchableOpacity>
          <Text
            style={{
              ...FONTS.h5,
              flex: 1,
              textAlign: "center",
              color: colors.title,
            }}
          >
            Profile
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Filter")}
            style={[GlobalStyleSheet.headerBtn, { borderColor: colors.borderColor }]}
          >
            <Image
              style={{
                height: 22,
                width: 22,
                tintColor: colors.title,
              }}
              source={IMAGES.filter}
            />
          </TouchableOpacity>
        </View>
        <ScrollView style={{ backgroundColor: "white" }}>
          {/* <DropShadow
            style={[
              {
                shadowColor: '#000',
                shadowOffset: {
                  width: 4,
                  height: 4,
                },
                shadowOpacity: 0.15,
                shadowRadius: 5,
              },
              Platform.OS === 'ios' && {
                backgroundColor: colors.cardBg,
              },
            ]}> */}
          <View
            style={[
              styles.profileArea,
              {
                backgroundColor: colors.card,
              },
            ]}
          >
            {/* <View style={styles.headerArea}>
                <Text style={{...FONTS.h5, color: colors.title}}>Profile</Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Filter', {user})}
                  style={[
                    GlobalStyleSheet.headerBtn,
                    {borderColor: colors.borderColor},
                  ]}>
                  <Image
                    style={{
                      height: 22,
                      width: 22,
                      tintColor: colors.title,
                    }}
                    source={IMAGES.filter}
                  />
                </TouchableOpacity>
              </View> */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-around",
                marginBottom: 20,
              }}
            >
              <TouchableOpacity onPress={() => navigation.navigate("Settings")} style={styles.actionBtn}>
                <FontAwesome5 color={COLORS.primary} size={22} name={"cog"} />
              </TouchableOpacity>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View style={{ transform: [{ rotate: "180deg" }] }}>
                  <Progress.Circle
                    borderWidth={0}
                    unfilledColor={"#d4e8f2"}
                    color={COLORS.primary}
                    progress={profileCircle}
                    size={130}
                    thickness={5}
                    strokeCap={"round"}
                  />
                </View>
                <Image
                  style={{
                    height: 120,
                    width: 120,
                    borderRadius: 100,
                    position: "absolute",
                  }}
                  source={user?.profilePhotos?.[0]?.url ? { uri: user.profilePhotos[0].url } : IMAGES.userPic}
                />
                <View
                  style={[
                    styles.profileProgress,
                    {
                      borderColor: colors.cardBg,
                    },
                  ]}
                >
                  <Text
                    style={{
                      ...FONTS.font,
                      ...FONTS.fontBold,
                      color: COLORS.white,
                    }}
                  >
                    {profileStatus}%
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate("EditProfile", { user })} style={styles.actionBtn}>
                <FontAwesome5 color={COLORS.primary} size={20} name={"pencil-alt"} />
              </TouchableOpacity>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ ...FONTS.h4, color: colors.title, lineHeight: 22 }}>
                {user?.name} , {age}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <FeatherIcon color={colors.text} size={13} style={{ marginRight: 5, top: 1 }} name="map-pin" />
                <Text style={{ ...FONTS.font, color: colors.text }}>
                  {user?.permanentAddress?.city}, {user?.permanentAddress?.country}
                </Text>
              </View>
            </View>
          </View>
          {/* </DropShadow> */}
          {/* <View style={GlobalStyleSheet.container}>
            <View style={GlobalStyleSheet.row}>
              <View style={GlobalStyleSheet.col50}>
                <DropShadow
                  style={{
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 4,
                      height: 4,
                    },
                    shadowOpacity: 0.15,
                    shadowRadius: 5,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      backgroundColor: colors.cardBg,
                      borderRadius: 10,
                      paddingHorizontal: 12,
                      paddingVertical: 15,
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Image
                      style={{
                        height: 26,
                        width: 26,
                        marginRight: 12,
                        tintColor: COLORS.primary,
                      }}
                      source={IMAGES.sparkle}
                    />
                    <View>
                      <Text
                        style={{
                          ...FONTS.font,
                          ...FONTS.fontBold,
                          color: colors.title,
                        }}
                      >
                        Spotlight
                      </Text>
                      <Text style={{ ...FONTS.font, color: colors.text }}>from 18.50 INR</Text>
                    </View>
                  </TouchableOpacity>
                </DropShadow>
              </View>
              <View style={GlobalStyleSheet.col50}>
                <DropShadow
                  style={{
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 4,
                      height: 4,
                    },
                    shadowOpacity: 0.15,
                    shadowRadius: 5,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      backgroundColor: colors.cardBg,
                      borderRadius: 10,
                      paddingHorizontal: 12,
                      paddingVertical: 15,
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Image
                      style={{
                        height: 26,
                        width: 26,
                        marginRight: 12,
                        tintColor: COLORS.primary,
                      }}
                      source={IMAGES.star}
                    />
                    <View>
                      <Text
                        style={{
                          ...FONTS.font,
                          ...FONTS.fontBold,
                          color: colors.title,
                        }}
                      >
                        SuperSwipe
                      </Text>
                      <Text style={{ ...FONTS.font, color: colors.text }}>from 10.50 INR</Text>
                    </View>
                  </TouchableOpacity>
                </DropShadow>
              </View>
            </View>
          </View> */}

          {/* <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: 15,
              paddingTop: 15,
              paddingBottom: 90,
            }}
          >
            <DropShadow
              style={[
                {
                  shadowColor: "#000",
                  shadowOffset: {
                    width: 4,
                    height: 4,
                  },
                  shadowOpacity: 0.15,
                  shadowRadius: 5,
                  marginRight: 15,
                  borderRadius: 20,
                },
                Platform.OS === "ios" && {
                  backgroundColor: colors.cardBg,
                },
              ]}
            >
              <View
                style={{
                  backgroundColor: colors.cardBg,
                  width: 300,
                  overflow: "hidden",
                  borderRadius: 20,
                }}
              >
                <ImageBackground
                  source={IMAGES.pattern1}
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 25,
                  }}
                >
                  <Text style={{ ...FONTS.h2, color: COLORS.white }}>PREMIUM - {"\n"}PRO</Text>
                  <View
                    style={{
                      position: "absolute",
                      bottom: 10,
                      right: 20,
                      alignItems: "flex-end",
                    }}
                  >
                    <Text
                      style={{
                        ...FONTS.h2,
                        color: COLORS.white,
                        lineHeight: 30,
                      }}
                    >
                      $45.15
                    </Text>
                    <Text
                      style={{
                        ...FONTS.font,
                        fontSize: 16,
                        opacity: 0.8,
                        color: COLORS.white,
                      }}
                    >
                      / month
                    </Text>
                  </View>
                </ImageBackground>
                <View
                  style={{
                    paddingHorizontal: 15,
                    paddingVertical: 20,
                  }}
                >
                  <Text style={[FONTS.h5, { color: colors.title }]}>Features:</Text>
                  <View style={{ marginBottom: 15 }}>
                    {Features.map((data, index) => {
                      return (
                        <View key={index}>
                          <View
                            style={{
                              ...styles.priceListItem,
                              borderColor: colors.borderColor,
                            }}
                          >
                            <FontAwesome5 style={{ marginRight: 8 }} color={COLORS.success} size={14} name="check" />
                            <Text style={{ ...FONTS.font, color: colors.text }}>{data}</Text>
                          </View>
                          <Divider style={{ marginBottom: 0, marginTop: 0 }} dashed />
                        </View>
                      );
                    })}
                  </View>
                  <View style={{ paddingHorizontal: 15, paddingVertical: 10 }}>
                    <GradientBtn title={"Subscribe now"} />
                  </View>
                </View>
              </View>
            </DropShadow>
            <DropShadow
              style={[
                {
                  shadowColor: "#000",
                  shadowOffset: {
                    width: 4,
                    height: 4,
                  },
                  shadowOpacity: 0.15,
                  shadowRadius: 5,
                  marginRight: 15,
                  borderRadius: 20,
                },
                Platform.OS === "ios" && {
                  backgroundColor: colors.cardBg,
                },
              ]}
            >
              <View
                style={{
                  backgroundColor: colors.cardBg,
                  width: 300,
                  borderRadius: 20,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 25,
                    backgroundColor: "#221743",
                  }}
                >
                  <Text style={{ ...FONTS.h2, color: COLORS.white }}>BOOST - {"\n"}BASIC</Text>
                  <View
                    style={{
                      position: "absolute",
                      bottom: 10,
                      right: 20,
                      alignItems: "flex-end",
                    }}
                  >
                    <Text
                      style={{
                        ...FONTS.h2,
                        color: COLORS.white,
                        lineHeight: 30,
                      }}
                    >
                      $25.10
                    </Text>
                    <Text
                      style={{
                        ...FONTS.font,
                        fontSize: 16,
                        opacity: 0.8,
                        color: COLORS.white,
                      }}
                    >
                      / month
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    paddingHorizontal: 15,
                    paddingVertical: 20,
                  }}
                >
                  <Text style={[FONTS.h5, { color: colors.title }]}>Features:</Text>
                  <View style={{ marginBottom: 15 }}>
                    {Features.map((data, index) => {
                      return (
                        <View key={index}>
                          <View
                            style={{
                              ...styles.priceListItem,
                              borderColor: colors.borderColor,
                            }}
                          >
                            <FontAwesome5 style={{ marginRight: 8 }} color={COLORS.success} size={14} name="check" />
                            <Text style={{ ...FONTS.font, color: colors.text }}>{data}</Text>
                          </View>
                          <Divider style={{ marginBottom: 0, marginTop: 0 }} dashed />
                        </View>
                      );
                    })}
                  </View>
                  <View style={{ paddingHorizontal: 15, paddingVertical: 10 }}>
                    <GradientBtn title={"Subscribe now"} />
                  </View>
                </View>
              </View>
            </DropShadow>
          </ScrollView> */}
          <View style={{ backgroundColor: colors.card }}>
            <View style={[GlobalStyleSheet.container]}>
              <View>
                {profileData.map((data, index) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={0.5}
                      key={index}
                      style={{
                        height: 45,
                        borderRadius: 30,
                        borderWidth: 1,
                        borderColor: "#CECECE",
                        marginBottom: 10,
                        paddingHorizontal: 20,
                        alignItems: "center",
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: theme.dark ? colors.title : "#141414" }}>
                        {data.title}{" "}
                        <Text style={{ ...FONTS.font, fontSize: 14, color: "#999999" }}>{data.subtitle}</Text>
                      </Text>
                      {data.id === "0" ? (
                        <ToggleStyle5
                          active={theme.dark}
                          onToggle={(value) => {
                            if (value) {
                              setLightTheme();
                            } else {
                              setDarkTheme();
                            }
                          }}
                        />
                      ) : (
                        <FeatherIcon color={theme.dark ? colors.title : "#141414"} size={20} name={"chevron-right"} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 10,
                  paddingHorizontal: 10,
                  paddingLeft: 5,
                  marginTop: 5,
                }}
              >
                <View style={{ width: "50%" }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("OnBoarding")}
                    activeOpacity={0.5}
                    style={{
                      width: "100%",
                      borderRadius: 40,
                      backgroundColor: theme?.dark ? "#F5F5F520" : "#F5F5F5",
                      height: 45,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: theme?.dark ? COLORS.white : "#141414" }}>
                      Delete Account
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={{ width: "50%" }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("OnBoarding")}
                    activeOpacity={0.5}
                    style={{
                      width: "100%",
                      borderRadius: 40,
                      //backgroundColor:'#F5F5F5',
                      borderWidth: 1,
                      borderColor: COLORS.primary,
                      height: 45,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text style={{ ...FONTS.fontSemiBold, fontSize: 16, color: COLORS.primary }}>Logout</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  headerArea: {
    flexDirection: "row",
    paddingTop: 15,
    paddingBottom: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  actionBtn: {
    height: 50,
    width: 50,
    borderRadius: 50,
    backgroundColor: COLORS.primayLight,
    alignItems: "center",
    justifyContent: "center",
  },
  profileArea: {
    paddingBottom: 10,
    paddingHorizontal: 15,
  },
  profileProgress: {
    position: "absolute",
    bottom: -10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
    borderWidth: 2,
  },
  priceListItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
});

export default Profile;
