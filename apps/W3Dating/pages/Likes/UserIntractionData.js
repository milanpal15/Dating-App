import React, { useEffect, useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { COLORS, FONTS } from "../../../../app/constants/theme";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import * as services from "../../../../services/user";
import { useNavigation } from "@react-navigation/native";

const { height } = Dimensions.get("window");

const UserIntractionData = ({ userIntractionType }) => {
  const navigation = useNavigation();
  const [userData, setUserData] = useState([]);
  const [userDataLoading, setUserDataLoading] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setUserDataLoading(true);
        setUserData([]);
        const allUsersData = await services.getInteractionUserData(userIntractionType);
        setUserData(allUsersData);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setUserData([]);
        setUserDataLoading(false);
      }
    };
    fetchData();
  }, [userIntractionType]);

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
      <View style={GlobalStyleSheet.container}>
        <View style={GlobalStyleSheet.row}>
          {userDataLoading ? (
            <View style={styles.container}>
              <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
          ) : userData.length ? (
            userData.map((data, index) => {
              const uri = data.profilePhotos?.[0]?.url;
              return (
                <View style={[GlobalStyleSheet.col50, { marginBottom: 10 }]} key={index}>
                  <TouchableOpacity onPress={() => navigation.navigate("ProfileDetails", { item: data })}>
                    {uri && (
                      <Image
                        style={{
                          width: "100%",
                          height: 220,
                          borderRadius: 10,
                        }}
                        source={{ uri }}
                      />
                    )}
                    <LinearGradient
                      colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,.7)"]}
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        top: 0,
                        borderRadius: 10,
                        paddingHorizontal: 15,
                        paddingVertical: 15,
                        justifyContent: "flex-end",
                      }}
                    >
                      <Text style={{ ...FONTS.h6, color: COLORS.white }}>{data.name}</Text>
                      <Text style={{ ...FONTS.font, color: COLORS.white, opacity: 0.75 }} numberOfLines={1}>
                        {data.about}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              );
            })
          ) : (
            <View style={styles.container}>
              <Text>No Data</Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default UserIntractionData;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: height - 200,
    justifyContent: "center",
    alignItems: "center",
  },
});

