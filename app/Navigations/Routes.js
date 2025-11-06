import React, { useEffect, useState } from "react";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from "@react-navigation/native";
import Navigator from "../../apps/W3Dating/pages/Index";
import { SafeAreaProvider } from "react-native-safe-area-context";
import themeContext from "../constants/themeContext";
import { COLORS } from "../constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import auth from "@react-native-firebase/auth";

const Routes = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const authContext = React.useMemo(
    () => ({
      setDarkTheme: () => {
        setIsDarkTheme(true);
      },
      setLightTheme: () => {
        setIsDarkTheme(false);
      },
    }),
    [],
  );

  const [skipInitialLaunch, setSkipInitialLaunch] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);

  const checkFirstLaunch = async () => {
    try {
      //   await auth().signOut()
      const skipInitialLaunch = await AsyncStorage.getItem("skipInitialLaunch");
      setSkipInitialLaunch(skipInitialLaunch);
    } catch (error) {
      console.error("Error checking app launch status", error);
    }
  };
  const checkLoggedInUser = () => {
    return auth().onAuthStateChanged(async (user) => {
      if (user) {
        const idTokenResult = await user.getIdTokenResult(true);
        setIsLoggedIn(true);
        setUser({ ...user, ...(idTokenResult?.claims || {}) });
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
      setInitialLoading(false);
    });
  };

  useEffect(() => {
    checkFirstLaunch();
    const unsubscribeSession = checkLoggedInUser();
    return () => {
      unsubscribeSession();
    };
  }, []);

  const CustomDefaultTheme = {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      text: COLORS.text,
      textLight: "#a19fa8",
      title: COLORS.title,
      background: "#f5f5f5",
      bgLight: "#F0F0F0",
      card: COLORS.white,
      cardBg: COLORS.white,
      borderColor: COLORS.borderColor,
      themeBg: "#F4F6FF",
      bgGradient: ["#FFFBF6", "#FBE7DF"],
    },
  };

  const CustomDarkTheme = {
    ...NavigationDarkTheme,
    colors: {
      ...NavigationDarkTheme.colors,
      text: "rgba(255, 255, 255, 0.7)",
      textLight: "rgba(255, 255, 255, 0.7)",
      title: "#fff",
      background: "#00092D",
      bgLight: "rgba(255,255,255,.1)",
      card: "#3a4a91",
      cardBg: "#0c1746",
      borderColor: COLORS.darkBorder,
      themeBg: "#00092D",
      bgGradient: ["#2c3f6d", "#2c3f6d"],
    },
  };

  const theme = isDarkTheme ? CustomDarkTheme : CustomDefaultTheme;

  return (
    <SafeAreaProvider>
      <themeContext.Provider value={authContext}>
        <NavigationContainer theme={theme}>
          <Navigator
            initialLoading={initialLoading}
            skipInitialLaunch={skipInitialLaunch}
            isLoggedIn={isLoggedIn}
            user={user}
          />
        </NavigationContainer>
      </themeContext.Provider>
    </SafeAreaProvider>
  );
};

export default Routes;
