import React from 'react';
import {Text, ToastAndroid, View} from 'react-native';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '@react-navigation/native';
import {FONTS} from '../../../../app/constants/theme';
import {GlobalStyleSheet} from '../../../../app/constants/StyleSheet';
import CustomInput from '../../../../app/components/Input/CustomInput';
import GradientBtn from './GradientBtn';
import * as Actions from '../../../../redux/Actions';
import {useDispatch} from 'react-redux';

const EmailSheet = ({currentEmail, settingSheet, currentProfileStatus}) => {
  const {colors} = useTheme();
  const dispatch = useDispatch();
  const [email, setEmail] = React.useState(currentEmail);
  const [isLoading, setIsLoading] = React.useState(false);

  const addProfileStatusFields = async (profileStatus, fieldsToAdd) => {
    const updatedStatus = await [
      ...new Set([...profileStatus, ...fieldsToAdd]),
    ];
    return updatedStatus;
  };

  const handleSavePress = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      ToastAndroid.show(
        'Please enter a valid email address',
        ToastAndroid.SHORT,
      );
      return;
    }
    setIsLoading(true);
    try {
      const profileStatus = await addProfileStatusFields(currentProfileStatus, [
        'email',
      ]);
      await dispatch(Actions?.updateCurrentUser({email, profileStatus}));
      ToastAndroid.show('Updated email', ToastAndroid.SHORT);
      setIsLoading(false);
      settingSheet?.current.close();
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show('Error updating email', ToastAndroid.SHORT);
    }
  };
  return (
    <>
      <View
        style={{
          paddingHorizontal: 15,
          borderBottomWidth: 1,
          borderColor: colors.borderColor,
          paddingVertical: 12,
        }}>
        <Text style={{...FONTS.h5, color: colors.title}}>Email Address</Text>
      </View>
      <View style={GlobalStyleSheet.container}>
        <View style={{marginBottom: 15}}>
          <CustomInput
            icon={
              <MaterialIcon
                style={{opacity: 0.6}}
                name={'email'}
                size={20}
                color={colors.text}
              />
            }
            value={email}
            placeholder={'Enter your email'}
            onChangeText={value => setEmail(value)}
          />
        </View>
        <View
          style={{
            paddingHorizontal: 15,
          }}>
          <GradientBtn
            title={'Save'}
            isLoading={isLoading}
            onPress={handleSavePress}
          />
        </View>
      </View>
    </>
  );
};

export default EmailSheet;
