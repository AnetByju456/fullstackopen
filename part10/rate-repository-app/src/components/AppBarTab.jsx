import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import { Link } from 'react-router-native';
const styles = StyleSheet.create({
  tab: {
    marginRight: 20,
  },
});

const AppBarTab = ({ text, to }) => {
  return (
    <Link to={to} component={Pressable} style={styles.tab}>
      <Text color="textPrimary" fontWeight="bold" fontSize="subheading">
        {text}
      </Text>
    </Link>
  );
};

export default AppBarTab;