import React, {useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import {useTheme} from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {GlobalStyleSheet} from '../../../app/constants/StyleSheet';
import {FONTS} from '../../../app/constants/theme';
import CheckList from './components/CheckList';
import GradientBtn from './components/GradientBtn';
import * as services from '../../../services/user';

const Intrested = ({navigation, route}) => {
  const {colors} = useTheme();

  const genderData = ['Women', 'Men', 'Other'];
  const [activeGender, setGender] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    try {
      setIsLoading(true);
      await services.updateUser({
        preferences: {
          genderPreference: activeGender,
        },
        onboardingStage: 4,
        profileStatus: [
          'phone-number',
          'name',
          'date-of-birth',
          'gender',
          'preference-gender',
        ],
      });
      setIsLoading(false);
      navigation.navigate('LookingFor');
    } catch (error) {
      setIsLoading(false);
      ToastAndroid.show(
        'Interested Preference Submit Error',
        ToastAndroid.SHORT,
      );
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.cardBg,
      }}>
      <View style={{flex: 1}}>
        <ScrollView>
          <View style={GlobalStyleSheet.container}>
            <TouchableOpacity
              onPress={() => navigation.navigate('YourGender')}
              style={{
                height: 48,
                width: 48,
                borderRadius: 48,
                backgroundColor: colors.bgLight,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 15,
              }}>
              <FeatherIcon
                size={26}
                color={colors.title}
                name={'chevron-left'}
              />
            </TouchableOpacity>
            <Text style={{...FONTS.h3, color: colors.title, marginBottom: 20}}>
              Who are you interested in seeing ?
            </Text>

            <View>
              {genderData?.map((data, index) => {
                return (
                  <CheckList
                    onPress={() => setGender(index)}
                    item={data}
                    checked={data == genderData[activeGender] ? true : false}
                    key={index}
                  />
                  // <TouchableOpacity
                  //     onPress={() => setGender(data)}
                  //     key={index}
                  //     style={[{
                  //         borderWidth:1,
                  //         borderColor:colors.borderColor,
                  //         marginBottom:12,
                  //         borderRadius:6,
                  //         paddingHorizontal:15,
                  //         paddingVertical:10,
                  //         flexDirection:'row',
                  //         alignItems:'center',
                  //     }, data == activeGender && {
                  //         borderColor:COLORS.primary,
                  //     }]}
                  // >
                  //     <Text style={[{...FONTS.h6,color:colors.text,flex:1},data == activeGender && {color: COLORS.primary}]}>{data}</Text>
                  //     <View
                  //         style={[{
                  //             height:16,
                  //             width:16,
                  //             borderWidth:1,
                  //             borderRadius:10,
                  //             borderColor:colors.textLight,
                  //             alignItems:'center',
                  //             justifyContent:'center',
                  //         }, data == activeGender && {
                  //             borderColor:COLORS.primary
                  //         }]}
                  //     >
                  //         {data == activeGender &&
                  //             <View
                  //                 style={{
                  //                     height:10,
                  //                     width:10,
                  //                     backgroundColor:COLORS.primary,
                  //                     borderRadius:8,
                  //                 }}
                  //             />
                  //         }
                  //     </View>
                  // </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
      <View
        style={{
          paddingHorizontal: 45,
          paddingVertical: 35,
        }}>
        <GradientBtn
          isLoading={isLoading}
          onPress={handleNext}
          title={'Next'}
        />
      </View>
    </SafeAreaView>
  );
};

export default Intrested;
