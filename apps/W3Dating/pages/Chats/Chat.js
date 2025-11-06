import React from "react";
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import { SvgXml } from "react-native-svg";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import { COLORS, FONTS, ICONS, IMAGES } from "../../../../app/constants/theme";
import { useSelector } from "react-redux";
import database from "@react-native-firebase/database";
import FeatherIcon from "react-native-vector-icons/Feather";

const Chat = ({ navigation }) => {
  const { colors } = useTheme();
  const currentUser = useSelector((state) => state?.user?.currentUser);
  const chatUsers = useSelector((state) => state?.user?.chatUsers);
  const [chatProfiles, setChatProfiles] = React.useState([]);

  React.useEffect(() => {
    if (currentUser?.uid) {
      const chatProfilesRef = database().ref(`messages/chatProfiles/${currentUser?.uid}`);

      const onValueChange = chatProfilesRef.on("value", (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const profiles = Object.keys(data)
            .map((key) => ({
              id: key,
              uid: key,
              ...data[key],
            }))
            .filter(
              (profile) =>
                typeof profile.id === "string" && typeof profile.image === "string" && typeof profile.name === "string",
            );
          setChatProfiles(profiles);
        } else {
          setChatProfiles([]);
        }
      });
      return () => chatProfilesRef.off("value");
    }
  }, [currentUser?.uid]);

  const calculateTimeAgo = (createdAt) => {
    const now = new Date();
    const messageTime = new Date(createdAt);
    const diffInSeconds = Math.floor((now - messageTime) / 1000);

    if (diffInSeconds < 60) {
      return "just now";
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} hr${diffInHours > 1 ? "s" : ""} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) {
      return "yesterday";
    }
    if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
      return `${diffInWeeks} week${diffInWeeks > 1 ? "s" : ""} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;
    }

    const diffInYears = Math.floor(diffInMonths / 12);
    return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
  };

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={GlobalStyleSheet.homeHeader}>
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
            Chats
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
        <ScrollView>
          <View style={GlobalStyleSheet.container}>
            <Text style={{ ...FONTS.h6, color: colors.title }}>New Matches</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: 15,
            }}
          >
            {chatUsers?.map((data, index) => {
              if (data.length !== 0) {
                return (
                  <React.Fragment key={index}>
                    {index === 0 && (
                      <TouchableOpacity
                        style={{
                          alignItems: "center",
                          marginRight: 18,
                        }}
                      >
                        <View
                          style={{
                            height: 60,
                            width: 60,
                            borderRadius: 60,
                            borderWidth: 3,
                            borderColor: COLORS.primary,
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: 3,
                          }}
                        >
                          <Image
                            style={{
                              height: 56,
                              width: 56,
                              borderRadius: 50,
                            }}
                            source={{ uri: data?.profilePhotos[0]?.url }}
                          />
                          <View
                            style={{
                              height: 56,
                              width: 56,
                              borderRadius: 56,
                              position: "absolute",
                              backgroundColor: "rgba(0,0,0,.5)",
                            }}
                          />
                          <View
                            style={{
                              height: 35,
                              width: 35,
                              borderRadius: 40,
                              backgroundColor: COLORS.primary,
                              position: "absolute",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Text
                              style={{
                                ...FONTS.font,
                                ...FONTS.fontBold,
                                color: COLORS.white,
                              }}
                            >
                              {chatUsers?.length}
                            </Text>
                          </View>
                        </View>
                        <Text
                          style={{
                            ...FONTS.font,
                            ...FONTS.fontBold,
                            color: colors.title,
                          }}
                        >
                          {chatUsers?.length} Likes
                        </Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      onPress={() => navigation.navigate("SingleChat", { data })}
                      style={{
                        alignItems: "center",
                        marginRight: 18,
                      }}
                    >
                      <View
                        style={{
                          marginBottom: 3,
                        }}
                      >
                        <Image
                          style={{
                            height: 60,
                            width: 60,
                            borderRadius: 60,
                          }}
                          source={{ uri: data.profilePhotos[0].url }}
                        />
                      </View>
                      <Text
                        style={{
                          ...FONTS.font,
                          ...FONTS.fontBold,
                          color: colors.title,
                        }}
                      >
                        {data.name}
                      </Text>
                    </TouchableOpacity>
                  </React.Fragment>
                );
              }
            })}
          </ScrollView>

          <View style={[GlobalStyleSheet.container, { marginTop: 10 }]}>
            <Text style={{ ...FONTS.h6, color: colors.title }}>Messages</Text>
          </View>
          <View style={{ marginBottom: 80 }}>
            {chatProfiles?.map((data, index) => {
              return (
                <TouchableOpacity
                  onPress={() => navigation.navigate("SingleChat", { data })}
                  key={index}
                  style={{
                    flexDirection: "row",
                    paddingHorizontal: 15,
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      marginRight: 12,
                    }}
                  >
                    {data?.active === true && (
                      <View
                        style={{
                          height: 16,
                          width: 16,
                          borderRadius: 9,
                          backgroundColor: COLORS.success,
                          position: "absolute",
                          zIndex: 1,
                          bottom: -2,
                          left: 1,
                          borderWidth: 2,
                          borderColor: colors.cardBg,
                        }}
                      />
                    )}
                    <Image
                      style={{
                        height: 55,
                        width: 55,
                        borderRadius: 60,
                      }}
                      source={{ uri: data?.image }}
                    />
                  </View>
                  <View
                    style={{
                      paddingVertical: 16,
                      borderBottomWidth: 1,
                      borderColor: colors.borderColor,
                      flex: 1,
                      paddingRight: 15,
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      {data.messageReceivedSeen == false && (
                        <View
                          style={{
                            height: 8,
                            width: 8,
                            borderRadius: 5,
                            marginRight: 6,
                            marginBottom: 3,
                            backgroundColor: COLORS.primary,
                          }}
                        />
                      )}
                      <Text style={{ ...FONTS.h6, color: colors.title }}>{data?.name}</Text>
                    </View>
                    <Text numberOfLines={1} style={{ ...FONTS.font, color: colors.text }}>
                      {data?.lastMsg}
                    </Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text
                      style={{
                        ...FONTS.fontXs,
                        color: colors.text,
                        marginBottom: 8,
                      }}
                    >
                      {calculateTimeAgo(data.date)}
                    </Text>
                    {data?.receiverId !== currentUser?.uid && (data.status === "sent" || data.status === "seen") && (
                      <View
                        style={[
                          {
                            height: 18,
                            width: 18,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: "#BBB6D0",
                            alignItems: "center",
                            justifyContent: "center",
                          },
                          data.status === "seen" && {
                            backgroundColor: COLORS.primayLight,
                            borderColor: COLORS.primayLight,
                          },
                        ]}
                      >
                        <SvgXml
                          height={12}
                          width={12}
                          stroke={data.messageSeen ? COLORS.primary : "#BBB6D0"}
                          xml={ICONS.check}
                        />
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default Chat;
