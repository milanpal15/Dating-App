import React, { useRef, useState } from "react";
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
import { List } from "react-native-paper";
import uuid from "react-native-uuid";
import FeatherIcon from "react-native-vector-icons/Feather";
import { launchImageLibrary } from "react-native-image-picker";
import RBSheet from "react-native-raw-bottom-sheet";
import Header from "../../../../app/layout/Header";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import { COLORS, FONTS, IMAGES, SIZES } from "../../../../app/constants/theme";
import InterestsSheet from "../components/IntrestSheet";
import RelationshipGoalsSheet from "../components/RelationshipGoalsSheet";
import SexualOrientationSheet from "../components/SexualOrientationSheet";
import storage from "@react-native-firebase/storage";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../../../redux/Actions";
import LanguageSheet from "../components/LanguageSheet";
import AboutSheet from "../components/AboutSheet";

const EditProfile = ({ navigation }) => {
  const user = useSelector((state) => state?.user?.currentUser);
  const { colors } = useTheme();
  const genderData = [
    "Long-term partner",
    "Long-term, open to short",
    "Short-term, open to long",
    "Short-term fun",
    "New friends",
    "Stil figuring it out",
  ];
  const profileSheet = useRef();
  const sheetRef = useRef();
  const languageSheet = useRef();
  const aboutSheet = useRef();
  const dispatch = useDispatch();

  const [imageData, setImageData] = useState(user?.profilePhotos || []);
  const [sheetType, setSheetType] = useState("");
  const [loader, setLoader] = useState(null);
  const [lookingFor, setuserLookingFor] = useState(genderData[user?.preferences?.lookingFor]);

  React.useEffect(() => {
    if (user?.profilePhotos) {
      setImageData(user?.profilePhotos);
    }
  }, [user]);

  const uploadToFirestore = async (base64Image, fileName, asset) => {
    try {
      const uniqueFileName = `${uuid.v4()}_${fileName}`;
      const storagePath = `profile-photos/${uniqueFileName}`;
      const storageRef = await storage().ref(storagePath);

      const task = await storageRef.putString(base64Image, "base64", {
        contentType: "image/jpeg",
      });

      await task;

      const url = await storageRef.getDownloadURL();
      const finalImageDataArray = await imageData.concat([
        {
          id: uuid.v4(),
          image: asset?.uri,
          url,
          fileName,
        },
      ]);

      setLoader(null);
      await setImageData(() => finalImageDataArray);

      if (finalImageDataArray?.length === 0) {
        ToastAndroid.show("Please upload atleast one photo", ToastAndroid.SHORT);
        return;
      }
      const profilePhotos = await finalImageDataArray?.map((item, index) => ({
        url: item?.url,
        order: finalImageDataArray?.length + 1,
        isProfilePhoto: index === 0,
      }));
      try {
        await dispatch(
          Actions?.updateCurrentUser({
            profilePhotos,
          }),
        );
        ToastAndroid.show("Photos Submitted Successfully", ToastAndroid.SHORT);
      } catch (error) {
        ToastAndroid.show("Photos Submit Error", ToastAndroid.SHORT);
      }
    } catch (error) {
      console.error("Error uploading image to Firebase:", error);
    }
  };

  const UploadFile = async (loader) => {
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
                setLoader(loader);
                const asset = response.assets[0];
                const base64Image = asset.base64;
                const fileName = asset.fileName || `image_${Date.now()}.jpg`;

                if (base64Image) {
                  uploadToFirestore(base64Image, fileName, asset).catch((error) => {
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

  const removeImageItem = async (index) => {
    const newImageData = [...imageData.slice(0, index), ...imageData.slice(index + 1, imageData.length)];
    await setImageData(newImageData);
    const profilePhotos = await newImageData?.map((item, index) => ({
      url: item?.url,
      order: newImageData?.length + 1,
      isProfilePhoto: index === 0,
    }));
    await dispatch(
      Actions?.updateCurrentUser({
        profilePhotos,
      }),
    );
    ToastAndroid.show("Photos Adjusted Successfully", ToastAndroid.SHORT);
  };

  return (
    <>
      <InterestsSheet sheetRef={profileSheet} />
      <LanguageSheet sheetRef={languageSheet} />
      <AboutSheet sheetRef={aboutSheet} />

      <RBSheet
        ref={sheetRef}
        height={sheetType === "about" ? 380 : 480}
        openDuration={100}
        closeOnDragDown={true}
        customStyles={{
          wrapper: {},
          container: {
            backgroundColor: colors.cardBg,
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
          },
          draggableIcon: {
            marginTop: 5,
            marginBottom: 0,
            height: 5,
            width: 90,
            backgroundColor: colors.borderColor,
          },
        }}
      >
        {sheetType == "relation" ? (
          <RelationshipGoalsSheet user={user} sheetRef={sheetRef} setuserLookingFor={setuserLookingFor} />
        ) : sheetType == "orientation" ? (
          <SexualOrientationSheet />
        ) : (
          <></>
        )}
      </RBSheet>

      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.background,
        }}
      >
        <Header
          leftIcon={"back"}
          title={"Edit Profile"}
          titleLeft
          backAction={() => navigation.navigate("DrawerNavigation")}
        />

        <ScrollView>
          <View style={GlobalStyleSheet.container}>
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
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[0] ? (
                    <>
                      <Image
                        source={{ uri: imageData[0].url }}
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
                  style={[
                    styles.imageBox,
                    {
                      borderColor: colors.borderColor,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[1] ? (
                    <>
                      <Image
                        source={{ uri: imageData[1].url }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => removeImageItem(1)}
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
                  style={[
                    styles.imageBox,
                    {
                      borderColor: colors.borderColor,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[2] ? (
                    <>
                      <Image
                        source={{ uri: imageData[2].url }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => removeImageItem(2)}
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
                  style={[
                    styles.imageBox,
                    {
                      borderColor: colors.borderColor,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[3] ? (
                    <>
                      <Image
                        source={{ uri: imageData[3].url }}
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
                  style={[
                    styles.imageBox,
                    {
                      borderColor: colors.borderColor,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[4] ? (
                    <>
                      <Image
                        source={{ uri: imageData[4].url }}
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: SIZES.radius,
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => removeImageItem(4)}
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
                  style={[
                    styles.imageBox,
                    {
                      borderColor: colors.borderColor,
                      backgroundColor: colors.cardBg,
                    },
                  ]}
                >
                  {imageData[5] ? (
                    <>
                      <Image
                        source={{ uri: imageData[5].url }}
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

            <View
              style={[
                GlobalStyleSheet.card,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderColor,
                  paddingBottom: 5,
                  marginTop: 25,
                },
              ]}
            >
              <Text
                style={{
                  ...FONTS.font,
                  ...FONTS.fontBold,
                  color: colors.title,
                  paddingBottom: 8,
                  marginBottom: 5,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderColor,
                }}
              >
                Interests
              </Text>
              <List.Item
                onPress={() => {
                  profileSheet.current.open();
                }}
                style={{
                  marginHorizontal: -15,
                }}
                titleStyle={{ ...FONTS.font, fontSize: 16, color: colors.text }}
                title={user?.interests?.map((interest) => interest?.title).join(", ") || "Add Interests"}
              />
            </View>
            <View
              style={[
                GlobalStyleSheet.card,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderColor,
                  paddingBottom: 5,
                },
              ]}
            >
              <Text
                style={{
                  ...FONTS.font,
                  ...FONTS.fontBold,
                  color: colors.title,
                  paddingBottom: 8,
                  marginBottom: 5,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderColor,
                }}
              >
                Relationship Goals
              </Text>
              <List.Item
                onPress={() => {
                  setSheetType("relation");
                  sheetRef.current.open();
                }}
                style={{
                  marginHorizontal: -15,
                }}
                right={() => <FeatherIcon size={18} color={colors.text} name="chevron-right" />}
                titleStyle={{ ...FONTS.font, fontSize: 16, color: colors.text }}
                title={lookingFor || "Long-term partner"}
              />
            </View>
            <View
              style={[
                GlobalStyleSheet.card,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderColor,
                  paddingBottom: 5,
                },
              ]}
            >
              <Text
                style={{
                  ...FONTS.font,
                  ...FONTS.fontBold,
                  color: colors.title,
                  paddingBottom: 8,
                  marginBottom: 5,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderColor,
                }}
              >
                Language I Know
              </Text>
              <List.Item
                onPress={() => {
                  languageSheet.current.open();
                }}
                style={{
                  marginHorizontal: -15,
                }}
                titleStyle={{ ...FONTS.font, fontSize: 16, color: colors.text }}
                title={user?.languagesSpoken?.map((language) => language).join(", ") || "Add Languages"}
              />
            </View>
            <View
              style={[
                GlobalStyleSheet.card,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderColor,
                  paddingBottom: 5,
                },
              ]}
            >
              <Text
                style={{
                  ...FONTS.font,
                  ...FONTS.fontBold,
                  color: colors.title,
                  paddingBottom: 8,
                  marginBottom: 5,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderColor,
                }}
              >
                About
              </Text>
              <List.Item
                style={{
                  marginHorizontal: -15,
                }}
                right={() => (
                  <TouchableOpacity
                    onPress={() => {
                      aboutSheet.current.open();
                    }}
                  >
                    <FeatherIcon size={18} color={colors.text} name="edit" />
                  </TouchableOpacity>
                )}
                titleStyle={{ ...FONTS.font, fontSize: 16, color: colors.text }}
                title={user?.about}
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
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

export default EditProfile;
