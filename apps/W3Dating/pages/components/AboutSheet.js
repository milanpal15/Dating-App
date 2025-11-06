import React from "react";
import { Text, ToastAndroid, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import { FONTS } from "../../../../app/constants/theme";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import CustomInput from "../../../../app/components/Input/CustomInput";
import GradientBtn from "./GradientBtn";
import * as Actions from "../../../../redux/Actions";
import { useDispatch, useSelector } from "react-redux";
import RBSheet from "react-native-raw-bottom-sheet";

const AboutSheet = ({ sheetRef }) => {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state?.user?.currentUser);
  const [about, setAbout] = React.useState(currentUser?.about);
  const [isLoading, setIsLoading] = React.useState(false);

  const addProfileStatusFields = async (profileStatus, fieldsToAdd) => {
    const updatedStatus = await [...new Set([...profileStatus, ...fieldsToAdd])];
    return updatedStatus;
  };

  const handleSavePress = async () => {
    if (about?.length <= 10) {
      ToastAndroid.show("Please enter sufficient info", ToastAndroid.SHORT);
      return;
    }
    setIsLoading(true);
    try {
      const profileStatus = await addProfileStatusFields(currentUser?.profileStatus, ["about"]);
      await dispatch(Actions?.updateCurrentUser({ about, profileStatus }));
      ToastAndroid.show("Updated about info", ToastAndroid.SHORT);
      setIsLoading(false);
      setAbout(about);
      sheetRef?.current.close();
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show("Error updating about info", ToastAndroid.SHORT);
    }
  };
  return (
    <RBSheet
      ref={sheetRef}
      height={400}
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
      <View
        style={{
          paddingHorizontal: 15,
          borderBottomWidth: 1,
          borderColor: colors.borderColor,
          paddingVertical: 12,
        }}
      >
        <Text style={{ ...FONTS.h5, color: colors.title }}>About Info</Text>
      </View>
      <View style={GlobalStyleSheet.container}>
        <View style={{ marginBottom: 15 }}>
          <CustomInput
            // icon={<Entypo style={{ opacity: 0.6 }} name={"info"} size={20} color={colors.text} />}
            // icon={<FeatherIcon name="info" size={20} color={colors.text} style={{ opacity: 0.6 }} />}
            value={about}
            multiline
            placeholder={"Update info about yourself"}
            onChangeText={(value) => setAbout(value)}
          />
        </View>
        <View
          style={{
            paddingHorizontal: 15,
          }}
        >
          <GradientBtn title={"Save"} isLoading={isLoading} onPress={handleSavePress} />
        </View>
      </View>
    </RBSheet>
  );
};

export default AboutSheet;

