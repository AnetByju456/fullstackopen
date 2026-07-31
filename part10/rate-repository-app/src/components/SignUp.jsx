import { useState } from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-native";

import Text from "./Text";
import theme from "../theme";
import useCreateUser from "../hooks/useCreateUser";
import useSignIn from "../hooks/useSignIn";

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
  username: "",
  password: "",
  passwordConfirmation: "",
};

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .required("Username is required")
    .min(5, "Username must be at least 5 characters")
    .max(30, "Username cannot exceed 30 characters"),

  password: yup
    .string()
    .required("Password is required")
    .min(5, "Password must be at least 5 characters")
    .max(50, "Password cannot exceed 50 characters"),

  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Password confirmation is required"),
});

const SignUp = () => {
  const [createUser] = useCreateUser();
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (values) => {
    try {
      setSubmitError("");

      await createUser({
        username: values.username,
        password: values.password,
      });

      await signIn({
        username: values.username,
        password: values.password,
      });

      navigate("/");
    } catch (e) {
      setSubmitError(e.message);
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
          formik.touched.username &&
            formik.errors.username &&
            styles.invalidInput,
        ]}
        placeholder="Username"
        value={formik.values.username}
        onChangeText={formik.handleChange("username")}
        onBlur={formik.handleBlur("username")}
      />

      {formik.touched.username && formik.errors.username && (
        <Text style={styles.errorText}>{formik.errors.username}</Text>
      )}

      <TextInput
        style={[
          styles.input,
          formik.touched.password &&
            formik.errors.password &&
            styles.invalidInput,
        ]}
        placeholder="Password"
        secureTextEntry
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        onBlur={formik.handleBlur("password")}
      />

      {formik.touched.password && formik.errors.password && (
        <Text style={styles.errorText}>{formik.errors.password}</Text>
      )}

      <TextInput
        style={[
          styles.input,
          formik.touched.passwordConfirmation &&
            formik.errors.passwordConfirmation &&
            styles.invalidInput,
        ]}
        placeholder="Password confirmation"
        secureTextEntry
        value={formik.values.passwordConfirmation}
        onChangeText={formik.handleChange("passwordConfirmation")}
        onBlur={formik.handleBlur("passwordConfirmation")}
      />

      {formik.touched.passwordConfirmation &&
        formik.errors.passwordConfirmation && (
          <Text style={styles.errorText}>
            {formik.errors.passwordConfirmation}
          </Text>
        )}

      {submitError ? (
        <Text style={styles.errorText}>{submitError}</Text>
      ) : null}

      <Pressable style={styles.button} onPress={formik.handleSubmit}>
        <Text fontWeight="bold" color="textPrimary">
          Sign up
        </Text>
      </Pressable>
    </View>
  );
};

export default SignUp;