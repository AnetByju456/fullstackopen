import { useState } from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-native";
import Text from "./Text";
import theme from "../theme";
import useCreateReview from "../hooks/useCreateReview";

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "white",
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5da",
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },

  reviewInput: {
    minHeight: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    alignItems: "center",
    borderRadius: 5,
    marginTop: 10,
  },

  invalidInput: {
    borderColor: "#d73a4a",
  },

  errorText: {
    color: "#d73a4a",
    marginBottom: 10,
  },
});

const initialValues = {
  ownerName: "",
  repositoryName: "",
  rating: "",
  text: "",
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required("Repository owner name is required"),

  repositoryName: yup.string().required("Repository name is required"),

  rating: yup
    .number()
    .required("Rating is required")
    .min(0, "Rating must be between 0 and 100")
    .max(100, "Rating must be between 0 and 100"),

  text: yup.string(),
});

const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const onSubmit = async (values) => {
    try {
      setSubmitError("");
      const review = await createReview({
        ownerName: values.ownerName,
        repositoryName: values.repositoryName,
        rating: Number(values.rating),
        text: values.text,
      });

      console.log("Created review:", review);

      navigate(`/repository/${review.repositoryId}`);
    } catch (e) {
      console.log(e);

      if (
        e.message.includes("already reviewed") ||
        e.message.includes("REPOSITORY_ALREADY_REVIEWED")
      ) {
        setSubmitError("You have already reviewed this repository.");
      } else {
        setSubmitError(e.message);
      }
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          formik.touched.ownerName &&
            formik.errors.ownerName &&
            styles.invalidInput,
        ]}
        placeholder="Repository owner name"
        value={formik.values.ownerName}
        onChangeText={formik.handleChange("ownerName")}
        onBlur={formik.handleBlur("ownerName")}
      />

      {formik.touched.ownerName && formik.errors.ownerName && (
        <Text style={styles.errorText}>{formik.errors.ownerName}</Text>
      )}

      <TextInput
        style={[
          styles.input,
          formik.touched.repositoryName &&
            formik.errors.repositoryName &&
            styles.invalidInput,
        ]}
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange("repositoryName")}
        onBlur={formik.handleBlur("repositoryName")}
      />

      {formik.touched.repositoryName && formik.errors.repositoryName && (
        <Text style={styles.errorText}>{formik.errors.repositoryName}</Text>
      )}

      <TextInput
        style={[
          styles.input,
          formik.touched.rating && formik.errors.rating && styles.invalidInput,
        ]}
        placeholder="Rating between 0 and 100"
        keyboardType="numeric"
        value={formik.values.rating}
        onChangeText={formik.handleChange("rating")}
        onBlur={formik.handleBlur("rating")}
      />

      {formik.touched.rating && formik.errors.rating && (
        <Text style={styles.errorText}>{formik.errors.rating}</Text>
      )}

      <TextInput
        style={[styles.input, styles.reviewInput]}
        placeholder="Review"
        multiline
        numberOfLines={5}
        value={formik.values.text}
        onChangeText={formik.handleChange("text")}
        onBlur={formik.handleBlur("text")}
      />

      {submitError ? <Text style={styles.errorText}>{submitError}</Text> : null}

      <Pressable style={styles.button} onPress={formik.handleSubmit}>
        <Text fontWeight="bold" color="textPrimary">
          Create a review
        </Text>
      </Pressable>
    </View>
  );
};

export default CreateReview;
