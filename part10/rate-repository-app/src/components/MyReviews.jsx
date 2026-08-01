import { FlatList, ActivityIndicator } from "react-native";
import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog";import useMe from "../hooks/useMe";
import ReviewItem from "./ReviewItem";
import MyReviewItem from "./MyReviewItem";
import useDeleteReview from "../hooks/useDeleteReview";

const MyReviews = () => {
  const { me, loading, refetch } = useMe(true);
  const [deleteReview] = useDeleteReview();
  const [dialogVisible, setDialogVisible] = useState(false);
const [selectedReviewId, setSelectedReviewId] = useState(null);
  if (loading) {
    return <ActivityIndicator />;
  }

  const reviews = me?.reviews?.edges.map((edge) => edge.node) || [];
  const handleDelete = (id) => {
  setSelectedReviewId(id);
  setDialogVisible(true);
};
const confirmDelete = async () => {
  try {
    await deleteReview(selectedReviewId);
    await refetch();
  } catch (e) {
    console.log(e);
  }

  setDialogVisible(false);
  setSelectedReviewId(null);
};
  return (
    <>
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MyReviewItem review={item} onDelete={handleDelete} />
      )}
    />
     <ConfirmDialog
    visible={dialogVisible}
    title="Delete review"
    message="Are you sure you want to delete this review?"
    onCancel={() => setDialogVisible(false)}
    onConfirm={confirmDelete}
  />
  </>
  );
};

export default MyReviews;
