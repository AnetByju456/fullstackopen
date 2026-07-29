import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import { Link } from 'react-router-native';

const styles = StyleSheet.create({
  tab: {
    marginRight: 20,
  },
});

const AppBarTab = ({ text, to, onPress }) => {
  if (to) {
    return (
      <Link to={to} component={Pressable} style={styles.tab}>
        <Text fontWeight="bold" color="textPrimary" fontSize="subheading">
          {text}
        </Text>
      </Link>
    );
  }

  return (
    <Pressable style={styles.tab} onPress={onPress}>
      <Text fontWeight="bold" color="textPrimary" fontSize="subheading">
        {text}
      </Text>
    </Pressable>
  );
};

export default AppBarTab;