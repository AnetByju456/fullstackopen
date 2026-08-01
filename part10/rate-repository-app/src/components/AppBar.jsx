import { View, StyleSheet, ScrollView } from "react-native";
import Constants from "expo-constants";
import theme from "../theme";
import AppBarTab from "./AppBarTab";
import { useQuery } from "@apollo/client/react";
import { ME } from "../graphql/queries";
import useSignOut from "../hooks/useSignOut";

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
  },
  scroll: {
    flexGrow: 0,
  },
});

const AppBar = () => {
  const { data } = useQuery(ME);

  const signOut = useSignOut();

  const isSignedIn = !!data?.me;
  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          style={styles.scroll}
          contentContainerStyle={styles.tabContainer}
          showsHorizontalScrollIndicator={false}
        >
          <AppBarTab text="Repositories" to="/" />
          <AppBarTab to="/create-review">Create a review</AppBarTab>
          {isSignedIn ? (
            <>
              <AppBarTab text="Create a review" to="/create-review" />

              <AppBarTab text="My reviews" to="/my-reviews" />

              <AppBarTab text="Sign out" onPress={signOut} />
            </>
          ) : (
            <>
              <AppBarTab text="Sign in" to="/signin" />

              <AppBarTab text="Sign up" to="/signup" />
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default AppBar;
