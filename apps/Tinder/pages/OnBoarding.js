import React from "react";
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { COLORS, FONTS, IMAGES } from "../../../app/constants/theme";
import * as services from "../../../services/auth";

const OnBoarding = ({ navigation }) => {
  const handleGoogleSignIn = async () => {
    try {
      await services.loginWithGoogle(null);
      navigation.navigate("FirstName");
    } catch (error) {
      console.error("Google Login Error", error);
    }
  };

  const handleFacebookSignIn = async () => {
    try {
      await services.loginWithFacebook(null);
      navigation.navigate("FirstName");
    } catch (error) {
      console.error("Facebook Login Error", error);
    }
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}>
      <LinearGradient
        colors={["#ff864e", "#ea3d85"]}
        style={{
          flex: 1,
        }}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}>
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 40,
            }}>
            <Image
              style={{
                height: 35,
                marginBottom: 20,
                resizeMode: "contain",
              }}
              source={IMAGES.tinderLogo}
            />
            <Text
              style={{
                ...FONTS.font,
                fontSize: 16,
                color: COLORS.white,
                textAlign: "center",
              }}>
              Join us with other millions of people and find your best matches.
            </Text>
          </View>
          <View
            style={{
              paddingHorizontal: 35,
              paddingVertical: 40,
            }}>
            <TouchableOpacity
              onPress={handleGoogleSignIn}
              style={{
                backgroundColor: "rgba(255,255,255,.15)",
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "center",
                height: 55,
                borderRadius: 30,
                marginBottom: 10,
              }}>
              <View
                style={{
                  backgroundColor: COLORS.white,
                  height: 46,
                  width: 46,
                  position: "absolute",
                  left: 4,
                  borderRadius: 40,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Image
                  style={{
                    height: 22,
                    width: 22,
                  }}
                  source={IMAGES.google}
                />
              </View>
              <Text style={{ ...FONTS.fontLg, color: COLORS.white }}>Sign in with Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleFacebookSignIn}
              style={{
                backgroundColor: "#305CCD",
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "center",
                height: 55,
                borderRadius: 30,
                marginBottom: 10,
              }}>
              <View
                style={{
                  backgroundColor: "rgba(255,255,255,.15)",
                  height: 46,
                  width: 46,
                  position: "absolute",
                  left: 4,
                  borderRadius: 40,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Image
                  style={{
                    height: 20,
                    width: 18,
                    tintColor: COLORS.white,
                  }}
                  source={IMAGES.fb}
                />
              </View>
              <Text style={{ ...FONTS.fontLg, color: COLORS.white }}>Sign in with Facebook</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate("PhoneNumber")}
              style={{
                backgroundColor: "rgba(255,255,255,1)",
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "center",
                height: 55,
                borderRadius: 30,
                marginBottom: 10,
              }}>
              <View
                style={{
                  height: 35,
                  width: 46,
                  position: "absolute",
                  left: 8,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRightWidth: 1,
                  borderColor: COLORS.borderColor,
                }}>
                <Image
                  style={{
                    height: 22,
                    width: 22,
                  }}
                  source={IMAGES.telephone}
                />
              </View>
              <Text style={{ ...FONTS.fontLg, color: COLORS.title }}>Sign in with phone No.</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default OnBoarding;
