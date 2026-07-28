import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useFormik } from "formik";
import Text from "./Text";
import theme from "../theme";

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
  
});

const initialValues = {
  username: "",
  password: "",
};

const onSubmit = (values) => {
  console.log(values);
};

const SignIn = () => {
  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={formik.values.username}
        onChangeText={formik.handleChange("username")}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={formik.handleSubmit}>
        <Text fontWeight="bold" color="textPrimary">
          Sign in
        </Text>
      </Pressable>
    </View>
  );
};

export default SignIn;