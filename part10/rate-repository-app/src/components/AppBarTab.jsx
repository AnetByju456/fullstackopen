import { Pressable } from 'react-native';
import Text from './Text';

const AppBarTab = ({ text }) => (
  <Pressable>
    <Text>{text}</Text>
  </Pressable>
);

export default AppBarTab;