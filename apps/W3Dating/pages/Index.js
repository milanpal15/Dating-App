import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DrawerNavigation from "../Navigations/DrawerNavigation";
import OnBoarding from "./Splash/OnBoarding";
import PhoneNumber from "./PhoneNumber";
import EnterCode from "./EnterCode";
import FirstName from "./FirstName";
import EnterBirthDate from "./EnterBirthDate";
import YourGender from "./YourGender";
import Orientation from "./Orientation";
import Intrested from "./Intrested";
import LookingFor from "./LookingFor";
import RecentPics from "./RecentPics";
import SingleChat from "./Chats/SingleChat";
import Filter from "./Filter";
import EditProfile from "./Profile/EditProfile";
import Settings from "./Settings";
import AuthOptions from "../../Tinder/pages/OnBoarding";
import PermanentAddress from "./PermanentAddress";
import CurrentAddress from "./CurrentAddress";
import ProfileDetails from "./Likes/ProfileDetails";
import Status from "./Home/Status";

const StackComponent = createNativeStackNavigator();

export const getOnboardingScreen = (stage = 1) => {
  switch (stage) {
    case 1:
      return "FirstName";
    case 2:
      return "EnterBirthDate";
    case 3:
      return "YourGender";
    case 4:
      return "Intrested";
    case 5:
      return "LookingFor";
    case 6:
      return "CurrentAddress";
    case 7:
      return "RecentPics";
    default:
      return "DrawerNavigation";
  }
};

const W3DatingPage = ({ initialLoading = false, skipInitialLaunch = false, isLoggedIn = false, user = null }) => {
  let initialRouteName = "AuthOptions";
  if (initialLoading) return null;
  if (!skipInitialLaunch) initialRouteName = "OnBoarding";
  if (isLoggedIn)
    initialRouteName = !user?.isOnboardingCompleted ? getOnboardingScreen(user?.onboardingStage) : "DrawerNavigation";

  return (
    <>
      <StackComponent.Navigator
        initialRouteName={initialRouteName}
        detachInactiveScreens={true}
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: "transparent" },
        }}
      >
        <StackComponent.Screen name={"AuthOptions"} component={AuthOptions} />
        <StackComponent.Screen name={"DrawerNavigation"} component={DrawerNavigation} />
        <StackComponent.Screen name={"OnBoarding"} component={OnBoarding} />
        <StackComponent.Screen name={"PhoneNumber"} component={PhoneNumber} />
        <StackComponent.Screen name={"EnterCode"} component={EnterCode} />
        <StackComponent.Screen name={"FirstName"} component={FirstName} />
        <StackComponent.Screen name={"EnterBirthDate"} component={EnterBirthDate} />
        <StackComponent.Screen name={"YourGender"} component={YourGender} />
        <StackComponent.Screen name={"Orientation"} component={Orientation} />
        <StackComponent.Screen name={"Intrested"} component={Intrested} />
        <StackComponent.Screen name={"LookingFor"} component={LookingFor} />
        <StackComponent.Screen name={"PermanentAddress"} component={PermanentAddress} />
        <StackComponent.Screen name={"CurrentAddress"} component={CurrentAddress} />
        <StackComponent.Screen name={"RecentPics"} component={RecentPics} />
        <StackComponent.Screen name={"SingleChat"} component={SingleChat} />
        <StackComponent.Screen name={"Filter"} component={Filter} />
        <StackComponent.Screen name={"EditProfile"} component={EditProfile} />
        <StackComponent.Screen name={"Settings"} component={Settings} />
        <StackComponent.Screen name={"ProfileDetails"} component={ProfileDetails} />
        <StackComponent.Screen name={"Status"} component={Status} />
      </StackComponent.Navigator>
    </>
  );
};

export default W3DatingPage;
