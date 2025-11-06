import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '@react-navigation/native';
import {COLORS, FONTS} from '../../../../app/constants/theme';
import {GlobalStyleSheet} from '../../../../app/constants/StyleSheet';
import CheckList from './CheckList';
import * as services from '../../../../services/user';
import * as Actions from '../../../../redux/Actions';
import {useDispatch} from 'react-redux';

const RelationshipGoalsSheet = ({user, sheetRef, setuserLookingFor}) => {
  const {colors} = useTheme();
  const dispatch = useDispatch();
  const genderData = [
    'Long-term partner',
    'Long-term, open to short',
    'Short-term, open to long',
    'Short-term fun',
    'New friends',
    'Stil figuring it out',
  ];
  const [activeGender, setGender] = useState(
    user?.preferences?.lookingFor || 1,
  );

  const handleOptionSelect = async data => {
    await setGender(data);
    if (user.preferences.lookingFor !== data) {
      await dispatch(
        Actions?.updateCurrentUser({preferences: {lookingFor: data}}),
      );
      await setuserLookingFor(genderData[data]);
    }
    await sheetRef.current.close();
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
        <Text style={{...FONTS.h5, color: colors.title}}>
          Relationship Goals
        </Text>
      </View>
      <View style={GlobalStyleSheet.container}>
        {genderData.map((data, index) => {
          return (
            <CheckList
              onPress={() => handleOptionSelect(index)}
              item={data}
              checked={data == genderData[activeGender] ? true : false}
              key={index}
            />
          );
        })}
      </View>
    </>
  );
};

export default RelationshipGoalsSheet;
