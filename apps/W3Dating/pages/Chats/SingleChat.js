import React from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import FeatherIcon from "react-native-vector-icons/Feather";
import { COLORS, FONTS } from "../../../../app/constants/theme";
import { GlobalStyleSheet } from "../../../../app/constants/StyleSheet";
import MsgComponent from "../../../../app/components/MsgComponent";
import database from "@react-native-firebase/database";
import { useSelector } from "react-redux";

const SingleChat = ({ navigation, route }) => {
  const { colors } = useTheme();
  const [message, setMessage] = React.useState("");
  const [messages, setMessages] = React.useState([]);
  const currentUser = useSelector((state) => state?.user?.currentUser);
  const { uid, image, name, dob, profilePhotos } = route?.params?.data;

  const fetchChats = React.useCallback(() => {
    try {
      const chatId = [currentUser?.uid, uid].sort().join("-");

      const messagesRef = database().ref(`messages/chats/${chatId}`);

      messagesRef.on("value", (snapshot) => {
        const fetchedMessages = snapshot.val() ? Object.values(snapshot.val()) : [];
        const sortedMessages = fetchedMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        setMessages(sortedMessages);
      });

      return () => messagesRef.off();
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  }, [currentUser?.uid, uid]);

  React.useEffect(() => {
    fetchChats();
  }, [fetchChats]);

  const messageSeen = async () => {
    if (currentUser?.uid && uid)
      await database().ref(`messages/chatProfiles/${uid}/${currentUser?.uid}`).update({
        dob: currentUser?.dob,
        active: true,
        date: new Date().toISOString(),
        status: "seen",
        image: currentUser?.profilePhotos[0]?.url,
        name: currentUser?.name,
      });
  };

  React.useEffect(() => {
    messageSeen();
  }, [currentUser?.uid, uid]);

  const handleSendMessage = async () => {
    if (message?.length === 0) {
      return;
    }
    const chatId = [currentUser?.uid, uid].sort().join("-");
    try {
      const newMessage = {
        senderId: currentUser?.uid,
        receiverId: uid,
        content: message,
        readBy: [],
        type: "text",
        metadata: {},
        createdAt: new Date().toISOString(),
      };
      await database().ref(`messages/chats/${chatId}`).push(newMessage);
      await database()
        .ref(`messages/chatProfiles/${currentUser?.uid}/${uid}`)
        .update({
          lastMsg: message,
          date: new Date().toISOString(),
          status: "sent",
          image: image ? image : profilePhotos[0]?.url,
          dob,
          name,
          senderId: currentUser?.uid,
          recieverId: uid,
        });
      await database().ref(`messages/chatProfiles/${uid}/${currentUser?.uid}`).update({
        dob: currentUser?.dob,
        active: true,
        lastMsg: message,
        date: new Date().toISOString(),
        status: "received",
        image: currentUser?.profilePhotos[0]?.url,
        name: currentUser?.name,
        senderId: currentUser?.uid,
        recieverId: uid,
      });
      setMessage("");
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const calculateAge = (dobString) => {
    const date = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const hasBirthdayPassed =
      today.getMonth() > date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() >= date.getDate());
    if (!hasBirthdayPassed) {
      age--;
    }
    return age;
  };
  return (
    <>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.cardBg,
        }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : ""}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 15,
              paddingVertical: 15,
              backgroundColor: colors.cardBg,
              borderBottomWidth: 1,
              borderBottomColor: colors.borderColor,
            }}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{
                padding: 10,
                marginRight: 5,
              }}>
              <FeatherIcon color={colors.title} size={24} name="arrow-left" />
            </TouchableOpacity>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flex: 1,
              }}>
              <Image
                style={{
                  height: 45,
                  width: 45,
                  borderRadius: 40,
                  marginRight: 15,
                }}
                source={{ uri: image || profilePhotos[0]?.url }}
              />
              <View>
                <Text
                  style={{
                    ...FONTS.h6,
                    color: colors.title,
                    lineHeight: 20,
                    marginBottom: 2,
                  }}>
                  {name} , {calculateAge(dob)}
                </Text>
                <Text style={{ ...FONTS.font, color: colors.textLight }}>Online 24m ago</Text>
              </View>
            </View>
            <TouchableOpacity
              style={{
                height: 40,
                width: 40,
                borderRadius: 10,
                backgroundColor: COLORS.primayLight,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 10,
              }}>
              <FontAwesome5 size={16} color={COLORS.primary} name="phone-alt" />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                height: 40,
                width: 40,
                borderRadius: 10,
                backgroundColor: COLORS.primayLight,
                alignItems: "center",
                justifyContent: "center",
              }}>
              <FontAwesome size={16} color={COLORS.primary} name="video-camera" />
            </TouchableOpacity>
          </View>
          <View style={{ flex: 1 }}>
            <ScrollView>
              <View style={[GlobalStyleSheet.container, { paddingTop: 30 }]}>
                {messages?.map((data, index) => {
                  return <MsgComponent key={index} sender={data?.senderId === currentUser?.uid} item={data} />;
                })}
              </View>
            </ScrollView>
          </View>
          <View>
            <TextInput
              style={{
                ...FONTS.font,
                backgroundColor: colors.cardBg,
                borderTopWidth: 1,
                borderTopColor: colors.borderColor,
                paddingHorizontal: 20,
                paddingVertical: 15,
                paddingRight: 70,
                fontSize: 15,
              }}
              value={message}
              onChangeText={(input) => setMessage(input)}
              placeholder="Send Messages"
              placeholderTextColor={colors.textLight}
            />
            <TouchableOpacity
              onPress={handleSendMessage}
              style={{
                height: 45,
                width: 45,
                borderRadius: 40,
                position: "absolute",
                right: 10,
                top: 7,
                backgroundColor: COLORS.primayLight,
                alignItems: "center",
                justifyContent: "center",
              }}>
              <FeatherIcon color={COLORS.primary} size={22} name="send" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default SingleChat;
