import { FlatList, ActivityIndicator } from "react-native";
import useMe from "../hooks/useMe";
import ReviewItem from "./ReviewItem";

const MyReviews = () => {
  const { me, loading } = useMe(true);

  if (loading) {
    return <ActivityIndicator />;
  }

  const reviews = me?.reviews?.edges.map((edge) => edge.node) || [];

  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ReviewItem review={item} showRepository={true} />
      )}
    />
  );
};

export default MyReviews;
