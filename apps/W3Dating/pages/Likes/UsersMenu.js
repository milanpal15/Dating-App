import React from "react";
import { Image, SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import { FONTS, IMAGES } from "../../../../app/constants/theme";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import FeatherIcon from "react-native-vector-icons/Feather";
import SelectDropdown from "react-native-select-dropdown";
import UserIntractionData from "./UserIntractionData";

const UsersMenu = ({ navigation }) => {
  const { colors } = useTheme();
  const [currentPage, setCurrentPage] = React.useState(0);

  const options = [
    { title: "Liked Me", value: "/likeUser/me" },
    { title: "Matches" },
    { title: "Visted Me" },
    { title: "My Favorites" },
    { title: "Favorited Me" },
    { title: "My Visits" },
    { title: "My Likes" },
  ];
  console.log({ userIntractionType: options[currentPage].value });

  return (
    <>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.background,
        }}
      >
        <View style={GlobalStyleSheet.homeHeader}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={[GlobalStyleSheet.headerBtn, { borderColor: colors.borderColor }]}
          >
            <FeatherIcon color={colors.title} size={22} name={"grid"} />
          </TouchableOpacity>
          <SelectDropdown
            data={options}
            defaultValue={options[0]}
            onSelect={(selectedItem, index) => {
              setCurrentPage(index);
            }}
            renderButton={(selectedItem) => {
              return (
                <View
                  style={{
                    flex: 1,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <Text
                    style={{
                      ...FONTS.h5,
                      textAlign: "center",
                      color: colors.title,
                    }}
                  >
                    {selectedItem?.title || "Select country"}
                  </Text>
                  <FeatherIcon color={colors.title} size={22} name={"chevron-down"} />
                </View>
              );
            }}
            renderItem={(item, index, isSelected) => {
              return (
                <View
                  style={{
                    margin: 2,
                    paddingHorizontal: 9,
                    paddingVertical: 4,
                    borderRadius: 6,
                    ...(isSelected && { backgroundColor: "#f74587" }),
                  }}
                >
                  <Text
                    style={{
                      ...FONTS.font,
                      fontSize: 18,
                      lineHeight: 24,
                      color: isSelected ? "white" : colors.title,
                    }}
                  >
                    {item.title}
                  </Text>
                </View>
              );
            }}
          />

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
        <UserIntractionData userIntractionType={options[currentPage].value} />
      </SafeAreaView>
    </>
  );
};

export default UsersMenu;

