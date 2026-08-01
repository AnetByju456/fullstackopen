import { View, Pressable, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";

import ReviewItem from "./ReviewItem";
import Text from "./Text";

const styles = StyleSheet.create({
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    paddingHorizontal: 15,
    paddingBottom: 15,
  },

  button: {
  flex: 0.35,
  paddingVertical: 8,
  paddingHorizontal: 30,
  borderRadius: 5,
  alignItems: "center",
},

  viewButton: {
    backgroundColor: "#0366d6",
    marginRight: 10,
  },

  deleteButton: {
    backgroundColor: "#d73a4a",
  },
});

const MyReviewItem = ({ review, onDelete }) => {
  const navigate = useNavigate();

  return (
    <View>
      <ReviewItem review={review} showRepository={true} />

      <View style={styles.buttonsContainer}>
        <Pressable
          style={[styles.button, styles.viewButton]}
          onPress={() => navigate(`/repository/${review.repository.id}`)}
        >
          <Text color="textPrimary" fontWeight="bold"style={{ fontSize: 14 }}>
            View repository
          </Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.deleteButton]}
          onPress={() => {
            console.log("Delete button pressed");
            onDelete(review.id);
          }}
        >
          <Text color="textPrimary" fontWeight="bold" style={{ fontSize: 14 }}>
            Delete review
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default MyReviewItem;
