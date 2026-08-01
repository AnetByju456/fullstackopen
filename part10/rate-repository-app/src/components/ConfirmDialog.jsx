import { Modal, View, StyleSheet, Pressable } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  container: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },

  title: {
    fontSize: 24,
    marginBottom: 15,
  },

  message: {
    fontSize: 18,
    marginBottom: 25,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  cancel: {
    marginRight: 15,
    padding: 10,
    
  },

  delete: {
   marginRight: 15,
    padding: 10,
  },
});

const ConfirmDialog = ({ visible, onCancel, onConfirm, title, message }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text fontWeight="bold" color="textBlack" style={styles.title}>
            {title}
          </Text>

          <Text color="textBlack" style={styles.message}>
            {message}
          </Text>

          <View style={styles.buttons}>
            <Pressable style={styles.cancel} onPress={onCancel}>
              <Text color="primary" fontWeight="normal" style={{ fontSize: 14 }}>
                CANCEL
              </Text>
            </Pressable>

            <Pressable style={styles.delete} onPress={onConfirm}>
              <Text color="primary" fontWeight="normal" style={{ fontSize: 14 }}>
                DELETE
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmDialog;
