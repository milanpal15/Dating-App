import { FlatList, View } from "react-native";
import React from "react";
import StoryItem from "../components/StoryItem";
import { IMAGES } from "../../../../app/constants/theme";

const Story = ({ theme, backgroundColor, users }) => {
  // const { colors } = theme;
  return (
    <View style={{ marginHorizontal: -15 }}>
      <FlatList
        contentContainerStyle={{ paddingLeft: 10, paddingTop: 5 }}
        horizontal
        data={users}
        renderItem={({ item }) => {
          return (
            <StoryItem
              title={item?.name}
              image={item?.profilePhoto}
              storyItem={[IMAGES.slderPic6, IMAGES.slderPic12]}
              id={item?._id}
              backgroundColor={backgroundColor}
              age={item?.age}
              country={item?.permanentAddress?.country}
              city={item?.permanentAddress?.city}
            />
          );
        }}
        keyExtractor={(item) => item._id}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default Story;
