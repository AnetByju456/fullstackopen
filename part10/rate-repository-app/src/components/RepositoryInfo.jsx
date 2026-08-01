import { FlatList, View, ActivityIndicator, StyleSheet } from "react-native";
import { useParams } from "react-router-native";

import RepositoryItem from "./RepositoryItem";
import ReviewItem from "./ReviewItem";
import useRepository from "../hooks/useRepository";

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryInfo = () => {
  const { id } = useParams();

  const { repository, loading, fetchMore } = useRepository(id, 4);

  if (loading || !repository) {
    return <ActivityIndicator />;
  }

  const reviews = repository.reviews.edges.map((edge) => edge.node);

  return (
    <FlatList
data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      onEndReached={fetchMore}
      onEndReachedThreshold={0.5}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ReviewItem review={item} />}
      ListHeaderComponent={
        <RepositoryItem item={repository} showGitHubButton={true} />
      }
    />
  );
};

export default RepositoryInfo;
