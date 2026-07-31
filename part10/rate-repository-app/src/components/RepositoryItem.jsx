import { View, Image, StyleSheet, Pressable, Linking } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 15,
  },

  topContainer: {
    flexDirection: "row",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 15,
  },

  infoContainer: {
    flex: 1,
  },

  languageContainer: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 5,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
    color: "#0000",
  },

  statItem: {
    alignItems: "center",
  },

  githubButton: {
    backgroundColor: theme.colors.primary,
    marginTop: 15,
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }

  return count.toString();
};

const StatItem = ({ label, value }) => (
  <View style={styles.statItem}>
    <Text fontWeight="bold" color="textBlack">
      {value}
    </Text>

    <Text color="textSecondary">{label}</Text>
  </View>
);
const RepositoryItem = ({ item, showGitHubButton = false }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.topContainer}>
        <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />

        <View style={styles.infoContainer}>
          <Text fontWeight="bold" color="textBlack">
            {item.fullName}
          </Text>

          <Text color="textSecondary">{item.description}</Text>

          <View style={styles.languageContainer}>
            <Text color="textPrimary">{item.language}</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <StatItem label="Stars" value={formatCount(item.stargazersCount)} />

        <StatItem label="Forks" value={formatCount(item.forksCount)} />

        <StatItem label="Reviews" value={formatCount(item.reviewCount)} />

        <StatItem label="Rating" value={formatCount(item.ratingAverage)} />
      </View>
      {showGitHubButton && (
        <Pressable
          style={styles.githubButton}
          onPress={() => Linking.openURL(item.url)}
        >
          <Text color="textPrimary" fontWeight="bold">
            Open in GitHub
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default RepositoryItem;
