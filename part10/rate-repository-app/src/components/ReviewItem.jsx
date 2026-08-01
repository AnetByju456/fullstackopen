import { View, StyleSheet } from "react-native";
import { format } from "date-fns";

import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
  },

  ratingContainer: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  content: {
    flex: 1,
  },

  date: {
    marginVertical: 4,
  },
});

const ReviewItem = ({ review, showRepository = false }) => {
  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <Text color="primary" fontWeight="bold">
          {review.rating}
        </Text>
      </View>

      <View style={styles.content}>
        <Text fontWeight="bold" color="textBlack">
          {showRepository ? review.repository.fullName : review.user.username}
        </Text>

        <Text color="textSecondary" style={styles.date}>
          {format(new Date(review.createdAt), "dd MMM yyyy")}
        </Text>

        <Text color="textBlack">{review.text}</Text>
      </View>
    </View>
  );
};

export default ReviewItem;
