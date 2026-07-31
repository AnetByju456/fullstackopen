import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useFormik } from "formik";
import Text from "./Text";
import theme from "../theme";
import * as yup from "yup";
import useSignIn from "../hooks/useSignIn";
import { useNavigate } from "react-router-native";

const styles = StyleSheet.create({
  container: {
    padding: 100,
    backgroundColor: "#f7fbfc",
    margin: 15,
    borderWidth: 1,
    borderColor: "#c0d5ee",
    borderRadius: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5da",
    padding: 16,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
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
};

const validationSchema = yup.object().shape({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

export const SignInContainer = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      <TextInput
        testID="usernameField"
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
        <Text style={styles.errorText}>
          {formik.errors.username}
        </Text>
      )}

      <TextInput
        testID="passwordField"
        style={[
          styles.input,
          formik.touched.password &&
            formik.errors.password &&
            styles.invalidInput,
        ]}
        placeholder="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        onBlur={formik.handleBlur("password")}
        secureTextEntry
      />

      {formik.touched.password && formik.errors.password && (
        <Text style={styles.errorText}>
          {formik.errors.password}
        </Text>
      )}

      <Pressable
        testID="submitButton"
        style={styles.button}
        onPress={formik.handleSubmit}
      >
        <Text fontWeight="bold" color="textPrimary">
          Sign in
        </Text>
      </Pressable>
    </View>
  );
};

const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await signIn(values);
      navigate("/");
    } catch (e) {
      console.log(e);
    }
  };

  return <SignInContainer onSubmit={onSubmit} />;
};

export default SignIn;