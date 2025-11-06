import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  PermissionsAndroid,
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
import { launchImageLibrary } from "react-native-image-picker";
import uuid from "react-native-uuid";
import FeatherIcon from "react-native-vector-icons/Feather";
import { GlobalStyleSheet } from "../../../app/constants/StyleSheet";
import { COLORS, FONTS, IMAGES, SIZES } from "../../../app/constants/theme";
import GradientBtn from "./components/GradientBtn";
import * as services from "../../../services/user";
import storage from "@react-native-firebase/storage";
// import auth from '@react-native-firebase/auth';

const RecentPics = ({ navigation, route }) => {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [loader, setLoader] = useState(null);

  const [imageData, setImageData] = useState([]);

  const uploadToFirestore = async (base64Image, fileName) => {
    try {
      const uniqueFileName = `${uuid.v4()}_${fileName}`;
      const storagePath = `profile-photos/${uniqueFileName}`;
      const storageRef = await storage().ref(storagePath);

      const task = await storageRef.putString(base64Image, "base64", {
        contentType: "image/jpeg",
      });

      await task;

      const downloadUrl = await storageRef.getDownloadURL();
      setLoader(null);
      return downloadUrl;
    } catch (error) {
      console.error("Error uploading image to Firebase:", error);
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE, {
          title: "Storage Permission Required",
          message: "This app needs access to your storage to select images.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        });

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          return true;
        } else {
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // iOS permissions are configured in Info.plist
  };

  const UploadFile = async (loaderIndex) => {
    try {
      if (Platform.OS === "ios") {
        let options = {
          mediaType: "photo",
          maxWidth: 200,
          maxHeight: 200,
          quality: 1,
        };
        launchImageLibrary(options, (response) => {
          if (!response.didCancel) {
            setImageData([...imageData, { id: uuid.v4(), image: response.assets[0].uri }]);
          }
        });
      } else {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        ]).then((result) => {
          if (result["android.permission.CAMERA"] && result["android.permission.READ_EXTERNAL_STORAGE"] === "granted") {
            let options = {
              mediaType: "photo",
              maxWidth: 600,
              maxHeight: 600,
              quality: 1,
              includeBase64: true,
            };
            launchImageLibrary(options, (response) => {
              if (!response.didCancel && response.assets && response.assets.length > 0) {
                setLoader(loaderIndex);
                const asset = response.assets[0];
                const base64Image = asset.base64;
                const fileName = asset.fileName || `image_${Date.now()}.jpg`;

                if (base64Image) {
                  uploadToFirestore(base64Image, fileName)
                    .then((url) => {
                      setImageData((prevImageData) => [
                        ...prevImageData,
                        {
                          id: uuid.v4(),
                          image: response.assets[0].uri,
                          url,
                          fileName,
                        },
                      ]);
                    })
                    .catch((error) => {
                      console.error("Error uploading to Firestore:", error);
                    });
                } else {
                  console.warn("No Base64 data found");
                }
              }
            });
          }
        });
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const removeImageItem = (index) => {
    setImageData([...imageData.slice(0, index), ...imageData.slice(index + 1, imageData.length)]);
  };

  const handleNext = async () => {
    if (imageData?.length === 0) {
      ToastAndroid.show("Please upload atleast one photo", ToastAndroid.SHORT);
      return;
    }
    setIsLoading(true);
    const profilePhotos = imageData?.map((item, index) => ({
      url: item?.url,
      order: (item.order || 0) + 1,
      isProfilePhoto: index === 0,
    }));

    try {
      await services.updateUser({
        profilePhotos,
        onboardingStage: 8,
        profileStatus: [
          "phone-number",
          "name",
          "date-of-birth",
          "gender",
          "preference-gender",
          "relationship-goals",
          "permanent-address",
          "profile-photos",
        ],
      });
      setIsLoading(false);
      navigation.navigate("DrawerNavigation");
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Photos Submit Error", ToastAndroid.SHORT);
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
              onPress={() => navigation.goBack()}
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
            <Text style={{ ...FONTS.h3, color: colors.title, marginBottom: 20 }}>Add your recent pics</Text>

            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
              }}
            >
              <View style={GlobalStyleSheet.col66}>
                <TouchableOpacity
                  onPress={() => UploadFile(0)}
                  activeOpacity={0.9}
                  style={[
                    styles.imageBox,
                    {
                      height: SIZES.width / 1.8,
                      borderColor: colors.borderColor,
                    },
                  ]}
                >
                  {imageData[0] ? (
                    <>
                      <Image
                        source={imageData[0].image ? { uri: imageData[0].image } : imageData[0].imagePath}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(0)}
                        activeOpacity={0.8}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 0 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="large" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="image" color={colors.borderColor} size={45} />
                  )}
                </TouchableOpacity>
              </View>
              <View style={GlobalStyleSheet.col33}>
                <TouchableOpacity
                  onPress={() => UploadFile(1)}
                  activeOpacity={0.9}
                  style={[styles.imageBox, { borderColor: colors.borderColor }]}
                >
                  {imageData[1] ? (
                    <>
                      <Image
                        source={{ uri: imageData[1].image }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(1)}
                        activeOpacity={0.8}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 1 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="plus" color={colors.borderColor} size={40} />
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => UploadFile(2)}
                  activeOpacity={0.9}
                  style={[styles.imageBox, { borderColor: colors.borderColor }]}
                >
                  {imageData[2] ? (
                    <>
                      <Image
                        source={{ uri: imageData[2].image }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(2)}
                        activeOpacity={0.8}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 2 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="plus" color={colors.borderColor} size={40} />
                  )}
                </TouchableOpacity>
              </View>
              <View style={GlobalStyleSheet.col33}>
                <TouchableOpacity
                  onPress={() => UploadFile(3)}
                  activeOpacity={0.9}
                  style={[styles.imageBox, { borderColor: colors.borderColor }]}
                >
                  {imageData[3] ? (
                    <>
                      <Image
                        source={{ uri: imageData[3].image }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(3)}
                        activeOpacity={0.8}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 3 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="plus" color={colors.borderColor} size={40} />
                  )}
                </TouchableOpacity>
              </View>
              <View style={GlobalStyleSheet.col33}>
                <TouchableOpacity
                  onPress={() => UploadFile(4)}
                  activeOpacity={0.9}
                  style={[styles.imageBox, { borderColor: colors.borderColor }]}
                >
                  {imageData[4] ? (
                    <>
                      <Image
                        source={{ uri: imageData[4].image }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => removeImageItem(4)}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 4 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="plus" color={colors.borderColor} size={40} />
                  )}
                </TouchableOpacity>
              </View>
              <View style={GlobalStyleSheet.col33}>
                <TouchableOpacity
                  onPress={() => UploadFile(5)}
                  activeOpacity={0.9}
                  style={[styles.imageBox, { borderColor: colors.borderColor }]}
                >
                  {imageData[5] ? (
                    <>
                      <Image
                        source={{ uri: imageData[5].image }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(5)}
                        activeOpacity={0.8}
                        style={{
                          height: 25,
                          width: 25,
                          borderRadius: 20,
                          position: "absolute",
                          top: 8,
                          right: 8,
                          zIndex: 1,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: COLORS.danger,
                        }}
                      >
                        <FeatherIcon name="x" size={16} color={COLORS.white} />
                      </TouchableOpacity>
                    </>
                  ) : loader === 5 ? (
                    <View style={GlobalStyleSheet.spinner}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : (
                    <FeatherIcon name="plus" color={colors.borderColor} size={40} />
                  )}
                </TouchableOpacity>
              </View>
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

const styles = StyleSheet.create({
  imageBox: {
    flex: 1,
    borderWidth: 1.3,
    marginVertical: 5,
    borderRadius: SIZES.radius,
    borderStyle: "dashed",
    minHeight: SIZES.width / 3.5,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
});

export default RecentPics;
