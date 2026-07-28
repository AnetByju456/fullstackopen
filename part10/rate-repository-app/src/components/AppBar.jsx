import { View, StyleSheet, Text, Pressable } from "react-native";
import Constants from "expo-constants";
import theme from "../theme";
import AppBarTab from "./AppBarTab";
const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.appBar,
    paddingHorizontal: 15,
    paddingBottom: 20,
    height: 90,
    justifyContent: "flex-end",
  },
  tab: {
    paddingVertical: 15,
    paddingBottom: 0,
  },
  tabText: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.subheading,
    fontWeight: theme.fontWeights.bold,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
});

const AppBar = () => {
  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <AppBarTab text="Repositories" to="/" />
        <AppBarTab text="Sign in" to="/signin" />
      </View>
    </View>
  );
};

export default AppBar;
